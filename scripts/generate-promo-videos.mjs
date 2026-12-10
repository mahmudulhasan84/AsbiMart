import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const productsPath = path.join(rootDir, 'backend', 'data', 'products.json');
const videosDir = path.join(rootDir, 'frontend', 'assets', 'videos');
const tmpDir = path.join(rootDir, '.tmp-promo-frames');

const forceRegen = process.argv.includes('--force');
const regenNew3D = process.argv.includes('--regen-new-3d');
const NEW_3D_CATEGORIES = new Set(['dress', 'accessories', 'home_living', 'gadgets_essentials']);

if (!fs.existsSync(videosDir)) {
  fs.mkdirSync(videosDir, { recursive: true });
}
if (!fs.existsSync(tmpDir)) {
  fs.mkdirSync(tmpDir, { recursive: true });
}

const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
const targets = products.filter((p) => p.video && typeof p.video === 'string');

console.log(`Found ${targets.length} products with video configured.`);

let generated = 0;
let skipped = 0;
let failed = 0;

for (const product of targets) {
  const filename = path.basename(product.video);
  const outMp4 = path.join(videosDir, filename);

  const isNew3D = NEW_3D_CATEGORIES.has(product.category) || (product.category === 'personalcare' && /^care-(facewash|hairoil|serum|beard)-/.test(product.id));
  if (!forceRegen && !(regenNew3D && isNew3D) && fs.existsSync(outMp4) && fs.statSync(outMp4).size > 10000) {
    skipped++;
    continue;
  }

  const tmpImg = path.join(tmpDir, `${product.id}.jpg`);

  try {
    if (!product.image || typeof product.image !== 'string') {
      throw new Error(`Missing product.image for ${product.id}`);
    }

    if (product.image.startsWith('http://') || product.image.startsWith('https://')) {
      const res = await fetch(product.image, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; AsbiMartMediaBot/1.0)',
          'Accept': 'image/jpeg,image/png,image/webp,image/*;q=0.8'
        },
        signal: AbortSignal.timeout(20000)
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} fetching ${product.image}`);
      }
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 1024) {
        throw new Error(`Downloaded image too small (${buf.length} bytes) for ${product.id}`);
      }
      fs.writeFileSync(tmpImg, buf);
    } else {
      const rel = product.image.replace(/^\.\.\//, '');
      const localImg = path.join(rootDir, 'frontend', rel);
      if (!fs.existsSync(localImg)) {
        throw new Error(`Local image not found: ${localImg}`);
      }
      fs.copyFileSync(localImg, tmpImg);
    }

    // Generate 5-second 720p High-Quality 3D Studio Parallax & Floating Shadow Promo Video
    const filterComplex = [
      '[0:v]split=3[bg][sh][fg]',
      "[bg]scale=2560:1440:force_original_aspect_ratio=increase,crop=2560:1440,zoompan=z='1.18-0.0012*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=150:s=1280x720:fps=30,gblur=sigma=28,eq=brightness=-0.20:saturation=1.25,vignette=PI/4[bg_out]",
      "[sh]scale=900:540:force_original_aspect_ratio=increase,crop=900:540,format=rgba,colorchannelmixer=rr=0:gg=0:bb=0:aa=0.55,pad=980:620:40:40:color=0x00000000,gblur=sigma=18[sh_out]",
      "[fg]scale=2560:1440:force_original_aspect_ratio=increase,crop=2560:1440,zoompan=z='min(zoom+0.0013,1.20)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=150:s=900x540:fps=30,unsharp=5:5:0.8:3:3:0.3,format=rgba,rotate='0.022*sin(2*PI*t/5)':c=0x00000000:ow=980:oh=620[fg_out]",
      "[bg_out][sh_out]overlay=x='(W-w)/2':y='(H-h)/2+16+10*sin(2*PI*t/5)'[stage]",
      "[stage][fg_out]overlay=x='(W-w)/2':y='(H-h)/2-4+10*sin(2*PI*t/5)',fade=t=in:st=0:d=0.3,fade=t=out:st=4.7:d=0.3,format=yuv420p[out]"
    ].join(';');

    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-i', tmpImg,
        '-filter_complex', filterComplex,
        '-map', '[out]',
        '-t', '5',
        '-r', '30',
        '-c:v', 'libx264',
        '-profile:v', 'high',
        '-crf', '17',
        '-preset', 'medium',
        '-an',
        '-movflags', '+faststart',
        outMp4
      ],
      { stdio: 'pipe' }
    );

    generated++;
    console.log(`✓ Generated ${filename}`);
  } catch (err) {
    failed++;
    console.error(`✗ Failed ${filename}: ${err.message}`);
  } finally {
    if (fs.existsSync(tmpImg)) {
      fs.unlinkSync(tmpImg);
    }
  }
}

if (fs.existsSync(tmpDir)) {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

console.log(`\nSummary: generated=${generated}, skipped=${skipped}, failed=${failed}`);
if (failed > 0) {
  process.exit(1);
}
