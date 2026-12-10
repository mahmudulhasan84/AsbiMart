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

    // Generate 5-second 720p 60fps 4K-oversampled jitter-free Motion Graphics promo video (zero text, pure product motion)
    const presetIdx = (generated + skipped) % 3;
    let zoomExpr, xExpr, yExpr;
    if (presetIdx === 0) {
      // Smooth ease-in-out dolly-in + gentle right-up sweep
      zoomExpr = "1.02+0.15*(1-cos(PI*on/300))/2";
      xExpr = "(iw-iw/zoom)/2+55*sin(PI*on/300)";
      yExpr = "(ih-ih/zoom)/2-28*sin(PI*on/300)";
    } else if (presetIdx === 1) {
      // Smooth ease-in-out pull-back reveal + gentle left sweep
      zoomExpr = "1.17-0.15*(1-cos(PI*on/300))/2";
      xExpr = "(iw-iw/zoom)/2-55*sin(PI*on/300)";
      yExpr = "(ih-ih/zoom)/2+24*sin(PI*on/300)";
    } else {
      // Silky center hero push-in
      zoomExpr = "1.00+0.16*(1-cos(PI*on/300))/2";
      xExpr = "(iw-iw/zoom)/2";
      yExpr = "(ih-ih/zoom)/2-20*(1-cos(PI*on/300))/2";
    }

    const vf = [
      'scale=3840:2160:force_original_aspect_ratio=increase',
      'crop=3840:2160',
      `zoompan=z='${zoomExpr}':x='${xExpr}':y='${yExpr}':d=300:s=1280x720:fps=60`,
      'eq=contrast=1.06:saturation=1.18:brightness=0.02',
      'vignette=PI/5',
      'unsharp=5:5:0.5:3:3:0.2',
      'fade=t=in:st=0:d=0.35',
      'fade=t=out:st=4.65:d=0.35',
      'format=yuv420p'
    ].join(',');

    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-i', tmpImg,
        '-vf', vf,
        '-t', '5',
        '-c:v', 'libx264',
        '-profile:v', 'high',
        '-crf', '18',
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
