// AsbiMart (আসবিমার্ট) - কোর অ্যাপ্লিকেশন স্ক্রিপ্ট

let cart = JSON.parse(localStorage.getItem('asbi_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('asbi_wishlist')) || [];
let currentCarouselIndex = 0;
let carouselTimer = null;
let checkoutProduct = null;

// নিরাপত্তা ও এক্সএসএস ফিল্টারিং হেল্পার
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// রিয়েল-টাইম ক্রস-ট্যাব সিঙ্ক্রোনাইজেশন (Zero Delay Auth, Cart, Orders Sync)
if (typeof window !== 'undefined') {
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const appSyncChannel = new BroadcastChannel('asbimart_sync');
      appSyncChannel.onmessage = (event) => {
        const msg = event.data;
        if (!msg) return;
        if (msg.type === 'AUTH_CHANGED') {
          if (typeof updateAuthUI === 'function') updateAuthUI();
          if (typeof syncCartFromServer === 'function') syncCartFromServer();
        } else if (msg.type === 'CART_CHANGED') {
          try {
            cart = JSON.parse(localStorage.getItem('asbi_cart')) || [];
            if (typeof updateBadges === 'function') updateBadges();
            if (typeof renderCartDrawer === 'function') renderCartDrawer();
          } catch (e) {}
        }
      };
    }
  } catch (e) {}

  window.addEventListener('storage', (e) => {
    if (e.key === 'asbi_auth_user') {
      if (typeof updateAuthUI === 'function') updateAuthUI();
    } else if (e.key === 'asbi_cart') {
      try {
        cart = JSON.parse(e.newValue || '[]');
        if (typeof updateBadges === 'function') updateBadges();
        if (typeof renderCartDrawer === 'function') renderCartDrawer();
      } catch (err) {}
    }
  });
}

// ডিফল্ট আন্তর্জাতিক ও ইংরেজি সংখ্যা ফরম্যাটার
function toBanglaNum(num) {
  if (num === null || num === undefined) return '';
  return typeof num === 'number' ? num.toLocaleString('en-US') : String(num);
}

// লোকাল স্টোরেজ ও ব্যাকএন্ড API-তে কার্ট সংরক্ষণ
let cartSyncTimer = null;
function syncCartToServer() {
  const token = localStorage.getItem('asbi_auth_token');
  if (!token) return;
  if (cartSyncTimer) clearTimeout(cartSyncTimer);
  cartSyncTimer = setTimeout(() => {
    fetch('/api/cart', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ items: cart })
    }).catch(() => {});
  }, 300);
}

async function syncCartFromServer() {
  const token = localStorage.getItem('asbi_auth_token');
  if (!token) return;
  try {
    const res = await fetch('/api/cart', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) return;
    const data = await res.json();
    if (data.success && Array.isArray(data.items) && data.items.length > 0 && cart.length === 0) {
      cart = data.items;
      localStorage.setItem('asbi_cart', JSON.stringify(cart));
      updateBadges();
      renderCartDrawer();
    } else if (cart.length > 0) {
      syncCartToServer();
    }
  } catch (e) {}
}

function saveCart() {
  localStorage.setItem('asbi_cart', JSON.stringify(cart));
  updateBadges();
  renderCartDrawer();
  syncCartToServer();
}

// ব্যাজ আপডেট (কার্ট ও উইশলিস্ট - ডিফল্ট ইংরেজি সংখ্যা)
function updateBadges() {
  const cartTotal = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count-badge').forEach(b => {
    b.textContent = cartTotal > 0 ? String(cartTotal) : '';
    b.classList.toggle('hidden', cartTotal === 0);
  });

  const wishTotal = wishlist.length;
  document.querySelectorAll('.wishlist-count-badge').forEach(b => {
    b.textContent = wishTotal > 0 ? String(wishTotal) : '';
    b.classList.toggle('hidden', wishTotal === 0);
  });
}

// ==========================================
// ১. ক্যারোজেল স্লাইডার লজিক (70% Auto-play Carousel)
// ==========================================
function initHeroCarousel() {
  const track = document.getElementById('heroCarouselTrack');
  const slides = document.querySelectorAll('.carousel-slide');
  const dotsContainer = document.getElementById('carouselDots');
  
  if (!track || slides.length === 0) return;

  // ডটস তৈরি
  if (dotsContainer) {
    dotsContainer.innerHTML = Array.from(slides).map((_, i) => `
      <button 
        onclick="goToSlide(${i})" 
        class="carousel-dot transition-all duration-300 h-2.5 rounded-full ${i === 0 ? 'w-8 bg-amber-400' : 'w-2.5 bg-white/50 hover:bg-white/80'}"
        title="স্লাইড ${toBanglaNum(i + 1)}"
      ></button>
    `).join('');
  }

  // অটো-প্লে শুরু
  startCarouselAutoPlay();

  // মাউস নিলে পজ
  const carouselWrapper = document.getElementById('carouselWrapper');
  if (carouselWrapper) {
    carouselWrapper.addEventListener('mouseenter', stopCarouselAutoPlay);
    carouselWrapper.addEventListener('mouseleave', startCarouselAutoPlay);
  }
}

function updateCarouselUI() {
  const track = document.getElementById('heroCarouselTrack');
  const dots = document.querySelectorAll('.carousel-dot');
  if (!track) return;

  track.style.transform = `translateX(-${currentCarouselIndex * 100}%)`;

  dots.forEach((dot, idx) => {
    if (idx === currentCarouselIndex) {
      dot.className = 'carousel-dot transition-all duration-300 h-2.5 rounded-full w-8 bg-amber-400';
    } else {
      dot.className = 'carousel-dot transition-all duration-300 h-2.5 rounded-full w-2.5 bg-white/50 hover:bg-white/80';
    }
  });
}

function nextSlide() {
  const slides = document.querySelectorAll('.carousel-slide');
  if (slides.length === 0) return;
  currentCarouselIndex = (currentCarouselIndex + 1) % slides.length;
  updateCarouselUI();
}

function prevSlide() {
  const slides = document.querySelectorAll('.carousel-slide');
  if (slides.length === 0) return;
  currentCarouselIndex = (currentCarouselIndex - 1 + slides.length) % slides.length;
  updateCarouselUI();
}

function goToSlide(index) {
  currentCarouselIndex = index;
  updateCarouselUI();
}

function startCarouselAutoPlay() {
  stopCarouselAutoPlay();
  carouselTimer = setInterval(nextSlide, 2000);
}

function stopCarouselAutoPlay() {
  if (carouselTimer) {
    clearInterval(carouselTimer);
    carouselTimer = null;
  }
}

// ==========================================
// ২. ফিচার্ড ক্যাটাগরি স্লাইডার (অটো-প্লে ৩ সেকেন্ড পর পর)
// ==========================================
let categoriesAutoPlayTimer = null;

function renderFeaturedCategories() {
  const container = document.getElementById('featuredCategoriesList');
  if (!container || typeof FEATURED_CATEGORIES === 'undefined') return;

  container.innerHTML = FEATURED_CATEGORIES.map(cat => `
    <div 
      onclick="filterByCategory('${cat.id}')"
      class="cat-slide-item flex flex-col items-center text-center cursor-pointer group transition-all"
    >
      <!-- সমান আকারের নিখুঁত কমপ্যাক্ট স্কয়ার ইমেজ বক্স (কোনো সাইডে ফাঁকা জায়গা নেই, ফুল ফিল্ড ইমেজ) -->
      <div class="w-full aspect-square max-w-[120px] sm:max-w-[145px] rounded-2xl overflow-hidden bg-white border border-[#E5DACB] shadow-sm group-hover:shadow-md group-hover:border-[#1E3A8A] group-hover:-translate-y-1 transition-all duration-300 flex-shrink-0 relative">
        <img 
          src="${cat.image}" 
          alt="${cat.name}" 
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <!-- বক্সের বাইরে নিচে সুন্দরভাবে বসানো ক্যাটাগরির নাম (একটু বড় ও স্পষ্ট ফন্ট সাইজ) -->
      <h4 class="font-bold text-slate-900 text-xs sm:text-sm mt-2.5 group-hover:text-[#1E3A8A] transition-colors leading-snug w-full px-1">
        ${cat.name}
      </h4>
    </div>
  `).join('');

  initCategoriesAutoPlay();
}

function initCategoriesAutoPlay() {
  const container = document.getElementById('featuredCategoriesList');
  if (!container) return;

  startCategoriesAutoPlay();

  container.addEventListener('mouseenter', stopCategoriesAutoPlay);
  container.addEventListener('mouseleave', startCategoriesAutoPlay);
}

function startCategoriesAutoPlay() {
  stopCategoriesAutoPlay();
  categoriesAutoPlayTimer = setInterval(() => {
    const container = document.getElementById('featuredCategoriesList');
    if (!container) return;

    // যদি স্ক্রলের শেষ প্রান্তে পৌঁছে যায় তবে শুরুতে ফিরে যাবে
    if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 20) {
      container.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      // ৪ বা ৫টি কার্ড এক সাথে পরবর্তী স্লাইডে আসবে
      container.scrollBy({ left: container.clientWidth * 0.8, behavior: 'smooth' });
    }
  }, 3000); // প্রতি ৩ সেকেন্ড পর পর স্লাইড হবে
}

function stopCategoriesAutoPlay() {
  if (categoriesAutoPlayTimer) {
    clearInterval(categoriesAutoPlayTimer);
    categoriesAutoPlayTimer = null;
  }
}

function scrollCategories(direction) {
  const container = document.getElementById('featuredCategoriesList');
  if (!container) return;
  const scrollAmount = container.clientWidth * 0.8 * direction;

  if (direction > 0 && container.scrollLeft + container.clientWidth >= container.scrollWidth - 20) {
    container.scrollTo({ left: 0, behavior: 'smooth' });
  } else if (direction < 0 && container.scrollLeft <= 20) {
    container.scrollTo({ left: container.scrollWidth, behavior: 'smooth' });
  } else {
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  }

  // ম্যানুয়াল চাপে টাইমার রিসেট
  startCategoriesAutoPlay();
}

// ==========================================
// ৩. আওয়ার প্রোডাক্টস: ক্যাটাগরি অনুযায়ী উপর-নিচে সারি ও ফিল্টারিং
// ==========================================
const CATEGORY_DEFINITIONS = [
  {
    id: 'organic_grocery',
    englishName: 'Organic Foods & Grocery',
    banglaName: 'খাঁটি অর্গানিক ফুড ও গ্রোসারি',
    icon: '🍯',
    filter: p => ['honey', 'ghee', 'oil', 'nuts', 'superfood', 'spices', 'organic_grocery'].includes(p.category)
  },
  {
    id: 'fashion_dress',
    englishName: 'Dress & Fashion',
    banglaName: 'ড্রেস ও ফ্যাশন কালেকশন',
    icon: '👔',
    filter: p => p.category === 'dress' || p.category === 'fashion_dress'
  },
  {
    id: 'accessories',
    englishName: 'Bags, Watches & Accessories',
    banglaName: 'ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ',
    icon: '⌚',
    filter: p => p.category === 'accessories'
  },
  {
    id: 'personalcare',
    englishName: 'Beauty & Personal Care',
    banglaName: 'বিউটি ও পার্সোনাল কেয়ার',
    icon: '🧴',
    filter: p => p.category === 'personalcare'
  },
  {
    id: 'home_living',
    englishName: 'Home, Kitchen & Living',
    banglaName: 'হোম, কিচেন ও লিভিং',
    icon: '🏠',
    filter: p => p.category === 'home_living'
  },
  {
    id: 'gadgets_essentials',
    englishName: 'Gadgets & Electronics',
    banglaName: 'গ্যাজেটস ও ইলেকট্রনিক্স',
    icon: '🎧',
    filter: p => p.category === 'gadgets_essentials'
  }
];

let expandedCategories = {};

// স্মার্ট মিডিয়া পাথ রেজলভার (Browser path, Live Server, Cloudflare Pages, root vs html subfolder auto-adapter)
function resolveMediaAssetPath(src) {
  if (!src) return '';
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) return src;
  const filename = src.split('/').pop();
  const isHtmlSubfolder = typeof window !== 'undefined' && window.location && window.location.pathname && window.location.pathname.includes('/html/');
  if (isHtmlSubfolder) {
    return `../assets/videos/${filename}`;
  }
  return `assets/videos/${filename}`;
}

function getMediaFallbackSources(src, fallbackUrl) {
  if (!src) return '';
  const filename = src.split('/').pop();
  const resolved = resolveMediaAssetPath(src);
  return `
    <source src="${resolved}" type="video/mp4">
    <source src="../assets/videos/${filename}" type="video/mp4">
    <source src="assets/videos/${filename}" type="video/mp4">
    <source src="/assets/videos/${filename}" type="video/mp4">
    ${fallbackUrl ? `<source src="${fallbackUrl}" type="video/mp4">` : ''}
  `;
}

// নিরাপদ অথ ইউজার পার্সার (Double stringification & type-safe unpacker)
function getParsedAuthUser() {
  try {
    const raw = localStorage.getItem('asbi_auth_user');
    if (!raw) return null;
    let user = JSON.parse(raw);
    if (typeof user === 'string') {
      try { user = JSON.parse(user); } catch (e) {}
    }
    return (user && typeof user === 'object') ? user : null;
  } catch (err) {
    return null;
  }
}

// একক প্রোডাক্ট কার্ড HTML জেনারেটর
function generateSingleProductCardHtml(product) {
  const defaultVar = product.variants ? product.variants[0] : { price: 500, originalPrice: 600 };
  return `
    <div 
      class="bg-white rounded-2xl sm:rounded-3xl border border-[#E5DACB] overflow-hidden shadow-2xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group ${product.video ? 'asbi-card-with-video' : ''}"
    >
      <!-- উপরের দিকে লম্বাটে ও আকর্ষণীয় পণ্যের বড় ছবি -->
      <div onclick="openProductDetailPage('${product.id}')" class="asbi-card-img-wrap relative w-full h-48 sm:h-60 bg-slate-50 overflow-hidden cursor-pointer" title="${product.banglaName} - বিস্তারিত দেখতে ক্লিক করুন">
        <img 
          src="${product.image}" 
          alt="${product.banglaName}" 
          loading="lazy"
          class="bestseller-static-img w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
        />
        ${product.video ? `
          <!-- হোভার করলে রিয়েলিস্টিক ভিডিও প্লেব্যাক -->
          <video 
            class="bestseller-hover-video absolute inset-0 w-full h-full object-cover opacity-0 pointer-events-none transition-opacity duration-300"
            muted 
            loop 
            playsinline 
            preload="metadata"
            data-video-src="${resolveMediaAssetPath(product.video)}"
          >
            ${getMediaFallbackSources(product.video, product.videoFallback)}
          </video>
          <!-- পরিচ্ছন্ন ও ছিমছাম মোবাইল ট্যাপ বাটন (কোনো টেক্সট ছাড়া শুধু প্লে/পজ আইকন) -->
          <button type="button" class="video-play-tap-btn absolute bottom-2.5 left-2.5 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/60 hover:bg-emerald-600 active:scale-90 text-white flex items-center justify-center shadow-md border border-white/30 backdrop-blur-xs transition-all cursor-pointer" title="ভিডিও প্রিভিউ দেখুন" aria-label="ভিডিও প্রিভিউ">
            <svg class="video-play-icon w-3.5 h-3.5 fill-current text-white ml-0.5" viewBox="0 0 20 20"><path d="M4.5 3.5l11 6.5-11 6.5z"/></svg>
            <svg class="video-pause-icon w-3.5 h-3.5 fill-current text-white hidden" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>
          </button>
        ` : ''}
        ${product.discountPercent ? `
          <div class="absolute top-2 left-2 z-10 bg-rose-600 text-white text-[10px] sm:text-[11px] font-black px-2 py-0.5 rounded-md shadow-md font-brand pointer-events-none">
            -${toBanglaNum(product.discountPercent)}%
          </div>
        ` : ''}
      </div>

      <!-- নিচের অংশ: পণ্যের নাম, ছোট করে মূল্য এবং শুধুই অ্যাড টু কার্ট বোতাম -->
      <div class="asbi-card-body p-3.5 text-center flex flex-col justify-between flex-grow bg-white">
        <div onclick="openProductDetailPage('${product.id}')" class="cursor-pointer">
          <h3 class="font-black text-slate-900 text-xs sm:text-sm leading-snug line-clamp-1 group-hover:text-[#1E3A8A] transition-colors ${getSiteLang() === 'bn' ? 'font-bangla-title' : 'font-brand'}" title="${getSiteLang() === 'bn' ? product.banglaName : (product.name || product.banglaName)}">
            ${getSiteLang() === 'bn' ? product.banglaName : (product.name || product.banglaName)}
          </h3>
          
          <!-- ছোট করে মূল্য (ইংরেজি সংখ্যায়) -->
          <div class="asbi-card-price mt-1.5 flex items-baseline justify-center gap-1.5 text-xs sm:text-sm">
            <span class="font-bold text-slate-500">৳</span>
            <span class="font-black text-[#1E3A8A] font-brand text-sm sm:text-base">
              ${toBanglaNum(defaultVar.price)}
            </span>
            ${defaultVar.originalPrice ? `
              <span class="text-[10px] sm:text-[11px] text-slate-400 line-through font-brand">
                ৳${toBanglaNum(defaultVar.originalPrice)}
              </span>
            ` : ''}
          </div>
        </div>

        <!-- শুধুই 'Add to Cart' বোতাম -->
        <div class="asbi-card-btn-wrap mt-2.5 pt-2 border-t border-slate-100">
          <button 
            onclick="addCardProductToCart('${product.id}'); event.stopPropagation();"
            class="w-full py-2 px-2 bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white font-bold text-xs rounded-xl border border-emerald-300 hover:border-emerald-600 transition-all flex items-center justify-center gap-1.5 font-brand shadow-2xs active:scale-95 group/btn"
            title="${getSiteLang() === 'bn' ? 'কার্টে যোগ করুন' : 'Add to Cart'}"
          >
            <svg class="w-3.5 h-3.5 stroke-current transition-transform group-hover/btn:scale-110" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
            <span>${getSiteLang() === 'bn' ? 'কার্টে যোগ করুন' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

// ব্যানার 'এখনই অর্ডার করুন' বাটনের জন্য স্ক্রল হ্যান্ডলার
function handleOrderClick(event) {
  if (event) event.preventDefault();
  const target = document.getElementById('ourProductsSection') || document.getElementById('topProductsSection');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

// ============================================================================
// Site Language (Default: English 'en', Optional: Bangla 'bn') & Night/Light Theme
// ============================================================================
function getSiteLang() {
  try {
    return localStorage.getItem('asbi_site_lang') === 'bn' ? 'bn' : 'en';
  } catch (e) {
    return 'en';
  }
}

function syncSiteLangUi() {
  if (typeof initCheckoutLocationDropdowns === 'function') initCheckoutLocationDropdowns(true);
  const lang = getSiteLang();
  const isBn = lang === 'bn';
  const labelEl = document.getElementById('headerLangLabel');
  if (labelEl) labelEl.textContent = isBn ? 'Bangla' : 'English';

  const optEn = document.getElementById('langOptEn');
  const optBn = document.getElementById('langOptBn');
  const checkEn = document.querySelector('.lang-check-en');
  const checkBn = document.querySelector('.lang-check-bn');
  if (optEn) optEn.classList.toggle('bg-blue-50/70', !isBn);
  if (optEn) optEn.classList.toggle('text-[#1E3A8A]', !isBn);
  if (optBn) optBn.classList.toggle('bg-blue-50/70', isBn);
  if (optBn) optBn.classList.toggle('text-[#1E3A8A]', isBn);
  if (checkEn) checkEn.classList.toggle('hidden', isBn);
  if (checkBn) checkBn.classList.toggle('hidden', !isBn);

  // Sync Category Page Sidebar Static Labels & Sort Dropdown
  const subHeading = document.getElementById('sidebarSubTypeHeading');
  const sortHeading = document.getElementById('sidebarSortHeading');
  if (subHeading) subHeading.textContent = isBn ? 'প্রোডাক্টের ধরন' : 'Product Types';
  if (sortHeading) sortHeading.textContent = isBn ? 'সর্টিং' : 'Sort By';

  const sortLabels = {
    price_asc: isBn ? 'কম থেকে বেশি দাম' : 'Price: Low to High',
    price_desc: isBn ? 'বেশি থেকে কম দাম' : 'Price: High to Low',
    discount: isBn ? 'সর্বোচ্চ ডিসকাউন্ট' : 'Top Discount'
  };
  document.querySelectorAll('[data-sidebar-sort]').forEach(btn => {
    const key = btn.getAttribute('data-sidebar-sort');
    if (sortLabels[key]) btn.textContent = sortLabels[key];
  });

  // Sync Header Search, Cart, More, Sign In, Nav Categories & Main Section Headings
  const searchPlaceholder = isBn ? 'পণ্য খুঁজুন (মধু, ঘি, পাঞ্জাবি, ঘড়ি...)' : 'Search products (honey, ghee, watch, panjabi...)';
  const searchInp = document.getElementById('mainSearchInput');
  if (searchInp) searchInp.placeholder = searchPlaceholder;
  const mobSearchInp = document.getElementById('mobileSearchInput');
  if (mobSearchInp) mobSearchInp.placeholder = searchPlaceholder;

  const cartBtn = document.querySelector('button[onclick="openCartDrawer()"] > span:last-child');
  if (cartBtn) cartBtn.textContent = isBn ? 'কার্ট' : 'Cart';

  const moreBtn = document.querySelector('#moreMenuBtn > span:last-child');
  if (moreBtn) moreBtn.textContent = isBn ? 'আরও' : 'More';

  const signInLabel = document.getElementById('headerAuthLabel');
  if (signInLabel && !localStorage.getItem('asbi_auth_token')) {
    signInLabel.textContent = isBn ? 'সাইন ইন' : 'Sign In';
  }

  const mHome = document.getElementById('mobileNavHomeLabel');
  const mCats = document.getElementById('mobileNavCatsLabel');
  const mProf = document.getElementById('mobileNavProfileLabel');
  const mSearch = document.getElementById('mobileNavSearchLabel');
  const mSort = document.getElementById('mobileSortBtnLabel');
  const mTypes = document.getElementById('mobileTypesBtnLabel');
  if (mHome) mHome.textContent = isBn ? 'হোম' : 'Home';
  if (mCats) mCats.textContent = isBn ? 'ক্যাটাগরি' : 'Categories';
  if (mProf && !localStorage.getItem('asbi_auth_token')) mProf.textContent = isBn ? 'প্রোফাইল' : 'Profile';
  if (mSearch) mSearch.textContent = isBn ? 'সার্চ' : 'Search';
  if (mSort) mSort.textContent = isBn ? 'সর্ট' : 'Sort';
  if (mTypes) mTypes.textContent = isBn ? 'টাইপস' : 'Types';

  // Nav Bar Categories
  const navMap = {
    organic_grocery: isBn ? 'অর্গানিক ও গ্রোসারি' : 'Organic & Grocery',
    fashion_dress: isBn ? 'ড্রেস ও ফ্যাশন' : 'Dress & Fashion',
    accessories: isBn ? 'ঘড়ি ও ব্যাগ' : 'Watches & Bags',
    personalcare: isBn ? 'পার্সোনাল কেয়ার' : 'Personal Care',
    home_living: isBn ? 'হোম ও কিচেন' : 'Home & Kitchen',
    gadgets_essentials: isBn ? 'গ্যাজেটস ও টেক' : 'Gadgets & Tech'
  };
  document.querySelectorAll('[data-nav-cat]').forEach(btn => {
    const key = btn.getAttribute('data-nav-cat');
    const span = btn.querySelector('span:first-child');
    if (span && navMap[key]) span.textContent = navMap[key];
  });

  // Nav Dropdown Menu Items (Products + Sub-categories + View All)
  if (typeof PRODUCTS_DATA !== 'undefined' && Array.isArray(PRODUCTS_DATA)) {
    document.querySelectorAll('.nav-item-dropdown .dropdown-menu a[onclick*="openProductDetailPage"]').forEach(link => {
      const match = (link.getAttribute('onclick') || '').match(/openProductDetailPage\(['"]([^'"]+)['"]\)/);
      if (match && match[1]) {
        const prod = PRODUCTS_DATA.find(p => p.id === match[1]);
        if (prod) {
          link.textContent = isBn ? (prod.banglaName || prod.name) : (prod.name || prod.banglaName);
        }
      }
    });
  }

  const navSubCatLabels = {
    honey: isBn ? 'খাঁটি মধু' : 'Pure Raw Honey',
    oil_ghee: isBn ? 'খাঁটি ঘি ও ঘানিভাঙা তেল' : 'Pure Ghee & Mustard Oil',
    nuts: isBn ? 'বাদাম ও প্রিমিয়াম খেজুর' : 'Nuts & Premium Dates',
    superfood: isBn ? 'অর্গানিক সুপারফুড ও বীজ' : 'Organic Superfoods & Seeds',
    spices: isBn ? 'খাঁটি মসলা ও অর্গানিক চা' : 'Pure Spices & Organic Tea'
  };
  const navTopCatHeaders = {
    organic_grocery: isBn ? 'অর্গানিক ফুড ও গ্রোসারি' : 'Organic Foods & Grocery',
    fashion_dress: isBn ? 'ড্রেস ও ফ্যাশন' : 'Dress & Fashion',
    accessories: isBn ? 'ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ' : 'Bags, Watches & Accessories',
    personalcare: isBn ? 'বিউটি ও পার্সোনাল কেয়ার' : 'Beauty & Personal Care',
    home_living: isBn ? 'হোম, কিচেন ও লিভিং' : 'Home, Kitchen & Living',
    gadgets_essentials: isBn ? 'গ্যাজেটস ও ইলেকট্রনিক্স' : 'Gadgets & Electronics'
  };
  document.querySelectorAll('.nav-item-dropdown .dropdown-menu a[onclick*="filterAndScrollToCategory"]').forEach(link => {
    const match = (link.getAttribute('onclick') || '').match(/filterAndScrollToCategory\(['"]([^'"]+)['"]\)/);
    if (!match || !match[1]) return;
    const catKey = match[1];
    if (navSubCatLabels[catKey]) {
      link.textContent = navSubCatLabels[catKey];
    } else if (navTopCatHeaders[catKey]) {
      const spans = link.querySelectorAll('span');
      if (spans.length >= 2) {
        spans[0].textContent = navTopCatHeaders[catKey];
        spans[1].textContent = isBn ? 'সব দেখুন →' : 'View All →';
      }
    }
  });

  // Home Page Main Section Headings
  const featHeading = document.querySelector('#featuredCategoriesList')?.closest('section')?.querySelector('h2');
  if (featHeading) featHeading.textContent = isBn ? 'জনপ্রিয় ক্যাটাগরি' : 'Featured Categories';

  const bestHeading = document.querySelector('#topProductsSection h2');
  if (bestHeading) bestHeading.textContent = isBn ? 'সেরা বিক্রিত পণ্য' : 'Best Selling Products';

  const staticBanner1Cta = document.querySelector('#staticBanner1Cta span:first-child');
  if (staticBanner1Cta) staticBanner1Cta.textContent = isBn ? 'অর্গানিক পণ্য দেখুন' : 'Shop Organic Foods';

  const ourHeading = document.querySelector('#ourProductsSection h2');
  if (ourHeading) ourHeading.textContent = isBn ? 'আমাদের সকল পণ্য' : 'Our Products';

  const catSortSelect = document.getElementById('catSortSelect');
  if (catSortSelect && catSortSelect.options.length >= 4) {
    catSortSelect.options[0].text = isBn ? 'ডিফল্ট' : 'Default';
    catSortSelect.options[1].text = isBn ? 'দাম: কম থেকে বেশি' : 'Price: Low to High';
    catSortSelect.options[2].text = isBn ? 'দাম: বেশি থেকে কম' : 'Price: High to Low';
    catSortSelect.options[3].text = isBn ? 'সর্বোচ্চ ডিসকাউন্ট' : 'Top Discount';
  }
}

function toggleLangMenu(e) {
  if (e) e.stopPropagation();
  if (typeof closeMoreMenu === 'function') closeMoreMenu();
  if (typeof closeSearchSuggestions === 'function') closeSearchSuggestions();
  const menu = document.getElementById('langDropdownMenu');
  const btn = document.getElementById('langMenuBtn');
  if (!menu) return;
  const isHidden = menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !isHidden);
  if (btn) btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
}

function closeLangMenu() {
  const menu = document.getElementById('langDropdownMenu');
  const btn = document.getElementById('langMenuBtn');
  if (menu) menu.classList.add('hidden');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function setSiteLanguage(lang) {
  const safeLang = lang === 'bn' ? 'bn' : 'en';
  try { localStorage.setItem('asbi_site_lang', safeLang); } catch (e) {}
  closeLangMenu();
  syncSiteLangUi();
  if (typeof renderFeaturedCategories === 'function') renderFeaturedCategories();
  if (typeof renderTopProductsGrid === 'function') renderTopProductsGrid();
  if (typeof isOnCategoryPage === 'function' && isOnCategoryPage()) {
    const qParam = new URLSearchParams(window.location.search).get('q');
    if (qParam && qParam.trim()) {
      handleSearch(qParam);
    } else {
      renderCategoryPage(currentCategoryPageId, currentCategorySort);
    }
  } else if (typeof renderProductGrid === 'function') {
    const qParam = new URLSearchParams(window.location.search).get('q');
    if (qParam && qParam.trim()) {
      handleSearch(qParam);
    } else {
      renderProductGrid();
    }
  }
}

function applySiteTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('asbi-dark', isDark);
  const icon = document.getElementById('siteThemeIcon');
  const label = document.getElementById('siteThemeLabel');
  const subLabel = document.getElementById('siteThemeSubLabel');
  if (icon) icon.textContent = isDark ? '☀️' : '🌙';
  if (label) label.textContent = isDark ? 'Light Mode' : 'Night Mode';
  if (subLabel) subLabel.textContent = isDark ? 'Switch to light theme' : 'Switch to dark theme';
}

function initSiteTheme() {
  let saved = 'light';
  try { saved = localStorage.getItem('asbi_site_theme') || 'light'; } catch (e) {}
  applySiteTheme(saved);
}

function toggleSiteTheme() {
  const next = document.body.classList.contains('asbi-dark') ? 'light' : 'dark';
  try { localStorage.setItem('asbi_site_theme', next); } catch (e) {}
  applySiteTheme(next);
}

// ব্যানার ১: Organic Foods & Grocery (Banner title always Bangla, stylish font & colorful; CTA shown only on Home)
function getAsbiMartBanner1Html(options = {}) {
  const isBn = getSiteLang() === 'bn';
  const hideCta = !!options.hideCta;
  return `
    <div id="asbimart-banner-1" class="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-amber-900/15 bg-gradient-to-r from-[#FFF8EC] via-[#FBF3E4] to-[#F3E5CE]">
      <div class="grid grid-cols-1 sm:grid-cols-12 items-center min-h-[220px] sm:min-h-[280px] md:min-h-[310px]">
        <div class="sm:col-span-6 p-5 sm:p-8 md:p-10 flex flex-col items-start justify-center z-10">
          <h2 style="font-family: 'Noto Serif Bengali', 'Hind Siliguri', serif;" class="${hideCta ? 'text-3xl sm:text-4xl md:text-[46px]' : 'text-3xl sm:text-4xl md:text-[42px]'} font-black leading-[1.22] tracking-tight">
            <span class="text-[#065F46]">প্রকৃতির</span> <span class="text-[#B45309]">সেরা উপহার,</span><br>
            <span class="inline-block mt-2.5 px-4 py-1 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white shadow-md">
              শতভাগ খাঁটি অর্গানিক!
            </span>
          </h2>
          ${hideCta ? '' : `
            <div class="mt-5 sm:mt-7">
              <a href="category.html?cat=organic_grocery" onclick="filterAndScrollToCategory('organic_grocery'); return false;" class="order-btn-warm order-btn-sheen inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm md:text-base font-bold tracking-wide transition">
                <span>${isBn ? 'অর্গানিক পণ্য দেখুন' : 'Shop Organic Foods'}</span>
                <span>→</span>
              </a>
            </div>
          `}
        </div>
        <div class="sm:col-span-6 h-full p-3 sm:p-4 md:p-5 flex items-center justify-center">
          <div class="grid grid-cols-12 grid-rows-2 gap-2 sm:gap-3 w-full h-[210px] sm:h-[275px] md:h-[300px]">
            <div class="col-span-7 row-span-2 rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
              <img src="https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&amp;fit=crop&amp;w=700&amp;q=85" onerror="this.src='https://placehold.co/600x600/F3DFC1/5A3512?text=Pure+Honey'" alt="Pure Raw Honey" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="col-span-5 row-span-1 rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
              <img src="https://images.unsplash.com/photo-1514537193821-ed4955693802?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/400x300/EFE4D2/5A3512?text=Mixed+Nuts'" alt="Premium Dry Fruits & Nuts" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="col-span-5 row-span-1 grid grid-cols-2 gap-2 sm:gap-3">
              <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
                <img src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&amp;fit=crop&amp;w=400&amp;q=85" onerror="this.src='https://placehold.co/300x300/F7E6A3/6B4F00?text=Pure+Oil'" alt="Cold Pressed Mustard Oil" class="w-full h-full object-cover hover:scale-105 transition duration-500">
              </div>
              <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
                <img src="https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&amp;fit=crop&amp;w=400&amp;q=85" onerror="this.src='https://placehold.co/300x300/FEF3C7/78350F?text=Pure+Ghee'" alt="Pure Organic Ghee" class="w-full h-full object-cover hover:scale-105 transition duration-500">
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ব্যানার ২: Dress & Fashion (Banner title always Bangla, stylish font & colorful; CTA shown only on Home)
function getAsbiMartBanner2Html(options = {}) {
  const isBn = getSiteLang() === 'bn';
  const hideCta = !!options.hideCta;
  return `
    <div id="asbimart-banner-2" class="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-indigo-900/15 bg-gradient-to-l from-[#EEF2FF] via-[#F8F7F4] to-[#E0E7FF]">
      <div class="grid grid-cols-1 sm:grid-cols-12 items-center min-h-[220px] sm:min-h-[280px] md:min-h-[310px]">
        <div class="sm:col-span-6 h-full p-3 sm:p-4 md:p-5 flex items-center justify-center order-2 sm:order-1">
          <div class="grid grid-cols-2 grid-rows-2 gap-2 sm:gap-3 w-full h-[210px] sm:h-[275px] md:h-[300px]">
            <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
              <img src="https://images.unsplash.com/photo-1603400521630-9f2de124b33b?auto=format&amp;fit=crop&amp;w=600&amp;q=85" onerror="this.src='https://placehold.co/400x300/E0E7FF/1E3A8A?text=Fashion+Apparel'" alt="Fashion Apparel" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
              <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/400x300/FEE2E2/991B1B?text=Sport+Sneakers'" alt="Running Sneakers" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
              <img src="https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/400x300/F1F5F9/1E293B?text=White+Sneakers'" alt="Casual Sneakers" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
              <img src="https://images.unsplash.com/photo-1629937757554-84e1271f0507?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/400x300/E2E8F0/0F172A?text=Leather+Shoes'" alt="Leather Shoes" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
          </div>
        </div>

        <div class="sm:col-span-6 p-5 sm:p-8 md:p-10 flex flex-col items-start sm:items-end text-left sm:text-right justify-center z-10 order-1 sm:order-2">
          <h2 style="font-family: 'Noto Serif Bengali', 'Hind Siliguri', serif;" class="${hideCta ? 'text-3xl sm:text-4xl md:text-[46px]' : 'text-3xl sm:text-4xl md:text-[42px]'} font-black leading-[1.22] tracking-tight">
            <span class="text-[#1E3A8A]">আভিজাত্য</span> <span class="text-[#6D28D9]">ও স্টাইলে</span><br>
            <span class="inline-block mt-2.5 px-4 py-1 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-700 to-violet-700 text-white shadow-md">
              অনন্য ফ্যাশন কালেকশন!
            </span>
          </h2>

          ${hideCta ? '' : `
            <div class="mt-5 sm:mt-7">
              <a href="category.html?cat=fashion_dress" onclick="filterAndScrollToCategory('fashion_dress'); return false;" class="order-btn-navy order-btn-sheen inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm md:text-base font-bold tracking-wide transition">
                <span>${isBn ? 'ফ্যাশন কালেকশন দেখুন' : 'Shop Dress & Fashion'}</span>
                <span>→</span>
              </a>
            </div>
          `}
        </div>
      </div>
    </div>
  `;
}

// ব্যানার ৩: Bags, Watches & Accessories (Banner title always Bangla, stylish font & colorful; CTA shown only on Home)
function getAsbiMartBanner3Html(options = {}) {
  const isBn = getSiteLang() === 'bn';
  const hideCta = !!options.hideCta;
  return `
    <div id="asbimart-banner-3" class="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-stone-800/15 bg-gradient-to-r from-[#F5EFE6] via-[#FAF7F2] to-[#E7E5E4]">
      <div class="grid grid-cols-1 sm:grid-cols-12 items-center min-h-[220px] sm:min-h-[280px] md:min-h-[310px]">
        <div class="sm:col-span-6 p-5 sm:p-8 md:p-10 flex flex-col items-start justify-center z-10">
          <h2 style="font-family: 'Noto Serif Bengali', 'Hind Siliguri', serif;" class="${hideCta ? 'text-3xl sm:text-4xl md:text-[46px]' : 'text-3xl sm:text-4xl md:text-[42px]'} font-black leading-[1.22] tracking-tight">
            <span class="text-[#78350F]">ব্যক্তিত্বে</span> <span class="text-[#1E3A8A]">আভিজাত্যের ছোঁয়া,</span><br>
            <span class="inline-block mt-2.5 px-4 py-1 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white shadow-md">
              ঘড়ি, ব্যাগ ও অ্যাক্সেসরিজ!
            </span>
          </h2>

          ${hideCta ? '' : `
            <div class="mt-5 sm:mt-7">
              <a href="category.html?cat=accessories" onclick="filterAndScrollToCategory('accessories'); return false;" class="order-btn-warm order-btn-sheen inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm md:text-base font-bold tracking-wide transition">
                <span>${isBn ? 'অ্যাক্সেসরিজ দেখুন' : 'Shop Accessories'}</span>
                <span>→</span>
              </a>
            </div>
          `}
        </div>

        <div class="sm:col-span-6 h-full p-3 sm:p-4 md:p-5 flex items-center justify-center">
          <div class="grid grid-cols-3 gap-2 sm:gap-3 w-full h-[210px] sm:h-[275px] md:h-[300px]">
            <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90 translate-y-2">
              <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/300x500/F5F5F4/1C1917?text=Watch'" alt="Classic Watch" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="rounded-xl overflow-hidden shadow-lg ring-2 ring-amber-300/90 -translate-y-1">
              <img src="https://images.unsplash.com/photo-1605733513597-a8f8341084e6?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/300x500/FEF3C7/78350F?text=Leather+Bag'" alt="Leather Bag" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90 translate-y-2">
              <img src="https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/300x500/E7E5E4/1C1917?text=Sunglasses'" alt="Aviator Sunglasses" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ব্যানার ৪: Beauty & Personal Care (Banner title always Bangla, stylish font & colorful; CTA shown only on Home)
function getAsbiMartBanner4Html(options = {}) {
  const isBn = getSiteLang() === 'bn';
  const hideCta = !!options.hideCta;
  return `
    <div id="asbimart-banner-4" class="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-emerald-900/15 bg-gradient-to-l from-[#ECFEFF] via-[#F4FBF9] to-[#D1FAE5]">
      <div class="grid grid-cols-1 sm:grid-cols-12 items-center min-h-[220px] sm:min-h-[280px] md:min-h-[310px]">
        <div class="sm:col-span-6 h-full p-3 sm:p-4 md:p-5 flex items-center justify-center order-2 sm:order-1">
          <div class="grid grid-cols-12 grid-rows-2 gap-2 sm:gap-3 w-full h-[210px] sm:h-[275px] md:h-[300px]">
            <div class="col-span-7 row-span-2 rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
              <img src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&amp;fit=crop&amp;w=700&amp;q=85" onerror="this.src='https://placehold.co/600x600/D1FAE5/065F46?text=Personal+Care'" alt="Organic Skincare Collection" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="col-span-5 row-span-1 rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
              <img src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/400x300/CCFBF1/0F766E?text=Tea+Tree+Care'" alt="Face Wash & Serum" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="col-span-5 row-span-1 rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
              <img src="https://images.unsplash.com/photo-1630077318421-5ceace7f0676?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/400x300/ECFDF5/065F46?text=Hair+Oil'" alt="Herbal Hair Oil" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
          </div>
        </div>

        <div class="sm:col-span-6 p-5 sm:p-8 md:p-10 flex flex-col items-start sm:items-end text-left sm:text-right justify-center z-10 order-1 sm:order-2">
          <h2 style="font-family: 'Noto Serif Bengali', 'Hind Siliguri', serif;" class="${hideCta ? 'text-3xl sm:text-4xl md:text-[46px]' : 'text-3xl sm:text-4xl md:text-[42px]'} font-black leading-[1.22] tracking-tight">
            <span class="text-[#065F46]">প্রাকৃতিক যত্নে</span> <span class="text-[#0F766E]">সতেজ ও উজ্জ্বল,</span><br>
            <span class="inline-block mt-2.5 px-4 py-1 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-600 text-white shadow-md">
              হার্বাল বিউটি ও স্কিন কেয়ার!
            </span>
          </h2>

          ${hideCta ? '' : `
            <div class="mt-5 sm:mt-7">
              <a href="category.html?cat=personalcare" onclick="filterAndScrollToCategory('personalcare'); return false;" class="order-btn-green order-btn-sheen inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm md:text-base font-bold tracking-wide transition">
                <span>${isBn ? 'পার্সোনাল কেয়ার দেখুন' : 'Shop Personal Care'}</span>
                <span>→</span>
              </a>
            </div>
          `}
        </div>
      </div>
    </div>
  `;
}

// ব্যানার ৫: Home, Kitchen & Living (Banner title always Bangla, stylish font & colorful; CTA shown only on Home)
function getAsbiMartBanner5Html(options = {}) {
  const isBn = getSiteLang() === 'bn';
  const hideCta = !!options.hideCta;
  return `
    <div id="asbimart-banner-5" class="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-emerald-900/15 bg-gradient-to-r from-[#ECFDF5] via-[#FAF7F0] to-[#FEF3C7]">
      <div class="grid grid-cols-1 sm:grid-cols-12 items-center min-h-[220px] sm:min-h-[280px] md:min-h-[310px]">
        <div class="sm:col-span-6 p-5 sm:p-8 md:p-10 flex flex-col items-start justify-center z-10">
          <h2 style="font-family: 'Noto Serif Bengali', 'Hind Siliguri', serif;" class="${hideCta ? 'text-3xl sm:text-4xl md:text-[46px]' : 'text-3xl sm:text-4xl md:text-[42px]'} font-black leading-[1.22] tracking-tight">
            <span class="text-[#0F766E]">ঘর ও রান্নাঘর</span> <span class="text-[#B45309]">সাজান আধুনিকতায়,</span><br>
            <span class="inline-block mt-2.5 px-4 py-1 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 text-white shadow-md">
              হোম ও কিচেন কালেকশন!
            </span>
          </h2>

          ${hideCta ? '' : `
            <div class="mt-5 sm:mt-7">
              <a href="category.html?cat=home_living" onclick="filterAndScrollToCategory('home_living'); return false;" class="order-btn-green order-btn-sheen inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm md:text-base font-bold tracking-wide transition">
                <span>${isBn ? 'হোম ও কিচেন দেখুন' : 'Shop Home & Kitchen'}</span>
                <span>→</span>
              </a>
            </div>
          `}
        </div>

        <div class="sm:col-span-6 h-full p-3 sm:p-4 md:p-5 flex items-center justify-center">
          <div class="grid grid-cols-2 grid-rows-2 gap-2 sm:gap-3 w-full h-[210px] sm:h-[275px] md:h-[300px]">
            <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
              <img src="https://images.unsplash.com/photo-1592156328757-ae2941276b2c?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/400x300/D1FAE5/065F46?text=Granite+Pan'" alt="Granite Cookware" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
              <img src="https://images.unsplash.com/photo-1550252225-69800809ba78?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/400x300/FEF3C7/92400E?text=Cotton+Bedsheet'" alt="Cotton Bedsheet" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
              <img src="https://images.unsplash.com/photo-1488381397757-59d6261610f4?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/400x300/F1F5F9/1E293B?text=Ceramic+Mug'" alt="Ceramic Mug Set" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90">
              <img src="https://images.unsplash.com/photo-1632244189802-05ddea4709ec?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/400x300/ECFDF5/065F46?text=Table+Lamp'" alt="Nordic Table Lamp" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ব্যানার ৬: Gadgets & Electronics (Banner title always Bangla, stylish font & colorful; CTA shown only on Home)
function getAsbiMartBanner6Html(options = {}) {
  const isBn = getSiteLang() === 'bn';
  const hideCta = !!options.hideCta;
  return `
    <div id="asbimart-banner-6" class="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-blue-900/15 bg-gradient-to-l from-[#EFF6FF] via-[#F8FAFC] to-[#DBEAFE]">
      <div class="grid grid-cols-1 sm:grid-cols-12 items-center min-h-[220px] sm:min-h-[280px] md:min-h-[310px]">
        <div class="sm:col-span-6 h-full p-3 sm:p-4 md:p-5 flex items-center justify-center order-2 sm:order-1">
          <div class="grid grid-cols-3 gap-2 sm:gap-3 w-full h-[210px] sm:h-[275px] md:h-[300px]">
            <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90 translate-y-2">
              <img src="https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/300x500/DBEAFE/1E3A8A?text=Earbuds'" alt="Wireless Earbuds" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="rounded-xl overflow-hidden shadow-lg ring-2 ring-blue-300/90 -translate-y-1">
              <img src="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/300x500/E0E7FF/1E3A8A?text=Bluetooth+Speaker'" alt="Bluetooth Speaker" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
            <div class="rounded-xl overflow-hidden shadow-md ring-2 ring-white/90 translate-y-2">
              <img src="https://images.unsplash.com/photo-1593259037198-c720f4420d7f?auto=format&amp;fit=crop&amp;w=500&amp;q=85" onerror="this.src='https://placehold.co/300x500/EFF6FF/1E3A8A?text=Power+Bank'" alt="Fast Power Bank" class="w-full h-full object-cover hover:scale-105 transition duration-500">
            </div>
          </div>
        </div>

        <div class="sm:col-span-6 p-5 sm:p-8 md:p-10 flex flex-col items-start sm:items-end text-left sm:text-right justify-center z-10 order-1 sm:order-2">
          <h2 style="font-family: 'Noto Serif Bengali', 'Hind Siliguri', serif;" class="${hideCta ? 'text-3xl sm:text-4xl md:text-[46px]' : 'text-3xl sm:text-4xl md:text-[42px]'} font-black leading-[1.22] tracking-tight">
            <span class="text-[#1E3A8A]">স্মার্ট লাইফস্টাইলের</span> <span class="text-[#0284C7]">সেরা সঙ্গী,</span><br>
            <span class="inline-block mt-2.5 px-4 py-1 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white shadow-md">
              প্রিমিয়াম গ্যাজেটস ও টেক!
            </span>
          </h2>

          ${hideCta ? '' : `
            <div class="mt-5 sm:mt-7">
              <a href="category.html?cat=gadgets_essentials" onclick="filterAndScrollToCategory('gadgets_essentials'); return false;" class="order-btn-navy order-btn-sheen inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm md:text-base font-bold tracking-wide transition">
                <span>${isBn ? 'গ্যাজেটস ও টেক দেখুন' : 'Shop Gadgets & Tech'}</span>
                <span>→</span>
              </a>
            </div>
          `}
        </div>
      </div>
    </div>
  `;
}

// মূল রেন্ডার ফাংশন
function sortPromoVideosFirst(list) {
  const hasVid = p => !!(p && p.video && String(p.video).trim());
  return list.slice().sort((a, b) => (hasVid(b) ? 1 : 0) - (hasVid(a) ? 1 : 0));
}

function renderProductGrid(customProducts = null, bannerText = null) {
  const container = document.getElementById('categoryRowsContainer') || document.getElementById('ourProductsGrid');
  const banner = document.getElementById('searchFilterBanner');
  const bannerTitle = document.getElementById('searchBannerText');

  if (!container) return;

  // ১. সার্চ বা কাস্টম ফিল্টার সক্রিয় থাকলে
  if (customProducts !== null) {
    if (banner) {
      banner.classList.remove('hidden');
      if (bannerTitle) bannerTitle.textContent = bannerText || `Showing ${customProducts.length} filtered products`;
    }

    if (customProducts.length === 0) {
      container.innerHTML = `
        <div class="py-16 text-center text-slate-500 bg-white rounded-3xl border border-slate-200 p-8 shadow-xs">
          <span class="text-4xl">🔍</span>
          <p class="text-base font-bold text-slate-800 mt-2">কোনো পণ্য পাওয়া যায়নি!</p>
          <p class="text-xs text-slate-400 mt-1">অন্য কোনো নাম লিখে সার্চ করুন অথবা সব পণ্য দেখতে নিচের বাটনে চাপ দিন।</p>
          <button onclick="resetProductSearchAndFilter()" class="mt-4 px-4 py-2 bg-[#1E3A8A] text-white text-xs font-bold rounded-xl shadow-xs hover:bg-blue-900 transition-all">
            সব পণ্য দেখুন
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="asbi-five-col-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4.5">
        ${customProducts.map(p => generateSingleProductCardHtml(p)).join('')}
      </div>
    `;
    initBestsellerVideoHovers();
    return;
  }

  // ২. ডিফল্ট ভিউ: প্রতিটি ক্যাটাগরি উপরে-নিচে আলাদা সারি হিসেবে রেন্ডার হবে
  if (banner) banner.classList.add('hidden');

  // প্রতিটি ক্যাটাগরির আগে তার নিজস্ব প্রমোশনাল ব্যানার (মোট ৬টি ক্যাটাগরি = ৬টি ব্যানার)
  const categoryBannerAfterIndex = {
    0: getAsbiMartBanner2Html, // Dress & Fashion এর আগে
    1: getAsbiMartBanner3Html, // Bags, Watches & Accessories এর আগে
    2: getAsbiMartBanner4Html, // Beauty & Personal Care এর আগে
    3: getAsbiMartBanner5Html, // Home, Kitchen & Living এর আগে
    4: getAsbiMartBanner6Html  // Gadgets & Electronics এর আগে
  };

  container.innerHTML = CATEGORY_DEFINITIONS.map((cat, index) => {
    const catProducts = sortPromoVideosFirst(PRODUCTS_DATA.filter(cat.filter));
    const isExpanded = !!expandedCategories[cat.id];
    const displayProducts = isExpanded ? catProducts : catProducts.slice(0, 5);

    const bannerRenderer = categoryBannerAfterIndex[index];
    const interRowBanner = bannerRenderer
      ? `
        <div class="pt-6 pb-2">
          ${bannerRenderer()}
        </div>
      `
      : '';

    return `
      <div id="cat-section-${cat.id}" class="cat-row-block space-y-4 pt-2">
        <!-- সারি হেডার (বামে শুধুই ক্যাটাগরির নাম, ডানে View All বোতাম) -->
        <div class="flex items-center justify-between pb-3 border-b-2 border-slate-200">
          <div class="flex items-center gap-3">
            <div>
              <h3 class="text-lg sm:text-xl font-black text-slate-900 tracking-tight ${getSiteLang() === 'bn' ? 'font-bangla' : 'font-brand'}">
                ${getSiteLang() === 'bn' ? (cat.banglaName || cat.englishName) : cat.englishName}
              </h3>
            </div>
          </div>
          
          <!-- ৫টির বেশি পণ্য থাকলে View All বোতাম (সংখ্যা ছাড়া) -->
          ${catProducts.length > 5 ? `
            <button 
              onclick="toggleCategoryExpand('${cat.id}')" 
              class="text-xs sm:text-sm font-bold text-[#1E3A8A] hover:text-blue-900 bg-blue-50/80 hover:bg-blue-100 px-3 sm:px-4 py-1.5 rounded-full border border-blue-200 transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <span>${isExpanded ? (getSiteLang() === 'bn' ? 'সংক্ষিপ্ত করুন' : 'Show Less') : (getSiteLang() === 'bn' ? 'সব দেখুন' : 'View All')}</span>
              <svg class="w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/></svg>
            </button>
          ` : ''}
        </div>

        <!-- পণ্যের গ্রিড (এক সারিতে ৫টি পণ্য) -->
        <div class="asbi-five-col-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4.5">
          ${displayProducts.map(p => generateSingleProductCardHtml(p)).join('')}
        </div>
      </div>
      ${interRowBanner}
    `;
  }).join('');
  initBestsellerVideoHovers();
}

// ক্যাটাগরি এক্সপ্যান্ড বা কলাপ্স টগল
function toggleCategoryExpand(catId) {
  expandedCategories[catId] = !expandedCategories[catId];
  renderProductGrid(null);
}

// ==========================================
// ৩.০. ডেডিকেটেড ক্যাটাগরি পেজ (category.html) কনফিগারেশন ও লজিক
// ==========================================
const CATEGORY_PAGE_CONFIG = {
  organic_grocery: {
    title: 'Organic Foods & Grocery',
    icon: '🍯',
    navKey: 'organic_grocery',
    filter: p => ['honey', 'ghee', 'oil', 'nuts', 'superfood', 'spices', 'organic_grocery'].includes(p.category)
  },
  fashion_dress: {
    title: 'Dress & Fashion',
    icon: '👔',
    navKey: 'fashion_dress',
    filter: p => p.category === 'dress' || p.category === 'fashion_dress'
  },
  dress: {
    title: 'Dress & Fashion',
    icon: '👔',
    navKey: 'fashion_dress',
    filter: p => p.category === 'dress' || p.category === 'fashion_dress'
  },
  accessories: {
    title: 'Bags, Watches & Accessories',
    icon: '⌚',
    navKey: 'accessories',
    filter: p => p.category === 'accessories'
  },
  personalcare: {
    title: 'Beauty & Personal Care',
    icon: '🧴',
    navKey: 'personalcare',
    filter: p => p.category === 'personalcare'
  },
  home_living: {
    title: 'Home, Kitchen & Living',
    icon: '🏠',
    navKey: 'home_living',
    filter: p => p.category === 'home_living'
  },
  gadgets_essentials: {
    title: 'Gadgets & Electronics',
    icon: '🎧',
    navKey: 'gadgets_essentials',
    filter: p => p.category === 'gadgets_essentials'
  },
  honey: {
    title: 'Honey & Sweets',
    icon: '🍯',
    navKey: 'organic_grocery',
    filter: p => p.category === 'honey'
  },
  oil_ghee: {
    title: 'Pure Oil & Ghee',
    icon: '🧈',
    navKey: 'organic_grocery',
    filter: p => p.category === 'ghee' || p.category === 'oil'
  },
  ghee: {
    title: 'Traditional Cow Ghee',
    icon: '🧈',
    navKey: 'organic_grocery',
    filter: p => p.category === 'ghee'
  },
  oil: {
    title: 'Pure Ghani Oils',
    icon: '🫒',
    navKey: 'organic_grocery',
    filter: p => p.category === 'oil'
  },
  nuts: {
    title: 'Nuts & Dry Fruits',
    icon: '🥜',
    navKey: 'organic_grocery',
    filter: p => p.category === 'nuts'
  },
  superfood: {
    title: 'Organic Superfood',
    icon: '🌱',
    navKey: 'organic_grocery',
    filter: p => p.category === 'superfood'
  },
  spices: {
    title: 'Spices & Tea',
    icon: '🍵',
    navKey: 'organic_grocery',
    filter: p => p.category === 'spices'
  },
  offers: {
    title: 'Special Offers',
    icon: '🔥',
    navKey: '',
    filter: p => (p.discountPercent || 0) > 0
  },
  all: {
    title: 'All Products',
    icon: '🌿',
    navKey: '',
    filter: () => true
  }
};

let currentCategoryPageId = 'all';
let currentCategorySort = 'featured';
let currentCategorySubType = 'all';

const CATEGORY_SUBTYPES = {
  organic_grocery: [
    { id: 'all', label: 'All Organic Products', labelBn: 'সব অর্গানিক পণ্য', match: () => true },
    { id: 'honey', label: 'Pure Honey', labelBn: 'খাঁটি মধু', match: p => p.category === 'honey' },
    { id: 'oil_ghee', label: 'Ghee & Mustard Oil', labelBn: 'ঘি ও ঘানিভাঙা তেল', match: p => p.category === 'ghee' || p.category === 'oil' },
    { id: 'nuts', label: 'Nuts & Dates', labelBn: 'বাদাম ও খেজুর', match: p => p.category === 'nuts' },
    { id: 'superfood', label: 'Superfoods & Seeds', labelBn: 'সুপারফুড ও বীজ', match: p => p.category === 'superfood' },
    { id: 'spices', label: 'Spices & Organic Tea', labelBn: 'মসলা ও অর্গানিক চা', match: p => p.category === 'spices' }
  ],
  fashion_dress: [
    { id: 'all', label: 'All Dress & Fashion', labelBn: 'সব ড্রেস ও ফ্যাশন', match: () => true },
    { id: 'panjabi', label: 'Panjabi Collection', labelBn: 'পাঞ্জাবি কালেকশন', match: p => p.id.includes('panjabi') },
    { id: 'shirt', label: 'Formal & Casual Shirts', labelBn: 'ফরমাল ও ক্যাজুয়াল শার্ট', match: p => p.id.includes('shirt') },
    { id: 'women_ethnic', label: 'Saree, Kurti & 3-Piece', labelBn: 'শাড়ি, কুর্তি ও থ্রি-পিস', match: p => /saree|kurti|salwar|abaya/.test(p.id) },
    { id: 'shoes', label: 'Shoes & Sneakers', labelBn: 'জুতা ও স্নিকার্স', match: p => p.id.includes('shoes') }
  ],
  accessories: [
    { id: 'all', label: 'All Watches & Bags', labelBn: 'সব ঘড়ি ও এক্সেসরিজ', match: () => true },
    { id: 'watch', label: 'Wrist Watches', labelBn: 'হাতঘড়ি কালেকশন', match: p => p.id.includes('watch') },
    { id: 'bag', label: 'Backpacks & Handbags', labelBn: 'ব্যাকপ্যাক ও হ্যান্ডব্যাগ', match: p => p.id.includes('bag') },
    { id: 'wallet', label: 'Leather Wallets', labelBn: 'লেদার মানিব্যাগ', match: p => p.id.includes('wallet') },
    { id: 'sunglasses', label: 'Sunglasses', labelBn: 'সানগ্লাস', match: p => p.id.includes('sunglasses') },
    { id: 'perfume', label: 'Perfumes & Attar', labelBn: 'পারফিউম ও আতর', match: p => p.id.includes('perfume') }
  ],
  personalcare: [
    { id: 'all', label: 'All Personal Care', labelBn: 'সব পার্সোনাল কেয়ার', match: () => true },
    { id: 'facewash', label: 'Face Wash & Cleanser', labelBn: 'ফেসওয়াশ ও ক্লিনজার', match: p => p.id.includes('facewash') },
    { id: 'shampoo', label: 'Herbal Shampoo', labelBn: 'হার্বাল শ্যাম্পু', match: p => p.id.includes('shampoo') },
    { id: 'hair_beard_oil', label: 'Hair & Beard Oil', labelBn: 'হেয়ার ও বিয়ার্ড অয়েল', match: p => /hairoil|beard-oil|neem-oil/.test(p.id) },
    { id: 'serum_sunscreen', label: 'Serums, Gels & Sunscreen', labelBn: 'সিরাম, জেল ও সানস্ক্রিন', match: p => /serum|sunscreen|aloe|ubtan|lotion|rosewater/.test(p.id) },
    { id: 'soap_oral', label: 'Organic Soap & Toothpaste', labelBn: 'অর্গানিক সাবান ও টুথপেস্ট', match: p => /soap|toothpaste|lipbalm|tea-tree/.test(p.id) }
  ],
  home_living: [
    { id: 'all', label: 'All Home & Kitchen', labelBn: 'সব হোম ও কিচেন', match: () => true },
    { id: 'cookware', label: 'Cookware & Pans', labelBn: 'ফ্রাইং প্যান ও কুকওয়্যার', match: p => /pan|cookware/.test(p.id) },
    { id: 'bottles', label: 'Bottles & Flasks', labelBn: 'পানির বোতল ও ফ্লাস্ক', match: p => /bottle|mug|lunchbox/.test(p.id) },
    { id: 'dinnerware', label: 'Ceramic Dinnerware', labelBn: 'সিরামিক ডিনার সেট', match: p => p.id.includes('dinnerware') },
    { id: 'bedding', label: 'Bedsheets & Pillows', labelBn: 'বেডশিট ও বালিশ', match: p => /bedsheet|pillow/.test(p.id) },
    { id: 'decor_prayer', label: 'Lamps & Prayer Mats', labelBn: 'ল্যাম্প ও জায়নামাজ', match: p => /lamp|jainamaz/.test(p.id) }
  ],
  gadgets_essentials: [
    { id: 'all', label: 'All Gadgets & Tech', labelBn: 'সব গ্যাজেট ও টেক', match: () => true },
    { id: 'audio', label: 'Earbuds & Speakers', labelBn: 'ইয়ারবাডস, হেডফোন ও স্পিকার', match: p => /earbuds|headphones|speaker|neckband/.test(p.id) },
    { id: 'power', label: 'Power Banks & Chargers', labelBn: 'পাওয়ার ব্যাংক ও চার্জার', match: p => /powerbank|charger/.test(p.id) },
    { id: 'computer', label: 'USB Hubs, Cables & Mouse', labelBn: 'ইউএসবি হাব, কেবল ও মাউস', match: p => /cable|powerstrip|hub|mouse/.test(p.id) },
    { id: 'appliances', label: 'Kettles & Desk Lamps', labelBn: 'ইলেকট্রিক কেটলি ও ডেস্ক ল্যাম্প', match: p => /kettle|lamp/.test(p.id) }
  ]
};

function getSubTypesForCategory(catId) {
  const cfg = CATEGORY_PAGE_CONFIG[catId] || CATEGORY_PAGE_CONFIG.all;
  if (CATEGORY_SUBTYPES[catId]) return CATEGORY_SUBTYPES[catId];
  if (cfg.navKey && CATEGORY_SUBTYPES[cfg.navKey]) return CATEGORY_SUBTYPES[cfg.navKey];
  return [
    { id: 'all', label: 'All Categories', labelBn: 'সব ক্যাটাগরি', match: () => true },
    { id: 'organic', label: 'Organic & Grocery', labelBn: 'অর্গানিক ও গ্রোসারি', match: p => ['honey', 'ghee', 'oil', 'nuts', 'superfood', 'spices'].includes(p.category) },
    { id: 'dress', label: 'Dress & Fashion', labelBn: 'ড্রেস ও ফ্যাশন', match: p => p.category === 'dress' },
    { id: 'accessories', label: 'Watches & Bags', labelBn: 'ঘড়ি ও ব্যাগ', match: p => p.category === 'accessories' },
    { id: 'personalcare', label: 'Personal Care', labelBn: 'পার্সোনাল কেয়ার', match: p => p.category === 'personalcare' },
    { id: 'home_living', label: 'Home & Kitchen', labelBn: 'হোম ও কিচেন', match: p => p.category === 'home_living' },
    { id: 'gadgets_essentials', label: 'Gadgets & Tech', labelBn: 'গ্যাজেটস ও টেক', match: p => p.category === 'gadgets_essentials' }
  ];
}

function renderCategoryBanner(catId) {
  const slot = document.getElementById('categoryBannerSlot');
  if (!slot) return;
  const cfg = CATEGORY_PAGE_CONFIG[catId] || CATEGORY_PAGE_CONFIG.all;
  const key = CATEGORY_SUBTYPES[catId] ? catId : (cfg.navKey || 'organic_grocery');
  const bannerMap = {
    organic_grocery: getAsbiMartBanner1Html,
    fashion_dress: getAsbiMartBanner2Html,
    accessories: getAsbiMartBanner3Html,
    personalcare: getAsbiMartBanner4Html,
    home_living: getAsbiMartBanner5Html,
    gadgets_essentials: getAsbiMartBanner6Html
  };
  const renderer = bannerMap[key] || getAsbiMartBanner1Html;
  slot.innerHTML = renderer({ hideCta: true });
}

function selectCategorySubType(subId) {
  currentCategorySubType = subId || 'all';
  if (typeof closeMobileFilterDrawer === 'function') closeMobileFilterDrawer();
  renderCategoryPage(currentCategoryPageId, currentCategorySort);
}

function renderCategorySidebar(catId) {
  const subListEl = document.getElementById('categorySubTypesList');
  const cfg = CATEGORY_PAGE_CONFIG[catId] || CATEGORY_PAGE_CONFIG.all;
  const baseProducts = PRODUCTS_DATA.filter(cfg.filter);
  const subTypes = getSubTypesForCategory(catId);

  if (subListEl) {
    const isBn = getSiteLang() === 'bn';
    subListEl.innerHTML = subTypes.map(sub => {
      const isActive = currentCategorySubType === sub.id;
      const text = isBn && sub.labelBn ? sub.labelBn : sub.label;
      return `
        <button
          type="button"
          onclick="selectCategorySubType('${sub.id}')"
          class="w-auto lg:w-full flex items-center justify-start gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            isActive
              ? 'bg-[#1E3A8A] text-white shadow-sm'
              : 'bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-[#1E3A8A] border border-slate-200/70'
          }"
        >
          <span class="truncate">${text}</span>
        </button>
      `;
    }).join('');
  }

  const mobileTypesList = document.getElementById('mobileTypesDropdown');
  if (mobileTypesList) {
    const isBn = getSiteLang() === 'bn';
    mobileTypesList.innerHTML = subTypes.map(sub => {
      const isActive = currentCategorySubType === sub.id;
      const text = isBn && sub.labelBn ? sub.labelBn : sub.label;
      return `
        <button
          type="button"
          onclick="selectCategorySubType('${sub.id}'); closeMobileTypesMenu();"
          class="w-full text-left px-3.5 py-2.5 text-xs font-bold transition-colors ${
            isActive
              ? 'bg-blue-50 text-[#1E3A8A]'
              : 'text-slate-700 hover:bg-blue-50'
          }"
        >
          ${text}
        </button>
      `;
    }).join('');
  }

  document.querySelectorAll('[data-sidebar-sort]').forEach(btn => {
    const isActive = btn.getAttribute('data-sidebar-sort') === currentCategorySort;
    btn.className = `w-auto lg:w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
      isActive
        ? 'bg-amber-100 text-[#7A3E0A] border border-amber-300 shadow-2xs'
        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/70'
    }`;
  });
}

function isOnCategoryPage() {
  return !!document.getElementById('categoryPageGrid');
}

// নেভিগেশন মেনু বা ক্যাটাগরি কার্ডে ক্লিক করলে আলাদা ক্যাটাগরি পেজ ওপেন হবে
function closeAllNavDropdowns() {
  document.querySelectorAll('.nav-item-dropdown.active').forEach(el => el.classList.remove('active'));
  if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.nav-item-dropdown')) {
    document.activeElement.blur();
  }
}

function filterAndScrollToCategory(catId) {
  closeAllNavDropdowns();
  const safeCat = (catId && CATEGORY_PAGE_CONFIG[catId]) ? catId : 'all';

  if (isOnCategoryPage()) {
    // ইতিমধ্যেই category.html পেজে থাকলে URL আপডেট করে সরাসরি ওই ক্যাটাগরির প্রোডাক্ট রেন্ডার করা
    const newUrl = `category.html?cat=${encodeURIComponent(safeCat)}`;
    if (window.history && window.history.pushState) {
      window.history.pushState({ cat: safeCat }, '', newUrl);
    }
    const sortSelect = document.getElementById('catSortSelect');
    if (sortSelect) sortSelect.value = 'featured';
    currentCategorySort = 'featured';
    currentCategorySubType = 'all';
    syncSearchInputs('');
    closeSearchSuggestions();
    renderCategoryPage(safeCat, 'featured');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // হোম পেজ বা অন্য যেকোনো পেজ থেকে আলাদা ক্যাটাগরি পেজে নিয়ে যাওয়া
  window.location.href = `category.html?cat=${encodeURIComponent(safeCat)}`;
}

function getCategoryProductsSorted(catId, sortBy = 'featured') {
  const config = CATEGORY_PAGE_CONFIG[catId] || CATEGORY_PAGE_CONFIG.all;
  let list = PRODUCTS_DATA.filter(config.filter).slice();

  if (currentCategorySubType && currentCategorySubType !== 'all') {
    const subDef = getSubTypesForCategory(catId).find(s => s.id === currentCategorySubType);
    if (subDef) {
      list = list.filter(subDef.match);
    }
  }

  const getPrice = p => (p.variants && p.variants[0] ? p.variants[0].price : 0);

  if (sortBy === 'price_asc') {
    list.sort((a, b) => getPrice(a) - getPrice(b));
  } else if (sortBy === 'price_desc') {
    list.sort((a, b) => getPrice(b) - getPrice(a));
  } else if (sortBy === 'discount' || (catId === 'offers' && sortBy === 'featured')) {
    list.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
  } else {
    return sortPromoVideosFirst(list);
  }
  return list;
}

function renderCategoryPage(catId, sortBy = 'featured', customProducts = null, searchBannerText = null) {
  const grid = document.getElementById('categoryPageGrid');
  if (!grid) return;

  const safeCat = (catId && CATEGORY_PAGE_CONFIG[catId]) ? catId : 'all';
  if (currentCategoryPageId !== safeCat) {
    currentCategorySubType = 'all';
  }
  currentCategoryPageId = safeCat;
  currentCategorySort = sortBy || 'featured';

  const sortSelect = document.getElementById('catSortSelect');
  if (sortSelect) sortSelect.value = currentCategorySort;

  const config = CATEGORY_PAGE_CONFIG[safeCat];
  const productsToShow = customProducts !== null
    ? customProducts
    : getCategoryProductsSorted(safeCat, currentCategorySort);

  // সার্চ মোডে ব্যানার হাইড রাখা, আর স্বাভাবিক ক্যাটাগরি মোডে ব্যানার দেখানো
  const bannerSlot = document.getElementById('categoryBannerSlot');
  if (bannerSlot) {
    if (customProducts !== null) {
      bannerSlot.classList.add('hidden');
      bannerSlot.innerHTML = '';
    } else {
      bannerSlot.classList.remove('hidden');
      renderCategoryBanner(safeCat);
    }
  }
  renderCategorySidebar(safeCat);

  // পেজ টাইটেল ও হেডার তথ্য আপডেট
  const isSearchMode = customProducts !== null;
  document.title = isSearchMode && searchBannerText ? `${searchBannerText} — AsbiMart` : `${config.title} — AsbiMart`;
  const breadcrumbEl = document.getElementById('catBreadcrumbName');
  const iconEl = document.getElementById('catPageIcon');
  const titleEl = document.getElementById('catPageTitle');
  const countEl = document.getElementById('catPageCountText');

  const isBn = getSiteLang() === 'bn';
  if (breadcrumbEl) breadcrumbEl.textContent = isSearchMode ? (isBn ? 'সার্চ ফলাফল' : 'Search Results') : config.title;
  if (iconEl) iconEl.textContent = config.icon;
  if (titleEl) titleEl.textContent = isSearchMode && searchBannerText ? searchBannerText : config.title;
  if (countEl) countEl.textContent = '';

  // নেভিগেশন বারে অ্যাক্টিভ ক্যাটাগরি হাইলাইট
  document.querySelectorAll('[data-nav-cat]').forEach(btn => {
    const isActive = config.navKey && btn.getAttribute('data-nav-cat') === config.navKey;
    btn.classList.toggle('bg-blue-800', !!isActive);
    btn.classList.toggle('ring-1', !!isActive);
    btn.classList.toggle('ring-amber-400/70', !!isActive);
    if (isActive && window.innerWidth < 1024) {
      try { btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch (e) {}
    }
  });

  // সার্চ ব্যানার কন্ট্রোল
  const banner = document.getElementById('searchFilterBanner');
  const bannerTitle = document.getElementById('searchBannerText');
  if (banner) {
    if (customProducts !== null) {
      banner.classList.remove('hidden');
      if (bannerTitle) bannerTitle.textContent = searchBannerText || `Showing ${productsToShow.length} matching products`;
    } else {
      banner.classList.add('hidden');
    }
  }

  // প্রোডাক্ট না পাওয়া গেলে এম্পটি স্টেট
  if (productsToShow.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full py-16 text-center text-slate-500 bg-white rounded-3xl border border-[#E5DACB] p-8 shadow-xs">
        <span class="text-4xl">🔍</span>
        <p class="text-base font-bold text-slate-800 mt-2">কোনো পণ্য পাওয়া যায়নি!</p>
        <p class="text-xs text-slate-400 mt-1">অন্য কোনো নাম লিখে সার্চ করুন অথবা এই ক্যাটাগরির সব পণ্য দেখুন।</p>
        <button onclick="resetProductSearchAndFilter()" class="mt-4 px-5 py-2 bg-[#1E3A8A] text-white text-xs font-bold rounded-xl shadow-xs hover:bg-blue-900 transition-all cursor-pointer">
          সব পণ্য দেখুন
        </button>
      </div>
    `;
    renderRelatedProductsSection([], safeCat, isSearchMode);
    return;
  }

  // মেইন পেজের হুবহু ৫-কলাম কার্ড স্টাইলে প্রোডাক্ট রেন্ডার
  grid.innerHTML = productsToShow.map(p => generateSingleProductCardHtml(p)).join('');
  renderRelatedProductsSection(productsToShow, safeCat, isSearchMode);
  initBestsellerVideoHovers();
}

const RELATED_CATEGORY_MAP = {
  honey: ['ghee', 'oil', 'nuts', 'superfood', 'spices'],
  ghee: ['honey', 'oil', 'spices', 'nuts', 'superfood'],
  oil: ['ghee', 'honey', 'spices', 'superfood', 'personalcare'],
  nuts: ['honey', 'superfood', 'ghee', 'spices', 'oil'],
  superfood: ['honey', 'nuts', 'oil', 'spices', 'personalcare'],
  spices: ['ghee', 'oil', 'honey', 'superfood', 'home_living'],
  dress: ['accessories', 'personalcare'],
  accessories: ['dress', 'gadgets_essentials', 'personalcare'],
  personalcare: ['accessories', 'oil', 'honey', 'superfood', 'dress'],
  home_living: ['gadgets_essentials', 'spices', 'ghee', 'oil'],
  gadgets_essentials: ['accessories', 'home_living'],
  organic_grocery: ['honey', 'ghee', 'oil', 'nuts', 'superfood', 'spices'],
  fashion_dress: ['dress', 'accessories', 'personalcare'],
  watches_bags: ['accessories', 'dress', 'gadgets_essentials'],
  personal_care: ['personalcare', 'oil', 'honey', 'superfood'],
  home_kitchen: ['home_living', 'spices', 'ghee', 'gadgets_essentials'],
  gadgets_tech: ['gadgets_essentials', 'accessories', 'home_living'],
  all: ['honey', 'ghee', 'oil', 'nuts', 'dress', 'accessories', 'personalcare', 'home_living', 'gadgets_essentials']
};

let _relatedCandidatesCache = [];
let _relatedVisibleCount = 10;

function getRelatedInitialCount() {
  return window.innerWidth < 640 ? 6 : 10; // মোবাইল: ৩×২=৬টি, ডেস্কটপ: ৫×২=১০টি (২ রো)
}

function renderRelatedGridSlice() {
  const grid = document.getElementById('relatedProductsGrid');
  const showMoreWrap = document.getElementById('relatedShowMoreWrap');
  const showMoreBtn = document.getElementById('relatedShowMoreBtn');
  if (!grid) return;

  const visibleItems = _relatedCandidatesCache.slice(0, _relatedVisibleCount);
  grid.innerHTML = visibleItems.map(p => generateSingleProductCardHtml(p)).join('');

  if (showMoreWrap && showMoreBtn) {
    if (_relatedVisibleCount < _relatedCandidatesCache.length) {
      const isBn = getSiteLang() === 'bn';
      showMoreBtn.textContent = isBn ? 'আরও দেখুন' : 'Show More';
      showMoreWrap.classList.remove('hidden');
    } else {
      showMoreWrap.classList.add('hidden');
    }
  }
  initBestsellerVideoHovers();
}

function showMoreRelatedProducts() {
  const step = window.innerWidth < 640 ? 6 : 10;
  _relatedVisibleCount = Math.min(_relatedCandidatesCache.length, _relatedVisibleCount + step);
  renderRelatedGridSlice();
}

/**
 * সার্চ বা ক্যাটাগরি গ্রিডের নিচে সিমিলার প্রোডাক্টস / ফর ইউ সাজেশন সেকশন রেন্ডার করে।
 */
function renderRelatedProductsSection(displayedProducts, catId, isSearchMode) {
  const section = document.getElementById('relatedProductsSection');
  const grid = document.getElementById('relatedProductsGrid');
  const headingEl = document.getElementById('relatedProductsHeading');
  if (!section || !grid || typeof PRODUCTS_DATA === 'undefined') return;

  const displayedIds = new Set((displayedProducts || []).map(p => p.id));
  const isSubFiltered = !isSearchMode && typeof currentCategorySubType !== 'undefined' && currentCategorySubType !== 'all';
  const useSimilarLabel = (isSearchMode && displayedIds.size > 0) || isSubFiltered;
  const isBn = getSiteLang() === 'bn';

  if (headingEl) {
    headingEl.textContent = useSimilarLabel
      ? (isBn ? 'সিমিলার প্রোডাক্টস' : 'Similar Products')
      : (isBn ? 'আপনার জন্য (For You)' : 'For You');
  }

  // ব্যবহারকারীর সর্বশেষ দেখা বা সার্চ করা ক্যাটাগরি সংরক্ষণ
  if (!isSearchMode && catId && catId !== 'all') {
    try { localStorage.setItem('asbi_last_interest_cat', catId); } catch (e) {}
  } else if (isSearchMode && displayedProducts && displayedProducts.length > 0 && displayedProducts[0].category) {
    try { localStorage.setItem('asbi_last_interest_cat', displayedProducts[0].category); } catch (e) {}
  }

  // কাছাকাছি ক্যাটাগরি প্রায়োরিটি লিস্ট (সিমিলারিটি অনুযায়ী)
  const targetCategories = [];
  const pushUniqueCats = (cats) => {
    (cats || []).forEach(c => {
      if (c && !targetCategories.includes(c)) targetCategories.push(c);
    });
  };

  if (isSearchMode && displayedProducts && displayedProducts.length > 0) {
    const freq = {};
    displayedProducts.forEach(p => {
      if (p.category) freq[p.category] = (freq[p.category] || 0) + 1;
    });
    const matchedCats = Object.keys(freq).sort((a, b) => freq[b] - freq[a]);
    pushUniqueCats(matchedCats);
    matchedCats.forEach(c => pushUniqueCats(RELATED_CATEGORY_MAP[c]));
  } else if (isSubFiltered) {
    const config = typeof CATEGORY_CONFIG !== 'undefined' ? CATEGORY_CONFIG[catId] : null;
    if (config && Array.isArray(config.categories)) {
      pushUniqueCats(config.categories);
    }
    pushUniqueCats(RELATED_CATEGORY_MAP[currentCategorySubType]);
    pushUniqueCats(RELATED_CATEGORY_MAP[catId]);
  } else if (catId && catId !== 'all') {
    pushUniqueCats(RELATED_CATEGORY_MAP[catId]);
  } else {
    let lastCat = 'honey';
    try { lastCat = localStorage.getItem('asbi_last_interest_cat') || 'honey'; } catch (e) {}
    pushUniqueCats(RELATED_CATEGORY_MAP[lastCat]);
  }
  pushUniqueCats(RELATED_CATEGORY_MAP.all);

  // প্রতিটি ক্যাটাগরির ভেতরে প্রোমো ভিডিও/বেস্টসেলার অগ্রাধিকার, কিন্তু কাছাকাছি ক্যাটাগরির ক্রম অটুট থাকবে
  const candidates = [];
  const addedIds = new Set(displayedIds);
  targetCategories.forEach(cat => {
    const matches = PRODUCTS_DATA.filter(p => p.category === cat && !addedIds.has(p.id));
    if (matches.length === 0) return;
    const sortedMatches = sortPromoVideosFirst(
      matches.slice().sort((a, b) => {
        const scoreA = (a.isBestSeller ? 2 : 0) + (a.discountPercent ? 1 : 0);
        const scoreB = (b.isBestSeller ? 2 : 0) + (b.discountPercent ? 1 : 0);
        return scoreB - scoreA;
      })
    );
    sortedMatches.forEach(p => {
      addedIds.add(p.id);
      candidates.push(p);
    });
  });

  if (candidates.length === 0) {
    _relatedCandidatesCache = [];
    section.classList.add('hidden');
    grid.innerHTML = '';
    return;
  }

  _relatedCandidatesCache = candidates.slice(0, 30);
  _relatedVisibleCount = getRelatedInitialCount();
  section.classList.remove('hidden');
  renderRelatedGridSlice();
}

function handleCategorySortChange(sortBy) {
  if (typeof closeMobileSortMenu === 'function') closeMobileSortMenu();
  if (typeof closeMobileFilterDrawer === 'function') closeMobileFilterDrawer();
  renderCategoryPage(currentCategoryPageId, sortBy);
}

function initCategoryPage() {
  if (!isOnCategoryPage()) return;
  const params = new URLSearchParams(window.location.search);
  const qParam = (params.get('q') || params.get('search') || '').trim();
  if (qParam) {
    syncSearchInputs(qParam);
    handleSearch(qParam, true);
  } else {
    const catParam = (params.get('cat') || 'all').trim();
    const sortSelect = document.getElementById('catSortSelect');
    const initialSort = sortSelect ? sortSelect.value : 'featured';
    renderCategoryPage(catParam, initialSort);
  }

  window.addEventListener('popstate', () => {
    const p = new URLSearchParams(window.location.search);
    const q = (p.get('q') || p.get('search') || '').trim();
    if (q) {
      syncSearchInputs(q);
      handleSearch(q, true);
      return;
    }
    const c = (p.get('cat') || 'all').trim();
    renderCategoryPage(c, currentCategorySort);
  });
}

// ==========================================
// ৪. প্রফেশনাল দ্বিভাষিক স্মার্ট সার্চ ইঞ্জিন (English + বাংলা + Banglish + Fuzzy + Live UX)
// ==========================================
const SEARCH_SYNONYM_GROUPS = [
  ['honey', 'modhu', 'madhu', 'modu', 'modhoo', 'mou', 'mow', 'মধু', 'হানি', 'মধূ', 'sweet', 'sweets', 'মিষ্টি'],
  ['honeycomb', 'comb', 'chak', 'chaksaho', 'চাক', 'চাকসহ', 'মৌচাক'],
  ['sundarban', 'sundarbans', 'sundorbon', 'sundorban', 'সুন্দরবন', 'সুন্দরবনের'],
  ['kalojira', 'kalijira', 'kalojeera', 'kalonji', 'black seed', 'blackseed', 'nigella', 'কালোজিরা', 'কালিজিরা', 'ব্ল্যাক সিড'],
  ['litchi', 'lychee', 'lichu', 'lechu', 'লিচু', 'লিচুর'],
  ['mustard', 'sorisha', 'shorisha', 'sorshe', 'shorshe', 'sorisa', 'সরিষা', 'সরিষার', 'মাস্টার্ড'],
  ['ghee', 'ghi', 'gawa', 'gaoa', 'gava', 'danadar', 'butter', 'ঘি', 'ঘী', 'গাওয়া', 'গাওয়া', 'দানাদার'],
  ['buffalo', 'mohish', 'mohisher', 'মহিষ', 'মহিষের'],
  ['cultured', 'bilon', 'bakhon', 'bilona', 'বিলোন', 'বাখন'],
  ['oil', 'tel', 'toil', 'tail', 'ghani', 'ghanibhanga', 'cold pressed', 'তেল', 'অয়েল', 'অয়েল', 'ঘানি', 'ঘানিভাঙা'],
  ['coconut', 'narikel', 'narkel', 'narikol', 'নারিকেল', 'নারকেল', 'কোকোনাট'],
  ['sesame', 'til', 'tiler', 'তিল', 'তিলের'],
  ['nut', 'nuts', 'badam', 'dry fruit', 'dry fruits', 'dryfruits', 'mixed', 'mix', 'বাদাম', 'নাট', 'নাটস', 'ড্রাই ফ্রুটস', 'মিক্সড'],
  ['almond', 'almonds', 'kathbadam', 'katbadam', 'california', 'কাঠবাদাম', 'আমন্ড', 'ক্যালিফোর্নিয়া'],
  ['cashew', 'cashews', 'kaju', 'kajubadam', 'কাজু', 'কাজুবাদাম'],
  ['walnut', 'walnuts', 'akhrot', 'akhrote', 'kashmiri', 'আখরোট', 'ওয়ালনাট', 'কাশ্মীরি'],
  ['pista', 'pistachio', 'pistachios', 'pesta', 'pestabadam', 'iranian', 'পেস্তা', 'পিস্তা', 'ইরানি'],
  ['raisin', 'raisins', 'kismis', 'kishmish', 'kismish', 'afghan', 'কিসমিস', 'কিশমিশ', 'আফগান'],
  ['date', 'dates', 'khejur', 'khajur', 'khejor', 'খেজুর', 'খেজুরের', 'ডেটস'],
  ['ajwa', 'azwa', 'madinah', 'madina', 'আজওয়া', 'আজওয়া', 'মদিনা', 'মদিনার'],
  ['mabroom', 'mabrum', 'saudi', 'মাবরুম', 'সৌদি'],
  ['chia', 'chiaseed', 'chiya', 'চিয়া', 'চিয়া'],
  ['flax', 'flaxseed', 'tisi', 'tishi', 'teesee', 'তিসি', 'ফ্ল্যাক্স'],
  ['pumpkin', 'kumra', 'kumrar', 'mistikumra', 'কুমড়া', 'কুমড়া', 'কুমড়ার'],
  ['sunflower', 'surjomukhi', 'shurjomukhi', 'surjamukhi', 'সূর্যমুখী'],
  ['seed', 'seeds', 'bij', 'beej', 'বীজ', 'সিড'],
  ['moringa', 'sojina', 'sajna', 'sajina', 'sojna', 'সজিনা', 'সজনে', 'মরিঙ্গা', 'মরিংগা'],
  ['neem', 'nim', 'নিম', 'নিমের'],
  ['soap', 'saban', 'shaban', 'সাবান', 'সোপ'],
  ['toothpaste', 'paste', 'clove', 'lobongo', 'টুথপেস্ট', 'পেস্ট'],
  ['toothbrush', 'brush', 'bamboo', 'bambu', 'টুথব্রাশ', 'ব্রাশ', 'ব্যাম্বু'],
  ['aloe', 'aloevera', 'gel', 'jel', 'ghritokumari', 'অ্যালোভেরা', 'এলোভেরা', 'জেল', 'ঘৃতকুমারী'],
  ['lotion', 'shea', 'cream', 'লোশন', 'বডি লোশন'],
  ['ubtan', 'besan', 'উবটান'],
  ['rosewater', 'rose water', 'golapjol', 'golap', 'গোলাপজল', 'গোলাপ জল'],
  ['lipbalm', 'lip balm', 'লিপবাম', 'লিপ বাম'],
  ['tea tree', 'teatree', 'টি ট্রি', 'টি-ট্রি'],
  ['turmeric', 'holud', 'halud', 'haldi', 'হলুদ', 'টার্মারিক'],
  ['chilli', 'chili', 'morich', 'marich', 'mirch', 'মরিচ'],
  ['cumin', 'jira', 'jeera', 'জিরা', 'জিরার'],
  ['coriander', 'dhonia', 'dhoniya', 'dhone', 'ধনিয়া', 'ধনিয়া', 'ধনে'],
  ['cardamom', 'elach', 'elachi', 'elaichi', 'sobuj', 'এলাচ', 'এলাচি', 'সবুজ এলাচ'],
  ['spice', 'spices', 'mosla', 'moshla', 'masala', 'gura', 'powder', 'মসলা', 'মশলা', 'গুঁড়া', 'গুঁড়া', 'পাউডার'],
  ['tea', 'cha', 'chha', 'chapata', 'green tea', 'greentea', 'black tea', 'sreemangal', 'srimangal', 'sylhet', 'চা', 'চা পাতা', 'গ্রিন টি', 'শ্রীমঙ্গল', 'সিলেট'],
  ['salt', 'pink salt', 'himalayan', 'lobon', 'labon', 'nun', 'লবণ', 'লবন', 'সল্ট', 'পিংক সল্ট', 'হিমালয়ান', 'নুন'],
  ['combo', 'pack', 'package', 'bundle', 'family', 'royal', 'gift', 'কম্বো', 'প্যাক', 'প্যাকেজ'],
  ['superfood', 'health', 'diet', 'সুপারফুড', 'হেলথ'],
  ['personalcare', 'personal', 'care', 'herbal', 'পার্সোনাল', 'কেয়ার', 'হার্বাল', 'বিউটি'],
  ['organic', 'pure', 'khati', 'raw', 'kacha', 'অর্গানিক', 'খাঁটি', 'কাঁচা', 'প্রাকৃতিক'],
  ['panjabi', 'punjabi', 'kurta', 'পাঞ্জাবি', 'পাঞ্জাবী'],
  ['shirt', 'shirts', 'shart', 'formal', 'casual', 'linen', 'denim', 'শার্ট', 'ড্রেস শার্ট'],
  ['saree', 'sari', 'shari', 'jamdani', 'katan', 'শাড়ি', 'শাড়ি', 'জামদানি', 'কাতান'],
  ['dress', 'kurti', 'salwar', 'kameez', 'abaya', 'hijab', 'fashion', 'ড্রেস', 'কুর্তি', 'সালোয়ার', 'কামিজ', 'থ্রি-পিস', 'আবায়া', 'আবায়া', 'হিজাব', 'ফ্যাশন'],
  ['shoe', 'shoes', 'sneaker', 'sneakers', 'loafer', 'loafers', 'juta', 'জুতা', 'স্নিকার্স', 'লোফার', 'লোফার্স'],
  ['watch', 'watches', 'wristwatch', 'ghori', 'ghari', 'smartwatch', 'ঘড়ি', 'ঘড়ি', 'হাতঘড়ি', 'স্মার্টওয়াচ'],
  ['bag', 'bags', 'backpack', 'handbag', 'tote', 'sling', 'ব্যাগ', 'ব্যাকপ্যাক', 'হ্যান্ডব্যাগ'],
  ['wallet', 'manibag', 'purse', 'মানিব্যাগ', 'ওয়ালেট', 'ওয়ালেট'],
  ['sunglass', 'sunglasses', 'choshma', 'সানগ্লাস', 'চশমা'],
  ['perfume', 'ator', 'attar', 'oud', 'পারফিউম', 'আতর', 'উদ'],
  ['facewash', 'face wash', 'cleanser', 'ফেসওয়াশ', 'ফেসওয়াশ'],
  ['shampoo', 'hair', 'hairoil', 'beard', 'dari', 'শ্যাম্পু', 'চুল', 'হেয়ার অয়েল', 'বিয়ার্ড', 'দাড়ি'],
  ['serum', 'sunscreen', 'সিরাম', 'সানস্ক্রিন'],
  ['pan', 'cookware', 'frying', 'skillet', 'dinnerware', 'ceramic', 'প্যান', 'ফ্রাইং প্যান', 'কুকওয়্যার', 'ডিনার সেট', 'সিরামিক'],
  ['bottle', 'flask', 'thermos', 'botol', 'বোতল', 'ফ্লাস্ক', 'পানির বোতল'],
  ['mug', 'cup', 'lunchbox', 'lunch box', 'মগ', 'লাঞ্চ বক্স'],
  ['bedsheet', 'pillow', 'lamp', 'jainamaz', 'বেডশিট', 'চাদর', 'বালিশ', 'ল্যাম্প', 'জায়নামাজ', 'জায়নামাজ'],
  ['earbuds', 'earbud', 'tws', 'headphone', 'headphones', 'neckband', 'speaker', 'ইয়ারবাডস', 'ইয়ারবাডস', 'হেডফোন', 'নেকব্যান্ড', 'স্পিকার'],
  ['powerbank', 'power bank', 'charger', 'cable', 'powerstrip', 'usb', 'hub', 'mouse', 'পাওয়ার ব্যাংক', 'পাওয়ার ব্যাংক', 'চার্জার', 'কেবল', 'মাউস', 'হাব'],
  ['kettle', 'electric kettle', 'কেটলি', 'ইলেকট্রিক কেটলি']
];

const BN_DIGITS_MAP = { '০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9' };
const POPULAR_SEARCH_TERMS = [
  { query: 'Honey', labelEn: '🍯 Pure Honey', labelBn: '🍯 খাঁটি মধু' },
  { query: 'Ghee', labelEn: '🧈 Cow Ghee', labelBn: '🧈 গাওয়া ঘি' },
  { query: 'Mustard Oil', labelEn: '🫒 Mustard Oil', labelBn: '🫒 সরিষার তেল' },
  { query: 'Panjabi', labelEn: '👔 Panjabi', labelBn: '👔 পাঞ্জাবি' },
  { query: 'Watch', labelEn: '⌚ Watch', labelBn: '⌚ হাতঘড়ি' },
  { query: 'Earbuds', labelEn: '🎧 Earbuds', labelBn: '🎧 ইয়ারবাডস' }
];

let searchDebounceTimer = null;
let searchActiveIndex = -1;

function normalizeSearchText(str) {
  let s = String(str || '');
  if (typeof s.normalize === 'function') s = s.normalize('NFC');
  s = s.replace(/[০-৯]/g, d => BN_DIGITS_MAP[d] || d);
  // Normalize decomposed Bangla nukta forms if any remain
  s = s.replace(/\u09A1\u09BC/g, 'ড়').replace(/\u09A2\u09BC/g, 'ঢ়').replace(/\u09AF\u09BC/g, 'য়');
  return s
    .toLowerCase()
    .replace(/[।,.\-_()\[\]\/\\'"+&!?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getSearchRecentList() {
  try {
    const raw = JSON.parse(localStorage.getItem('asbi_recent_searches') || '[]');
    return Array.isArray(raw) ? raw.slice(0, 5) : [];
  } catch (e) {
    return [];
  }
}

function saveSearchRecentTerm(term) {
  const clean = (term || '').trim();
  if (!clean || clean.length < 2) return;
  try {
    const prev = getSearchRecentList().filter(x => x.toLowerCase() !== clean.toLowerCase());
    prev.unshift(clean);
    localStorage.setItem('asbi_recent_searches', JSON.stringify(prev.slice(0, 5)));
  } catch (e) {}
}

function clearSearchRecentList(e, targetId) {
  if (e) e.stopPropagation();
  try { localStorage.removeItem('asbi_recent_searches'); } catch (err) {}
  renderEmptySearchSuggestions(targetId);
}

function syncSearchInputs(val, sourceId) {
  const mainInput = document.getElementById('mainSearchInput');
  const mobInput = document.getElementById('mobileSearchInput');
  const mainClear = document.getElementById('mainSearchClearBtn');
  const mobClear = document.getElementById('mobileSearchClearBtn');
  if (mainInput && sourceId !== 'mainSearchInput' && mainInput.value !== val) mainInput.value = val;
  if (mobInput && sourceId !== 'mobileSearchInput' && mobInput.value !== val) mobInput.value = val;
  const hasVal = String(val || '').trim().length > 0;
  if (mainClear) mainClear.classList.toggle('hidden', !hasVal);
  if (mobClear) mobClear.classList.toggle('hidden', !hasVal);
}

function clearSearchInput(targetId) {
  syncSearchInputs('');
  searchActiveIndex = -1;
  const input = document.getElementById(targetId === 'mobileSearchSuggestions' ? 'mobileSearchInput' : 'mainSearchInput');
  if (input) input.focus();
  renderEmptySearchSuggestions(targetId);
}

function damerauLevenshtein(a, b) {
  const la = a.length, lb = b.length;
  if (Math.abs(la - lb) > 2) return 99;
  const dp = Array.from({ length: la + 1 }, () => new Array(lb + 1).fill(0));
  for (let i = 0; i <= la; i++) dp[i][0] = i;
  for (let j = 0; j <= lb; j++) dp[0][j] = j;
  for (let i = 1; i <= la; i++) {
    for (let j = 1; j <= lb; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + cost);
      }
    }
  }
  return dp[la][lb];
}

function expandSearchToken(token) {
  const terms = new Set([token]);
  if (token.length < 2) return terms;

  let exactHit = false;
  for (const group of SEARCH_SYNONYM_GROUPS) {
    if (group.includes(token)) {
      exactHit = true;
      group.forEach(w => terms.add(w));
    }
  }
  if (exactHit) return terms;

  for (const group of SEARCH_SYNONYM_GROUPS) {
    const matched = group.some(word => {
      if (token.length >= 2 && word.startsWith(token)) return true;
      if (word.length >= 3 && token.startsWith(word)) return true;
      return false;
    });
    if (matched) {
      group.forEach(w => terms.add(w));
    }
  }
  return terms;
}

function buildProductSearchFields(p) {
  const titleBn = normalizeSearchText(p.banglaName);
  const titleEn = normalizeSearchText(p.name);
  const catBn = normalizeSearchText(p.categoryBangla);
  const catEn = normalizeSearchText(p.category);
  const desc = normalizeSearchText(p.description);
  const benefits = normalizeSearchText((p.benefits || []).join(' '));
  const variants = normalizeSearchText((p.variants || []).map(v => v.size).join(' '));
  const idText = normalizeSearchText((p.id || '').replace(/-/g, ' '));
  const titleWords = new Set([...titleBn.split(' '), ...titleEn.split(' ')].filter(Boolean));
  const allWords = new Set([...titleWords, ...catBn.split(' '), ...catEn.split(' '), ...idText.split(' ')].filter(Boolean));
  return { titleBn, titleEn, catBn, catEn, desc, benefits, variants, idText, titleWords, allWords };
}

function matchInText(text, wordsSet, term) {
  if (!term) return 0;
  if (wordsSet && wordsSet.has(term)) return 150;
  if (wordsSet) {
    for (const w of wordsSet) {
      if (w.startsWith(term)) {
        if (term.length >= 3) return 120;
        if (term.length === 2) return 95;
        return 70;
      }
    }
  }
  if (term.length >= 2 && text.includes(term)) return 85;
  // Fuzzy typo tolerance for longer tokens
  if (term.length >= 4 && wordsSet) {
    const maxDist = term.length >= 7 ? 2 : 1;
    for (const w of wordsSet) {
      if (w.length >= 4 && damerauLevenshtein(term, w) <= maxDist) {
        return 55;
      }
    }
  }
  return 0;
}

function scoreProductAgainstTerms(fields, expandedTerms) {
  let best = 0;
  for (const term of expandedTerms) {
    if (!term) continue;
    const titleScore = Math.max(
      matchInText(fields.titleBn, fields.titleWords, term),
      matchInText(fields.titleEn, fields.titleWords, term)
    );
    if (titleScore > best) {
      best = titleScore;
      continue;
    }
    if (term.length >= 2) {
      if (fields.catBn.includes(term) || fields.catEn.includes(term) || fields.idText.includes(term)) {
        if (best < 50) best = 50;
      } else if (fields.benefits.includes(term) || fields.variants.includes(term)) {
        if (best < 30) best = 30;
      } else if (term.length > 2 && fields.desc.includes(term)) {
        if (best < 15) best = 15;
      }
    }
  }
  return best;
}

function searchProductsSmart(query) {
  const norm = normalizeSearchText(query);
  if (!norm || typeof PRODUCTS_DATA === 'undefined' || !Array.isArray(PRODUCTS_DATA)) return [];

  const tokens = norm.split(' ').filter(Boolean);
  const expandedPerToken = tokens.map(t => expandSearchToken(t));
  const fullPhraseTerms = expandSearchToken(norm);

  const strictMatches = [];
  const relaxedMatches = [];

  for (const p of PRODUCTS_DATA) {
    const fields = buildProductSearchFields(p);
    let allTokensMatched = true;
    let totalScore = 0;
    let matchedTokenCount = 0;

    // পুরো বাক্য ম্যাচ হলে বাড়তি অগ্রাধিকার
    const phraseScore = scoreProductAgainstTerms(fields, fullPhraseTerms);
    if (phraseScore > 0) totalScore += phraseScore + 35;

    for (const expanded of expandedPerToken) {
      const s = scoreProductAgainstTerms(fields, expanded);
      if (s > 0) {
        totalScore += s;
        matchedTokenCount++;
      } else {
        allTokensMatched = false;
      }
    }

    if (p.isBestSeller && totalScore > 0) totalScore += 6;

    if (allTokensMatched && totalScore > 0) {
      strictMatches.push({ product: p, score: totalScore });
    } else if (matchedTokenCount > 0) {
      relaxedMatches.push({ product: p, score: totalScore });
    }
  }

  const finalList = strictMatches.length > 0 ? strictMatches : relaxedMatches;
  finalList.sort((a, b) => b.score - a.score);
  return finalList.map(item => item.product);
}

function highlightSearchMatch(text, query) {
  const rawText = String(text || '');
  const tokens = normalizeSearchText(query).split(' ').filter(t => t.length >= 1);
  if (tokens.length === 0) return escapeHtml(rawText);

  const safePatterns = tokens
    .map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .filter(Boolean);
  if (safePatterns.length === 0) return escapeHtml(rawText);

  try {
    const regex = new RegExp(`(${safePatterns.join('|')})`, 'gi');
    let result = '';
    let lastIndex = 0;
    let match;
    while ((match = regex.exec(rawText)) !== null) {
      if (match.index > lastIndex) {
        result += escapeHtml(rawText.slice(lastIndex, match.index));
      }
      result += `<mark class="bg-amber-200/80 text-slate-900 rounded px-0.5 font-black">${escapeHtml(match[0])}</mark>`;
      lastIndex = regex.lastIndex;
      if (match[0].length === 0) {
        regex.lastIndex++;
      }
    }
    if (lastIndex < rawText.length) {
      result += escapeHtml(rawText.slice(lastIndex));
    }
    return result || escapeHtml(rawText);
  } catch (e) {
    return escapeHtml(rawText);
  }
}

function renderEmptySearchSuggestions(targetId) {
  const container = document.getElementById(targetId);
  if (!container) return;
  const isBn = getSiteLang() === 'bn';
  const recent = getSearchRecentList();

  const recentHtml = recent.length > 0 ? `
    <div class="p-3 border-b border-slate-100">
      <div class="flex items-center justify-between mb-2">
        <span class="text-[11px] font-bold text-slate-500 uppercase tracking-wide">${isBn ? 'সাম্প্রতিক সার্চ' : 'Recent Searches'}</span>
        <button type="button" onclick="clearSearchRecentList(event, '${targetId}')" class="text-[10px] font-bold text-rose-500 hover:text-rose-700 cursor-pointer">${isBn ? 'মুছুন' : 'Clear'}</button>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${recent.map(term => `
          <button type="button" data-query="${escapeHtml(term)}" onclick="applyQuickSearchTerm(this.dataset.query)" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-[#1E3A8A] text-[11px] font-semibold border border-slate-200 transition-colors cursor-pointer">
            <span>🕒</span>
            <span>${escapeHtml(term)}</span>
          </button>
        `).join('')}
      </div>
    </div>
  ` : '';

  const popularHtml = `
    <div class="p-3">
      <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-2">${isBn ? 'জনপ্রিয় সার্চ' : 'Popular Searches'}</div>
      <div class="flex flex-wrap gap-1.5">
        ${POPULAR_SEARCH_TERMS.map(item => `
          <button type="button" onclick="applyQuickSearchTerm('${item.query}')" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50/80 hover:bg-amber-100 text-amber-900 text-[11px] font-bold border border-amber-200/80 transition-colors cursor-pointer">
            ${isBn ? item.labelBn : item.labelEn}
          </button>
        `).join('')}
      </div>
    </div>
  `;

  container.innerHTML = recentHtml + popularHtml;
  container.classList.remove('hidden');
}

function applyQuickSearchTerm(term) {
  syncSearchInputs(term);
  handleSearch(term);
}

function handleSearchFocus(query, targetId) {
  if (typeof closeLangMenu === 'function') closeLangMenu();
  if (typeof closeMoreMenu === 'function') closeMoreMenu();
  const q = (query || '').trim();
  if (!q) {
    renderEmptySearchSuggestions(targetId);
  } else {
    renderLiveSearchSuggestionsImmediate(q, targetId);
  }
}

function handleLiveSearchSuggestions(query, targetId) {
  const sourceId = targetId === 'mobileSearchSuggestions' ? 'mobileSearchInput' : 'mainSearchInput';
  syncSearchInputs(query, sourceId);
  searchActiveIndex = -1;

  if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
  const q = (query || '').trim();
  if (q.length === 0) {
    renderEmptySearchSuggestions(targetId);
    return;
  }
  searchDebounceTimer = setTimeout(() => {
    renderLiveSearchSuggestionsImmediate(query, targetId);
  }, 90);
}

function renderLiveSearchSuggestionsImmediate(query, targetId) {
  const container = document.getElementById(targetId);
  if (!container) return;
  const q = (query || '').trim();
  const isBn = getSiteLang() === 'bn';

  if (q.length === 0) {
    renderEmptySearchSuggestions(targetId);
    return;
  }

  const allMatches = searchProductsSmart(q);
  const matches = allMatches.slice(0, 7);

  // Matching Categories Quick Links
  const normQ = normalizeSearchText(q);
  const matchingCats = (typeof CATEGORY_DEFINITIONS !== 'undefined' ? CATEGORY_DEFINITIONS : []).filter(cat => {
    const en = normalizeSearchText(cat.englishName);
    const bn = normalizeSearchText(cat.banglaName);
    return en.includes(normQ) || bn.includes(normQ);
  }).slice(0, 2);

  if (matches.length === 0 && matchingCats.length === 0) {
    container.innerHTML = `
      <div class="p-4 text-center text-xs text-slate-500">
        <div class="text-2xl mb-1">🔍</div>
        <p class="font-bold text-slate-700">${isBn ? `"${escapeHtml(q)}" এর জন্য কোনো পণ্য পাওয়া যায়নি!` : `No products found for "${escapeHtml(q)}"`}</p>
        <p class="text-[11px] text-slate-400 mt-1">${isBn ? 'মধু / honey, ঘি / ghee, সরিষার তেল, পাঞ্জাবি বা ঘড়ি লিখে খুঁজুন' : 'Try searching: Honey, Ghee, Mustard Oil, Panjabi, Watch, Earbuds'}</p>
      </div>
    `;
    container.classList.remove('hidden');
    return;
  }

  const catHtml = matchingCats.length > 0 ? `
    <div class="px-3 py-2 bg-slate-50/80 border-b border-slate-100 flex flex-wrap items-center gap-1.5">
      <span class="text-[10px] font-bold text-slate-400 uppercase">${isBn ? 'ক্যাটাগরি:' : 'Categories:'}</span>
      ${matchingCats.map(c => `
        <button type="button" onclick="closeSearchSuggestions(); filterAndScrollToCategory('${c.id}')" class="px-2.5 py-0.5 rounded-full bg-blue-50 hover:bg-[#1E3A8A] text-[#1E3A8A] hover:text-white text-[11px] font-bold border border-blue-200 transition-colors cursor-pointer">
          ${c.icon} ${isBn ? c.banglaName : c.englishName} →
        </button>
      `).join('')}
    </div>
  ` : '';

  container.innerHTML = `
    <div class="px-3 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-semibold">
      <span>${isBn ? `সাজেশন (${toBanglaNum(allMatches.length)}টি পণ্য)` : `Suggestions (${allMatches.length} results)`}</span>
      <span class="text-[10px] text-slate-400 hidden sm:inline">${isBn ? '↑↓ বাছাই ও Enter চাপুন' : '↑↓ Navigate • Enter to select'}</span>
    </div>
    ${catHtml}
    <div class="divide-y divide-slate-100">
      ${matches.map((p, idx) => {
        const primaryTitle = isBn ? (p.banglaName || p.name) : (p.name || p.banglaName);
        return `
          <div 
            data-sug-index="${idx}"
            data-product-id="${escapeHtml(p.id)}"
            data-query="${escapeHtml(q)}"
            onclick="selectSearchProduct(this.dataset.productId, this.dataset.query)" 
            class="search-suggestion-item p-2.5 hover:bg-blue-50/70 cursor-pointer flex items-center gap-3 transition-colors group"
          >
            <img src="${p.image}" alt="${escapeHtml(primaryTitle)}" class="w-10 h-10 rounded-xl object-cover border border-slate-200 flex-shrink-0 bg-slate-50" />
            <div class="flex-grow min-w-0">
              <p class="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-[#1E3A8A] truncate ${isBn ? 'font-bangla-title' : 'font-brand'}">${highlightSearchMatch(primaryTitle, q)}</p>
            </div>
          </div>
        `;
      }).join('')}
    </div>
    <div 
      data-query="${escapeHtml(q)}"
      onclick="handleSearch(this.dataset.query);" 
      class="p-2.5 bg-blue-50 text-center text-xs font-bold text-[#1E3A8A] hover:bg-blue-100 cursor-pointer transition-colors"
    >
      🔍 ${isBn
        ? `"${escapeHtml(q)}" এর সকল পণ্য দেখুন (${toBanglaNum(allMatches.length)}) →`
        : `View all ${allMatches.length} results for "${escapeHtml(q)}" →`}
    </div>
  `;
  container.classList.remove('hidden');
}

function handleSearchKeydown(event, targetId) {
  const container = document.getElementById(targetId);
  const items = container && !container.classList.contains('hidden')
    ? Array.from(container.querySelectorAll('.search-suggestion-item'))
    : [];

  if (event.key === 'ArrowDown' && items.length > 0) {
    event.preventDefault();
    searchActiveIndex = (searchActiveIndex + 1) % items.length;
    updateSearchHighlight(items);
    return;
  }
  if (event.key === 'ArrowUp' && items.length > 0) {
    event.preventDefault();
    searchActiveIndex = (searchActiveIndex - 1 + items.length) % items.length;
    updateSearchHighlight(items);
    return;
  }
  if (event.key === 'Escape') {
    closeSearchSuggestions();
    return;
  }
  if (event.key === 'Enter') {
    event.preventDefault();
    if (searchActiveIndex >= 0 && items[searchActiveIndex]) {
      items[searchActiveIndex].click();
      return;
    }
    const input = event.target;
    handleSearch(input ? input.value : '');
    closeSearchSuggestions();
  }
}

function updateSearchHighlight(items) {
  items.forEach((el, idx) => {
    const active = idx === searchActiveIndex;
    el.classList.toggle('bg-blue-50', active);
    el.classList.toggle('ring-1', active);
    el.classList.toggle('ring-inset', active);
    el.classList.toggle('ring-[#1E3A8A]/25', active);
    if (active) {
      try { el.scrollIntoView({ block: 'nearest' }); } catch (e) {}
    }
  });
}

function selectSearchProduct(productId, queryText) {
  if (queryText) saveSearchRecentTerm(queryText);
  closeSearchSuggestions();
  if (typeof openProductDetailPage === 'function') {
    openProductDetailPage(productId);
  } else {
    handleSearch(queryText || productId);
  }
}

function selectSearchSuggestion(productName) {
  syncSearchInputs(productName);
  closeSearchSuggestions();
  handleSearch(productName);
}

function closeSearchSuggestions() {
  searchActiveIndex = -1;
  const mainSug = document.getElementById('mainSearchSuggestions');
  const mobSug = document.getElementById('mobileSearchSuggestions');
  if (mainSug) mainSug.classList.add('hidden');
  if (mobSug) mobSug.classList.add('hidden');
}

// বাইরে ক্লিক করলে সাজেশন বন্ধ হবে
document.addEventListener('click', (e) => {
  if (!e.target.closest('#mainSearchInput') && !e.target.closest('#mainSearchSuggestions') && !e.target.closest('#mainSearchClearBtn') &&
      !e.target.closest('#mobileSearchInput') && !e.target.closest('#mobileSearchSuggestions') && !e.target.closest('#mobileSearchClearBtn')) {
    closeSearchSuggestions();
  }
});

// এন্টার বা সার্চ বোতামে চাপ দিলে বাংলা/ইংলিশ/বাংলিশ স্মার্ট ফিল্টার হয়ে আলাদা পেজে ওপেন হবে
function handleSearch(query, skipPushState = false) {
  closeSearchSuggestions();
  const q = (query || '').trim();
  syncSearchInputs(q);
  if (!q) {
    resetProductSearchAndFilter();
    return;
  }
  saveSearchRecentTerm(q);

  // হোম পেজ বা অন্য যেকোনো পেজ থেকে সার্চ করলে স্ক্রল না হয়ে সরাসরি আলাদা সার্চ রেজাল্ট পেজে রাউটিং হবে
  if (!isOnCategoryPage()) {
    window.location.href = `category.html?q=${encodeURIComponent(q)}`;
    return;
  }

  // সার্চ স্টেট ও শেয়ারযোগ্য ইউআরএল আপডেট (Shareable Search Query Permalinks)
  if (!skipPushState && typeof window !== 'undefined' && window.history && window.history.pushState) {
    try {
      const currentUrl = new URL(window.location.href);
      currentUrl.searchParams.set('q', q);
      window.history.pushState({ search: q }, '', currentUrl.toString());
    } catch (e) {}
  }

  const filtered = searchProductsSmart(q);
  const isBn = getSiteLang() === 'bn';
  const bannerLabel = isBn
    ? `"${q}" এর সার্চ ফলাফল`
    : `Search results for "${q}"`;

  renderCategoryPage(
    currentCategoryPageId,
    currentCategorySort,
    filtered,
    bannerLabel
  );
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetProductSearchAndFilter() {
  syncSearchInputs('');
  closeSearchSuggestions();

  if (typeof window !== 'undefined' && window.history && window.history.pushState) {
    try {
      const currentUrl = new URL(window.location.href);
      if (currentUrl.searchParams.has('q')) {
        currentUrl.searchParams.delete('q');
        window.history.pushState({}, '', currentUrl.pathname + (currentUrl.search || ''));
      }
    } catch (e) {}
  }

  if (isOnCategoryPage()) {
    renderCategoryPage(currentCategoryPageId, currentCategorySort, null, null);
    return;
  }
  renderProductGrid(null);
}

// ফিল্টার বাটনে চাপ দিলে
function filterByCategory(catId) {
  filterAndScrollToCategory(catId);
}

// ==========================================
// ৩.১. টপ প্রোডাক্টস ২-কলাম অনুভূমিক গ্রিড (সকল বেস্ট সেলার পণ্য)
// ==========================================
function renderTopProductsGrid() {
  const container = document.getElementById('topProductsGrid');
  if (!container) return;

  // আসবির নির্দেশ অনুযায়ী টপ বেস্ট সেলার সেকশনে নির্দিষ্ট ৪টি পণ্য দেখানো হবে
  const topProducts = PRODUCTS_DATA.filter(p => p.isBestSeller).slice(0, 4);
  if (topProducts.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-12 text-center text-slate-500">
        <p class="text-base font-semibold">কোনো টপ প্রোডাক্ট পাওয়া যায়নি!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = topProducts.map(product => {
    const defaultVar = product.variants[0];
    const isBn = getSiteLang() === 'bn';
    const displayTitle = isBn ? product.banglaName : (product.name || product.banglaName);
    return `
      <div class="product-card-horizontal relative group asbi-card-with-video">
        <!-- উপরের ডান কোনায় লোগোর ৩য় রঙ (মিন্ট গ্রিন #10B981) দিয়ে আকর্ষণীয় Best Seller সাইন (শুধু ডেস্কটপে) -->
        <div class="top-bestseller-badge hidden sm:inline-flex items-center gap-1 bg-[#10B981] text-white text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-md shadow-emerald-600/30 border border-emerald-300/60 font-brand pointer-events-none select-none">
          <svg class="w-3 h-3 fill-current text-amber-200 flex-shrink-0" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
          <span>Best Seller</span>
        </div>

        <!-- বাম দিকের ৫০% অংশ: প্রোডাক্টের ইমেজ, হোভার ভিডিও ও ডিসকাউন্ট (ক্লিক করলে বিস্তারিত পেজ খুলবে) -->
        <div onclick="openProductDetailPage('${product.id}')" class="card-img-col w-1/2 relative bg-slate-50 overflow-hidden flex-shrink-0 cursor-pointer" title="বিস্তারিত দেখতে ক্লিক করুন">
          <img 
            src="${product.image}" 
            alt="${escapeHtml(displayTitle)}" 
            loading="lazy"
            class="bestseller-static-img w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          ${product.video ? `
            <!-- মাউস হোভার করলে অটোমেটিক ভিডিও চলার প্রিভিউ -->
            <video 
              class="bestseller-hover-video absolute inset-0 w-full h-full object-cover opacity-0 pointer-events-none transition-opacity duration-300"
              muted 
              loop 
              playsinline 
              preload="metadata"
              data-video-src="${resolveMediaAssetPath(product.video)}"
            >
              ${getMediaFallbackSources(product.video, product.videoFallback)}
            </video>

            <!-- পরিচ্ছন্ন ও ছিমছাম মোবাইল ট্যাপ বাটন (কোনো টেক্সট ছাড়া শুধু প্লে/পজ আইকন) -->
            <button type="button" class="video-play-tap-btn absolute bottom-2.5 left-2.5 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/60 hover:bg-emerald-600 active:scale-90 text-white flex items-center justify-center shadow-md border border-white/30 backdrop-blur-xs transition-all cursor-pointer" title="ভিডিও প্রিভিউ দেখুন" aria-label="ভিডিও প্রিভিউ">
              <svg class="video-play-icon w-3.5 h-3.5 fill-current text-white ml-0.5" viewBox="0 0 20 20"><path d="M4.5 3.5l11 6.5-11 6.5z"/></svg>
              <svg class="video-pause-icon w-3.5 h-3.5 fill-current text-white hidden" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>
            </button>
          ` : ''}
          <!-- প্রোডাক্টের গায়ে সামান্য লাল হাইলাইট ডিসকাউন্ট ব্যাজ (মোবাইলে হাইড, প্রাইসের পাশেই দেখাবে) -->
          ${product.discountPercent ? `
            <div class="hidden sm:block absolute top-2.5 left-2.5 z-10 bg-rose-600 text-white text-[11px] font-black px-2.5 py-0.5 rounded-md shadow-md font-brand pointer-events-none">
              -${toBanglaNum(product.discountPercent)}%
            </div>
          ` : ''}
        </div>

        <!-- ডান দিকের ৫০% অংশ: ড্রপডাউন ছাড়া পরিচ্ছন্নভাবে শুধু নাম, প্রাইস, ছোট ডিসকাউন্ট হাইলাইট ও বাটনসমূহ -->
        <div class="top-card-info-col w-1/2 p-3 sm:p-4 sm:pt-9 flex flex-col justify-between">
          <div class="space-y-2">
            <!-- বড় ও স্পষ্ট নাম (ক্লিক করলে বিস্তারিত পেজ খুলবে) -->
            <h3 onclick="openProductDetailPage('${product.id}')" class="font-black text-slate-900 text-base sm:text-lg leading-snug line-clamp-2 hover:text-[#1E3A8A] transition-colors ${isBn ? 'font-bangla-title' : 'font-brand'} tracking-wide cursor-pointer" title="${escapeHtml(displayTitle)}">
              ${escapeHtml(displayTitle)}
            </h3>

            <!-- প্রাইস ও ছোট ডিসকাউন্ট হাইলাইট -->
            <div class="flex items-center flex-wrap gap-1.5 pt-0.5">
              <div class="flex items-baseline gap-0.5">
                <span class="text-xs font-bold text-slate-600">৳</span>
                <span id="top-price-val-${product.id}" class="text-lg sm:text-xl font-black text-[#1E3A8A] font-brand">
                  ${toBanglaNum(defaultVar.price)}
                </span>
              </div>
              ${defaultVar.originalPrice ? `
                <span id="top-orig-val-${product.id}" class="text-[11px] text-slate-400 line-through font-brand">
                  ৳${toBanglaNum(defaultVar.originalPrice)}
                </span>
              ` : ''}
              ${product.discountPercent ? `
                <span class="text-[10px] font-black text-rose-600 bg-rose-50 border border-rose-200 px-1.5 py-0.5 rounded-md font-brand">
                  -${toBanglaNum(product.discountPercent)}%
                </span>
              ` : ''}
            </div>
          </div>

          <!-- বাটনস: বাম পাশে Add to Cart, ডান পাশে Order Now -->
          <div class="grid grid-cols-2 gap-1.5 mt-3 pt-2.5 border-t border-slate-100">
            <button 
              onclick="addTopProductToCart('${product.id}')"
              class="py-2 px-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-[11px] rounded-lg border border-emerald-200 transition-colors flex items-center justify-center gap-1 font-brand cursor-pointer"
            >
              <svg class="w-3.5 h-3.5 stroke-current" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              <span>${isBn ? 'কার্ট' : 'Add to Cart'}</span>
            </button>

            <button 
              onclick="quickOrderNowTopProduct('${product.id}')"
              class="py-2 px-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 text-white font-black text-[11px] rounded-lg shadow-sm transition-all flex items-center justify-center gap-1 active:scale-95 font-brand cursor-pointer"
            >
              <svg class="w-3 h-3 fill-current" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd"/></svg>
              <span>${isBn ? 'অর্ডার' : 'Order Now'}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  initBestsellerVideoHovers();
}

function changeTopProductPrice(productId) {
  const select = document.getElementById(`top-var-${productId}`);
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!select || !product) return;
  const v = product.variants[parseInt(select.value)];
  const pElem = document.getElementById(`top-price-val-${productId}`);
  const origElem = document.getElementById(`top-orig-val-${productId}`);
  if (pElem) pElem.textContent = toBanglaNum(v.price);
  if (origElem && v.originalPrice) origElem.textContent = `৳${toBanglaNum(v.originalPrice)}`;
}

function addTopProductToCart(productId) {
  const select = document.getElementById(`top-var-${productId}`);
  const vIndex = select ? parseInt(select.value) : 0;
  addToCart(productId, vIndex, 1);
}

function quickOrderNowTopProduct(productId) {
  const select = document.getElementById(`top-var-${productId}`);
  const vIndex = select ? parseInt(select.value) : 0;
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  checkoutProduct = {
    ...product,
    selectedVariant: product.variants[vIndex]
  };
  openCheckoutModal();
}

function changeProductCardPrice(productId) {
  const select = document.getElementById(`var-${productId}`);
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!select || !product) return;
  const v = product.variants[parseInt(select.value)];
  const pElem = document.getElementById(`price-val-${productId}`);
  const origElem = document.getElementById(`orig-val-${productId}`);
  if (pElem) pElem.textContent = toBanglaNum(v.price);
  if (origElem && v.originalPrice) origElem.textContent = `৳${toBanglaNum(v.originalPrice)}`;
}

function addCardProductToCart(productId) {
  const select = document.getElementById(`var-${productId}`);
  const vIndex = select ? parseInt(select.value) : 0;
  addToCart(productId, vIndex, 1);
}

// ==========================================
// ৩.২. বেস্ট সেলার প্রোডাক্টের রিয়েলিস্টিক ভিডিও হোভার ও প্লেব্যাক হ্যান্ডলার
// ==========================================
function initBestsellerVideoHovers() {
  const cards = document.querySelectorAll('#topProductsGrid .product-card-horizontal, .asbi-card-with-video');
  cards.forEach(card => {
    if (card.dataset.videoHoverInit === 'true') return;
    card.dataset.videoHoverInit = 'true';

    const video = card.querySelector('.bestseller-hover-video');
    if (!video) return;

    const playIcon = card.querySelector('.video-play-icon');
    const pauseIcon = card.querySelector('.video-pause-icon');
    const tapBtn = card.querySelector('.video-play-tap-btn, .video-indicator-badge');

    let playPromise = null;
    let isPlaying = false;
    let resetTimer = null;

    const markVideoReady = () => {
      video.classList.add('video-ready');
    };

    if (video.readyState >= 2) {
      markVideoReady();
    } else {
      video.addEventListener('loadeddata', markVideoReady, { once: true });
      video.addEventListener('canplay', markVideoReady, { once: true });
    }

    const startPlaying = () => {
      if (resetTimer) {
        clearTimeout(resetTimer);
        resetTimer = null;
      }

      video.muted = true;
      video.playsInline = true;
      video.loop = true;

      // Lazy load video source on first interaction if needed
      if (!video.src && video.dataset.videoSrc) {
        const sources = video.querySelectorAll('source');
        if (sources.length === 0) {
          video.src = video.dataset.videoSrc;
        }
      }

      card.classList.add('video-playing');
      if (playIcon) playIcon.classList.add('hidden');
      if (pauseIcon) pauseIcon.classList.remove('hidden');

      try {
        playPromise = video.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise.then(() => {
            isPlaying = true;
            markVideoReady();
          }).catch(() => {
            isPlaying = false;
            if (!card.matches(':hover') && !card.classList.contains('touch-active')) {
              card.classList.remove('video-playing');
              if (playIcon) playIcon.classList.remove('hidden');
              if (pauseIcon) pauseIcon.classList.add('hidden');
            }
          });
        } else {
          isPlaying = true;
          markVideoReady();
        }
      } catch (err) {
        isPlaying = false;
        if (!card.matches(':hover') && !card.classList.contains('touch-active')) {
          card.classList.remove('video-playing');
          if (playIcon) playIcon.classList.remove('hidden');
          if (pauseIcon) pauseIcon.classList.add('hidden');
        }
      }
    };

    const stopPlaying = () => {
      card.classList.remove('video-playing');
      card.classList.remove('touch-active');
      if (playIcon) playIcon.classList.remove('hidden');
      if (pauseIcon) pauseIcon.classList.add('hidden');

      const doPauseAndReset = () => {
        try {
          video.pause();
          isPlaying = false;
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            if (!card.classList.contains('video-playing')) {
              try { video.currentTime = 0; } catch (e) {}
            }
          }, 350);
        } catch (e) {}
      };

      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(doPauseAndReset).catch(doPauseAndReset);
      } else {
        doPauseAndReset();
      }
    };

    // Desktop hover: মাউস কার্সার কার্ড বা ছবির ওপর আসলে কোনো টেক্সট ছাড়াই শুধু পরিচ্ছন্ন ভিডিও চলবে
    card.addEventListener('mouseenter', startPlaying);
    card.addEventListener('mouseleave', stopPlaying);

    // Mobile / Touch support: পরিচ্ছন্ন ছোট ট্যাপ বাটনে ক্লিক করলে প্লে/পজ হবে
    if (tapBtn) {
      let lastTap = 0;
      tapBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const now = Date.now();
        if (now - lastTap < 350) return;
        lastTap = now;

        if (card.classList.contains('video-playing')) {
          stopPlaying();
        } else {
          card.classList.add('touch-active');
          startPlaying();
        }
      });
    }
  });
}

// ==========================================
// ৪. একক পণ্যের সম্পূর্ণ বিস্তারিত পেজ (Product Details Page)
// ==========================================
let currentDetailProduct = null;
let currentDetailVariantIndex = 0;
let currentDetailQty = 1;
let currentDetailActiveImage = '';
let currentReviewRating = 5;

function isOnProductPage() {
  return !!document.getElementById('productDetailMain');
}

function openProductDetailPage(productId, skipPushState = false) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  // অন্য পেইজ থেকে ক্লিক করলে ডেডিকেটেড প্রোডাক্ট ডিটেইল পেইজে (product.html) নিয়ে যাওয়া
  if (!isOnProductPage()) {
    window.location.href = `product.html?id=${encodeURIComponent(productId)}`;
    return;
  }

  // পেজের রানিং হোভার ভিডিও পজ ও রিসেট করা
  document.querySelectorAll('.bestseller-hover-video').forEach(vid => {
    try {
      vid.pause();
      vid.currentTime = 0;
    } catch (e) {}
  });
  document.querySelectorAll('.video-playing').forEach(el => {
    el.classList.remove('video-playing', 'touch-active');
    const playIcon = el.querySelector('.video-play-icon');
    const pauseIcon = el.querySelector('.video-pause-icon');
    if (playIcon) playIcon.classList.remove('hidden');
    if (pauseIcon) pauseIcon.classList.add('hidden');
  });

  currentDetailProduct = product;
  currentDetailVariantIndex = 0;
  currentDetailQty = 1;
  currentDetailActiveImage = (product.gallery && product.gallery.length > 0) ? product.gallery[0] : product.image;
  currentReviewRating = 5;

  const content = document.getElementById('productDetailContent');
  if (!content) return;

  renderProductDetailView();
  loadProductReviewsFromServer(product.id);

  // পেজ টাইটেল ও ব্রেডক্রাম্ব আপডেট
  const isBn = getSiteLang() === 'bn';
  const prodTitle = isBn ? (product.nameBn || product.nameEn) : (product.nameEn || product.nameBn);
  document.title = `${prodTitle} — AsbiMart`;
  const bcName = document.getElementById('prodBreadcrumbName');
  const bcCatLink = document.getElementById('prodBreadcrumbCatLink');
  if (bcName) bcName.textContent = prodTitle;
  if (bcCatLink) {
    const catId = product.category || 'all';
    const catCfg = (typeof CATEGORY_CONFIG !== 'undefined' && CATEGORY_CONFIG[catId]) ? CATEGORY_CONFIG[catId] : null;
    bcCatLink.href = `category.html?cat=${encodeURIComponent(catId)}`;
    bcCatLink.textContent = catCfg ? catCfg.title : (isBn ? 'পণ্যসমূহ' : 'Products');
  }

  // লগইন করা গ্রাহকের নাম রিভিউ বক্সে স্বয়ংক্রিয়ভাবে বসানো
  try {
    const authUser = getParsedAuthUser();
    const authorInput = document.getElementById('reviewAuthorName');
    if (authUser && authUser.loggedIn && authUser.name && authorInput && !authorInput.value) {
      authorInput.value = authUser.name;
    }
  } catch (e) {}

  // নিচে সিমিলার প্রোডাক্টস সাজেশন সেকশন রেন্ডার
  renderRelatedProductsSection([product], product.category || 'all', true);
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // পারমালিংক ও শেয়ারযোগ্য ইউআরএল স্টেট আপডেট (SEO & Shareable Product URL)
  if (!skipPushState && typeof window !== 'undefined' && window.history && window.history.pushState) {
    try {
      const currentUrl = new URL(window.location.href);
      currentUrl.searchParams.set('id', productId);
      currentUrl.searchParams.delete('product');
      window.history.pushState({ productId }, '', currentUrl.toString());
    } catch (e) {}
  }
}

function initProductDetailPage() {
  if (!isOnProductPage()) return;
  const params = new URLSearchParams(window.location.search);
  let prodId = params.get('id') || params.get('product');
  if (!prodId && window.location.pathname.startsWith('/product/')) {
    prodId = window.location.pathname.replace('/product/', '').replace(/\/$/, '');
  }
  if (prodId) {
    prodId = decodeURIComponent(prodId).trim();
  }

  const product = prodId ? PRODUCTS_DATA.find(p => p.id === prodId) : null;
  if (product) {
    openProductDetailPage(product.id, true);
  } else {
    const content = document.getElementById('productDetailContent');
    if (content) {
      const isBn = getSiteLang() === 'bn';
      content.innerHTML = `
        <div class="py-16 text-center space-y-4">
          <div class="text-4xl">🔍</div>
          <h2 class="text-xl font-black text-slate-900">${isBn ? 'দুঃখিত, পণ্যটি পাওয়া যায়নি!' : 'Sorry, product not found!'}</h2>
          <p class="text-sm text-slate-500">${isBn ? 'এই লিংকটি সঠিক নয় অথবা পণ্যটি বর্তমানে স্টকে নেই।' : 'This product link may be invalid or no longer available.'}</p>
          <a href="index.html" class="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-xs sm:text-sm font-bold shadow-xs hover:bg-blue-900 transition-all">
            ${isBn ? 'হোম পেজে ফিরে যান' : 'Back to Home'}
          </a>
        </div>
      `;
    }
    renderRelatedProductsSection([], 'all', false);
  }

  window.addEventListener('popstate', () => {
    const p = new URLSearchParams(window.location.search);
    const nextId = p.get('id') || p.get('product');
    if (nextId) {
      openProductDetailPage(decodeURIComponent(nextId).trim(), true);
    }
  });
}

async function loadProductReviewsFromServer(productId) {
  try {
    const res = await fetch(`/api/products/${encodeURIComponent(productId)}/reviews`);
    if (!res.ok) return;
    const data = await res.json();
    if (!data.success || !Array.isArray(data.reviews)) return;
    if (!currentDetailProduct || currentDetailProduct.id !== productId) return;

    const existingSeed = (currentDetailProduct._seedReviews || currentDetailProduct.reviews || []).filter(r => !r._fromServer);
    if (!currentDetailProduct._seedReviews) {
      currentDetailProduct._seedReviews = existingSeed;
    }
    const serverMarked = data.reviews.map(r => ({ ...r, _fromServer: true }));
    currentDetailProduct.reviews = [...serverMarked, ...currentDetailProduct._seedReviews];
    renderReviewsList();
  } catch (e) {}
}

function closeProductDetailPage() {
  const mainVideo = document.getElementById('detailMainPreviewVideo');
  if (mainVideo) {
    mainVideo.pause();
    mainVideo.currentTime = 0;
  }
  if (isOnProductPage()) {
    return;
  }
  const modal = document.getElementById('productDetailModal');
  if (modal) {
    modal.classList.add('hidden');
  }
  document.body.classList.remove('overflow-hidden');
  currentDetailProduct = null;

  if (typeof window !== 'undefined' && window.history && window.history.pushState) {
    try {
      const currentUrl = new URL(window.location.href);
      if (currentUrl.searchParams.has('product')) {
        currentUrl.searchParams.delete('product');
        window.history.pushState({}, '', currentUrl.pathname + (currentUrl.search || ''));
      }
    } catch (e) {}
  }
}

function selectDetailThumbnail(imgUrl) {
  currentDetailActiveImage = imgUrl;
  const mainImg = document.getElementById('detailMainPreviewImg');
  const mainVideo = document.getElementById('detailMainPreviewVideo');
  if (mainVideo) {
    mainVideo.pause();
    mainVideo.classList.add('hidden');
  }
  if (mainImg) {
    mainImg.src = imgUrl;
    mainImg.classList.remove('hidden');
  }
  document.querySelectorAll('.detail-thumbnail-btn[data-src]').forEach(btn => {
    if (btn.getAttribute('data-src') === imgUrl) {
      btn.className = 'detail-thumbnail-btn w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-emerald-600 ring-2 ring-emerald-300 shadow-sm transition-all flex-shrink-0 cursor-pointer bg-slate-50';
    } else {
      btn.className = 'detail-thumbnail-btn w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-slate-200 hover:border-slate-400 opacity-70 hover:opacity-100 transition-all flex-shrink-0 cursor-pointer bg-slate-50';
    }
  });
  const videoBtn = document.getElementById('detailVideoThumbBtn');
  if (videoBtn) {
    videoBtn.className = 'detail-thumbnail-btn relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-900 text-white flex flex-col items-center justify-center gap-1 opacity-80 hover:opacity-100 shadow-sm transition-all flex-shrink-0 cursor-pointer group';
  }
}

function selectDetailVideo(videoSrc) {
  const mainImg = document.getElementById('detailMainPreviewImg');
  const mainVideo = document.getElementById('detailMainPreviewVideo');
  if (mainImg && mainVideo) {
    mainImg.classList.add('hidden');
    mainVideo.classList.remove('hidden');
    mainVideo.play().catch(() => {});
  }
  document.querySelectorAll('.detail-thumbnail-btn[data-src]').forEach(btn => {
    btn.className = 'detail-thumbnail-btn w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-slate-200 hover:border-slate-400 opacity-70 hover:opacity-100 transition-all flex-shrink-0 cursor-pointer bg-slate-50';
  });
  const videoBtn = document.getElementById('detailVideoThumbBtn');
  if (videoBtn) {
    videoBtn.className = 'detail-thumbnail-btn relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-emerald-500 ring-2 ring-emerald-300 shadow-md transition-all flex-shrink-0 cursor-pointer bg-slate-900 text-white flex flex-col items-center justify-center gap-1';
  }
}

function selectDetailVariant(index) {
  if (!currentDetailProduct || !currentDetailProduct.variants[index]) return;
  currentDetailVariantIndex = index;
  const variant = currentDetailProduct.variants[index];

  const priceVal = document.getElementById('detailPriceVal');
  const origPriceVal = document.getElementById('detailOrigPriceVal');
  const stockVal = document.getElementById('detailStockVal');

  if (priceVal) priceVal.textContent = toBanglaNum(variant.price);
  if (origPriceVal) {
    if (variant.originalPrice) {
      origPriceVal.textContent = `৳${toBanglaNum(variant.originalPrice)}`;
      origPriceVal.classList.remove('hidden');
    } else {
      origPriceVal.classList.add('hidden');
    }
  }
  if (stockVal) stockVal.textContent = toBanglaNum(variant.stock || 25);

  document.querySelectorAll('.detail-var-btn').forEach((btn, idx) => {
    if (idx === index) {
      btn.className = 'detail-var-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border-2 border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200 shadow-xs transition-all';
    } else {
      btn.className = 'detail-var-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-all';
    }
  });
}

function changeDetailQty(delta) {
  const newQty = currentDetailQty + delta;
  if (newQty >= 1 && newQty <= 99) {
    currentDetailQty = newQty;
    const qtyElem = document.getElementById('detailQtyDisplay');
    if (qtyElem) qtyElem.textContent = String(currentDetailQty);
  }
}

function addDetailProductToCart() {
  if (!currentDetailProduct) return;
  addToCart(currentDetailProduct.id, currentDetailVariantIndex, currentDetailQty);
}

function orderNowDetailProduct() {
  if (!currentDetailProduct) return;
  const selectedVariant = currentDetailProduct.variants[currentDetailVariantIndex];
  checkoutProduct = {
    ...currentDetailProduct,
    selectedVariant: selectedVariant,
    quantity: currentDetailQty
  };
  closeProductDetailPage();
  openCheckoutModal();
}

function setReviewRating(rating) {
  currentReviewRating = rating;
  for (let i = 1; i <= 5; i++) {
    const star = document.getElementById(`review-star-${i}`);
    if (star) {
      if (i <= rating) {
        star.classList.remove('text-slate-300');
        star.classList.add('text-amber-400');
      } else {
        star.classList.remove('text-amber-400');
        star.classList.add('text-slate-300');
      }
    }
  }
  const ratingText = document.getElementById('reviewRatingFeedback');
  if (ratingText) {
    const labels = {
      1: '১ স্টার - খুব খারাপ',
      2: '২ স্টার - সন্তোষজনক নয়',
      3: '৩ স্টার - ভালো',
      4: '৪ স্টার - খুবই ভালো',
      5: '৫ স্টার - চমৎকার ও সেরা মানের'
    };
    ratingText.textContent = labels[rating] || `${rating} স্টার`;
  }
}

async function submitCustomerReview(productId) {
  const nameInput = document.getElementById('reviewAuthorName');
  const textInput = document.getElementById('reviewCommentText');
  if (!nameInput || !textInput) return;

  const authorName = nameInput.value.trim() || 'আসবিমার্ট গ্রাহক';
  const comment = textInput.value.trim();

  if (!comment || comment.length < 3) {
    showToast('দয়া করে অন্তত ৩ অক্ষরের একটি রিভিউ মন্তব্য লিখুন!');
    return;
  }

  const token = localStorage.getItem('asbi_auth_token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  try {
    const res = await fetch(`/api/products/${encodeURIComponent(productId)}/reviews`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        name: authorName,
        rating: currentReviewRating,
        comment,
        productName: currentDetailProduct ? currentDetailProduct.banglaName : ''
      })
    });
    const data = await res.json();

    if (!res.ok || !data.success) {
      showToast(data.message || 'রিভিউ সংরক্ষণে সমস্যা হয়েছে।');
      return;
    }

    const savedReview = { ...data.review, _fromServer: true };
    if (!currentDetailProduct.reviews) currentDetailProduct.reviews = [];
    currentDetailProduct.reviews.unshift(savedReview);
    currentDetailProduct.reviewsCount = (currentDetailProduct.reviewsCount || 0) + 1;

    textInput.value = '';
    renderReviewsList();
    showToast('আপনার রিভিউ স্থায়ীভাবে ডেটাবেসে সংরক্ষিত হয়েছে! ধন্যবাদ।');
  } catch (err) {
    showToast('সার্ভারে সংযোগ করা যাচ্ছে না। দয়া করে আবার চেষ্টা করুন।');
  }
}

function renderReviewsList() {
  const container = document.getElementById('detailReviewsList');
  if (!container || !currentDetailProduct) return;

  const reviews = currentDetailProduct.reviews || [];
  if (reviews.length === 0) {
    container.innerHTML = `
      <div class="text-center py-6 text-slate-400 text-xs">
        এখনো কোনো রিভিউ যোগ করা হয়নি। আপনিই প্রথম রিভিউ দিন!
      </div>
    `;
    return;
  }

  container.innerHTML = reviews.map(r => `
    <div class="p-3.5 sm:p-4 bg-white rounded-xl border border-slate-100 shadow-2xs">
      <div class="flex items-center justify-between mb-1.5">
        <div class="flex items-center gap-2">
          <div class="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center font-bangla-title">
            ${r.name ? escapeHtml(r.name.charAt(0)) : 'ক'}
          </div>
          <div>
            <h5 class="text-xs font-bold text-slate-900">${escapeHtml(r.name || 'সম্মানিত ক্রেতা')}</h5>
            <span class="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5">
              <span>✓</span> ভেরিফাইড ক্রেতা
            </span>
          </div>
        </div>
        <div class="text-right">
          <div class="text-amber-400 text-xs">${'★'.repeat(r.rating || 5)}${'☆'.repeat(5 - (r.rating || 5))}</div>
          <span class="text-[10px] text-slate-400">${escapeHtml(r.date || 'সম্প্রতি')}</span>
        </div>
      </div>
      <p class="text-xs text-slate-700 leading-relaxed pl-9">
        ${escapeHtml(r.comment || '')}
      </p>
    </div>
  `).join('');
}

function renderProductDetailView() {
  const content = document.getElementById('productDetailContent');
  if (!content || !currentDetailProduct) return;

  const p = currentDetailProduct;
  const curVar = p.variants[currentDetailVariantIndex];
  const gallery = (p.gallery && p.gallery.length > 0) ? p.gallery : [p.image];

  content.innerHTML = `
    <!-- ব্রেডক্রাম্ব নেভিগেশন -->
    <div class="mb-4 sm:mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500">
      <span class="hover:text-emerald-700 cursor-pointer" onclick="closeProductDetailPage()">হোম</span>
      <span>›</span>
      <span class="text-emerald-700 font-bold">${p.categoryBangla || 'অর্গানিক পণ্য'}</span>
      <span>›</span>
      <span class="text-slate-800 font-bold truncate max-w-[200px] sm:max-w-none">${p.banglaName}</span>
    </div>

    <!-- মূল ৩-কলাম প্রডাক্ট সেকশন (গ্যালারি থাম্বনেইল উল্লম্বভাবে, বড় সেন্ট্রাল প্রিভিউ, ডান পাশের বিবরণ ও শুধুই ২ বাটন) -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
      
      <!-- ১. বাম সাইডের অপশন/ভ্যারিয়েন্ট থাম্বনেইল (মোবাইলে অনুভূমিক, ডেক্সটপে সুন্দর উল্লম্ব স্ট্যাক) -->
      <div class="lg:col-span-2 order-2 lg:order-1 flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-y-auto max-h-[480px] pb-2 lg:pb-0 scrollbar-thin">
        ${p.video ? `
          <button 
            type="button" 
            onclick="selectDetailVideo('${p.video}')"
            id="detailVideoThumbBtn"
            class="detail-thumbnail-btn relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-emerald-500 bg-slate-900 text-white flex flex-col items-center justify-center gap-1 shadow-sm transition-all flex-shrink-0 cursor-pointer group"
            title="ব্যবহারের ভিডিও দেখুন"
          >
            <div class="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow group-hover:scale-110 transition-transform">
              <svg class="w-3.5 h-3.5 fill-current ml-0.5" viewBox="0 0 20 20"><path d="M4.5 3.5l11 6.5-11 6.5z"/></svg>
            </div>
            <span class="text-[9px] font-black tracking-tight text-emerald-200">ভিডিও দেখুন</span>
          </button>
        ` : ''}
        ${gallery.map((imgUrl, i) => `
          <button 
            type="button" 
            onclick="selectDetailThumbnail('${imgUrl}')"
            data-src="${imgUrl}"
            class="detail-thumbnail-btn w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 ${imgUrl === currentDetailActiveImage ? 'border-emerald-600 ring-2 ring-emerald-300 shadow-sm' : 'border-slate-200 hover:border-slate-400 opacity-70 hover:opacity-100'} transition-all flex-shrink-0 cursor-pointer bg-slate-50"
            title="অপশন ভিউ ${i + 1}"
          >
            <img src="${imgUrl}" alt="${p.banglaName} ভিউ ${i + 1}" class="w-full h-full object-cover"/>
          </button>
        `).join('')}
      </div>

      <!-- ২. মাঝখানের বড় ও আকর্ষণীয় প্রিমিয়াম প্রিভিউ ইমেজ -->
      <div class="lg:col-span-6 order-1 lg:order-2">
        <div class="relative w-full aspect-square bg-slate-50 rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 shadow-md group">
          <img 
            id="detailMainPreviewImg" 
            src="${currentDetailActiveImage}" 
            alt="${p.banglaName}" 
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          ${p.video ? `
              <video 
              id="detailMainPreviewVideo" 
              class="hidden w-full h-full object-cover rounded-2xl sm:rounded-3xl" 
              controls 
              playsinline 
              loop
            >
              ${getMediaFallbackSources(p.video, p.videoFallback)}
            </video>
          ` : ''}
          
          <!-- ডিসকাউন্ট ছাড়ের লাল ব্যাজ -->
          ${p.discountPercent ? `
            <div class="absolute top-3.5 left-3.5 bg-rose-600 text-white text-xs font-black px-3 py-1 rounded-lg shadow-lg flex items-center gap-1 font-brand">
              <span>-${toBanglaNum(p.discountPercent)}% OFF</span>
            </div>
          ` : ''}

          <!-- ১০০% অর্গানিক গ্রিন ব্যাজ -->
          <div class="absolute top-3.5 right-3.5 bg-emerald-700/90 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-md flex items-center gap-1">
            <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
            <span>১০০% অর্গানিক</span>
          </div>
        </div>
      </div>

      <!-- ৩. ডান পাশের প্রোডাক্টের বিবরণ, মূল্য, ভ্যারিয়েন্ট, কোয়ান্টিটি এবং শুধুই দুটি বাটন -->
      <div class="lg:col-span-4 order-3 flex flex-col justify-between space-y-4">
        <div>
          <!-- বড় বাংলা নাম -->
          <h1 class="text-xl sm:text-2xl font-black font-bangla-title text-slate-900 leading-tight">
            ${p.banglaName}
          </h1>

          <!-- ইংরেজি অফিশিয়াল সাবটাইটেল -->
          <p class="text-xs font-semibold text-slate-500 mt-0.5">
            ${p.name}
          </p>

          <!-- রেটিং ও রিভিউ সংখ্যা -->
          <div class="flex items-center gap-2 mt-2">
            <div class="flex text-amber-400 text-sm">
              ${'★'.repeat(Math.round(p.rating || 5))}${'☆'.repeat(5 - Math.round(p.rating || 5))}
            </div>
            <span class="text-xs font-black text-slate-800 font-brand">${toBanglaNum(p.rating || 5.0)}</span>
            <span class="text-xs text-slate-400">•</span>
            <span class="text-xs font-bold text-emerald-700">(${toBanglaNum(p.reviewsCount || 120)} রিভিউ)</span>
          </div>

          <!-- প্রাইস সেকশন -->
          <div class="mt-3.5 p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80">
            <div class="flex items-baseline gap-2">
              <span class="text-sm font-black text-slate-700">৳</span>
              <span id="detailPriceVal" class="text-2xl sm:text-3xl font-black text-[#1E3A8A] font-brand">
                ${toBanglaNum(curVar.price)}
              </span>
              ${curVar.originalPrice ? `
                <span id="detailOrigPriceVal" class="text-sm text-slate-400 line-through font-brand">
                  ৳${toBanglaNum(curVar.originalPrice)}
                </span>
              ` : ''}
              ${p.discountPercent ? `
                <span class="ml-auto text-[11px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md font-brand">
                  Save ${toBanglaNum(p.discountPercent)}%
                </span>
              ` : ''}
            </div>
            <div class="text-[11px] text-slate-500 mt-1">
              ভ্যাট সহ সর্বমোট মূল্য • স্টক: <span id="detailStockVal" class="font-bold text-emerald-700">${toBanglaNum(curVar.stock || 25)}</span> পিস অবশিষ্ট
            </div>
          </div>

          <!-- ভ্যারিয়েন্ট / সাইজ সিলেক্টর -->
          <div class="mt-3.5">
            <label class="block text-xs font-bold text-slate-700 mb-1.5">সাইজ / ওজন সিলেক্ট করুন:</label>
            <div class="flex flex-wrap gap-2">
              ${p.variants.map((v, i) => `
                <button 
                  type="button" 
                  onclick="selectDetailVariant(${i})"
                  class="detail-var-btn px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${i === currentDetailVariantIndex ? 'border-2 border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200 shadow-xs' : 'border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'}"
                >
                  ${v.size}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- কোয়ান্টিটি সিলেক্টর -->
          <div class="mt-3.5">
            <label class="block text-xs font-bold text-slate-700 mb-1.5">পরিমাণ (Quantity):</label>
            <div class="flex items-center gap-3">
              <div class="inline-flex items-center bg-slate-100 rounded-xl border border-slate-200 p-1">
                <button 
                  type="button" 
                  onclick="changeDetailQty(-1)" 
                  class="w-8 h-8 rounded-lg bg-white hover:bg-slate-200 text-slate-800 font-black text-base flex items-center justify-center shadow-xs transition-colors"
                  title="কমান"
                >-</button>
                <span id="detailQtyDisplay" class="font-black text-sm w-12 text-center text-slate-900 font-brand">
                  ${currentDetailQty}
                </span>
                <button 
                  type="button" 
                  onclick="changeDetailQty(1)" 
                  class="w-8 h-8 rounded-lg bg-white hover:bg-slate-200 text-slate-800 font-black text-base flex items-center justify-center shadow-xs transition-colors"
                  title="বাড়ান"
                >+</button>
              </div>
            </div>
          </div>
        </div>

        <!-- শুধুই দুটি অ্যাকশন বাটন: Add to Cart ও Order Now (কোনো অতিরিক্ত ব্যাজ বা জঞ্জাল ছাড়া) -->
        <div class="pt-3 border-t border-slate-100">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button 
              type="button" 
              onclick="addDetailProductToCart()"
              class="w-full py-3.5 px-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs sm:text-sm rounded-xl border-2 border-emerald-300 transition-all flex items-center justify-center gap-2 font-brand active:scale-98 shadow-xs"
            >
              <svg class="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              <span>Add to Cart</span>
            </button>

            <button 
              type="button" 
              onclick="orderNowDetailProduct()"
              class="w-full py-3.5 px-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 text-white font-black text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-98 font-brand"
            >
              <svg class="w-4 h-4 fill-current" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd"/></svg>
              <span>Order Now (অর্ডার করুন)</span>
            </button>
          </div>
        </div>

      </div>
    </div>

    <!-- নিচে বিস্তারিত ডেসক্রিপশন এবং স্বাস্থ্য উপকারিতা -->
    <div class="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-slate-200">
      <div class="bg-gradient-to-br from-amber-50/50 via-white to-emerald-50/40 rounded-2xl p-5 sm:p-8 border border-slate-200">
        <h3 class="text-lg sm:text-xl font-black font-bangla-title text-slate-900 mb-3 flex items-center gap-2">
          <span>📜</span>
          <span>প্রোডাক্ট ডেসক্রিপশন ও বিস্তারিত বিবরণী</span>
        </h3>
        <p class="text-slate-700 text-sm sm:text-base leading-relaxed">
          ${p.description}
        </p>

        ${p.benefits && p.benefits.length > 0 ? `
          <div class="mt-5 pt-5 border-t border-slate-200/60">
            <h4 class="text-sm sm:text-base font-bold text-emerald-900 mb-3 flex items-center gap-2">
              <span>✨</span>
              <span>মূল উপকারিতা ও কার্যকারিতা:</span>
            </h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${p.benefits.map(benefit => `
                <div class="flex items-start gap-2 bg-white/80 p-2.5 rounded-xl border border-emerald-100 shadow-2xs">
                  <span class="text-emerald-600 font-black text-sm">✓</span>
                  <span class="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">${benefit}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>

    <!-- কাস্টমার রিভিউ ও রেটিং সেকশন -->
    <div class="mt-8 sm:mt-10 pt-6 border-t border-slate-200">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h3 class="text-lg sm:text-xl font-black font-bangla-title text-slate-900 flex items-center gap-2">
            <span>⭐</span>
            <span>কাস্টমার রিভিউ ও রেটিং</span>
          </h3>
          <p class="text-xs sm:text-sm text-slate-500 mt-0.5">আমাদের সন্তুষ্ট গ্রাহকদের মতামত ও অভিজ্ঞতা</p>
        </div>
        <div class="flex items-center gap-3 bg-amber-50 border border-amber-200 px-4 py-2 rounded-xl">
          <div class="text-2xl font-black text-amber-700 font-brand">${toBanglaNum(p.rating || 5.0)}</div>
          <div>
            <div class="text-amber-400 text-xs">★★★★★</div>
            <div class="text-[11px] font-bold text-slate-600">${toBanglaNum(p.reviewsCount || 120)} রেটিং এর ভিত্তিতে</div>
          </div>
        </div>
      </div>

      <!-- রিভিউ দেওয়া ও রেটিং সাবমিশনের বক্স -->
      <div class="bg-slate-50 rounded-2xl p-4 sm:p-6 border border-slate-200 mb-8">
        <h4 class="text-sm font-bold text-slate-800 mb-3 flex items-center gap-1.5">
          <span>✍️</span>
          <span>আপনার মূল্যবান রিভিউ ও রেটিং দিন:</span>
        </h4>

        <!-- ৫-স্টার ইন্টারঅ্যাক্টিভ রেটিং পিকার -->
        <div class="mb-4">
          <label class="block text-xs font-semibold text-slate-600 mb-1.5">আপনার রেটিং নির্বাচন করুন:</label>
          <div class="flex items-center gap-1.5">
            ${[1, 2, 3, 4, 5].map(starNum => `
              <button 
                type="button" 
                onclick="setReviewRating(${starNum})" 
                id="review-star-${starNum}"
                class="text-2xl sm:text-3xl transition-transform hover:scale-125 focus:outline-none ${starNum <= currentReviewRating ? 'text-amber-400' : 'text-slate-300'}"
                title="${starNum} স্টার"
              >★</button>
            `).join('')}
            <span id="reviewRatingFeedback" class="ml-3 text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
              ৫ স্টার - চমৎকার ও সেরা মানের
            </span>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">আপনার নাম (ঐচ্ছিক):</label>
            <input 
              type="text" 
              id="reviewAuthorName" 
              placeholder="যেমন: আসবি হাসান" 
              class="w-full text-xs font-medium px-3 py-2 bg-white border border-slate-200 rounded-xl focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        <div class="mb-3">
          <label class="block text-xs font-semibold text-slate-600 mb-1">আপনার মন্তব্য / অভিজ্ঞতা:</label>
          <textarea 
            id="reviewCommentText" 
            rows="3" 
            placeholder="পণ্যটি আপনার কেমন লেগেছে? স্বাদ, গন্ধ ও গুণগত মান সম্পর্কে সংক্ষেপে লিখুন..." 
            class="w-full text-xs font-medium p-3 bg-white border border-slate-200 rounded-xl focus:border-emerald-500 focus:outline-none"
          ></textarea>
        </div>

        <button 
          type="button" 
          onclick="submitCustomerReview('${p.id}')"
          class="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all active:scale-98"
        >
          রিভিউ সাবমিট করুন
        </button>
      </div>

      <!-- রিভিউ সমূহ তালিকা -->
      <div id="detailReviewsList" class="space-y-3">
        <!-- Rendered by renderReviewsList() -->
      </div>
    </div>
  `;

  renderReviewsList();
}

// কার্ট ফাংশনালিটি
function addToCart(productId, variantIndex, quantity = 1) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;
  const variant = product.variants[variantIndex];

  const existing = cart.find(i => i.productId === productId && i.variantIndex === variantIndex);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      productId: product.id,
      variantIndex: variantIndex,
      name: product.name,
      banglaName: product.banglaName,
      size: variant.size,
      price: variant.price,
      image: product.image,
      quantity: quantity
    });
  }

  saveCart();
  showToast(`"${product.banglaName} (${variant.size})" কার্ট-এ যোগ হয়েছে!`);
  openCartDrawer();
}

function updateCartQuantity(index, delta) {
  if (cart[index]) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    saveCart();
  }
}

function removeCartItem(index) {
  if (cart[index]) {
    cart.splice(index, 1);
    saveCart();
    showToast("আইটেমটি সরানো হয়েছে");
  }
}

function renderCartDrawer() {
  const container = document.getElementById('cartDrawerItems');
  const subtotalElem = document.getElementById('cartSubtotal');
  const countElem = document.getElementById('cartDrawerCount');
  if (!container) return;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (countElem) countElem.textContent = `(${toBanglaNum(totalItems)} টি)`;
  if (subtotalElem) subtotalElem.textContent = `৳${toBanglaNum(subtotal)}`;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="py-16 text-center text-slate-400">
        <svg class="w-14 h-14 mx-auto mb-2 text-slate-300 stroke-current" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
        <p class="font-bold text-slate-700 text-sm">আপনার ব্যাগ খালি</p>
      </div>
    `;
    return;
  }

  container.innerHTML = cart.map((item, index) => `
    <div class="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
      <img src="${item.image}" alt="${item.banglaName}" class="w-14 h-14 rounded-lg object-cover bg-slate-50"/>
      <div class="flex-grow min-w-0">
        <h4 class="font-bold text-slate-800 text-xs truncate">${item.banglaName}</h4>
        <span class="text-[11px] text-slate-500 font-medium">${item.size}</span>
        <div class="flex items-center justify-between mt-1.5">
          <span class="font-bold text-blue-900 text-xs">৳${toBanglaNum(item.price * item.quantity)}</span>
          <div class="flex items-center border border-slate-200 rounded overflow-hidden">
            <button onclick="updateCartQuantity(${index}, -1)" class="w-5 h-5 flex items-center justify-center text-xs hover:bg-slate-100">-</button>
            <span class="px-2 text-xs font-bold">${toBanglaNum(item.quantity)}</span>
            <button onclick="updateCartQuantity(${index}, 1)" class="w-5 h-5 flex items-center justify-center text-xs hover:bg-slate-100">+</button>
          </div>
        </div>
      </div>
      <button onclick="removeCartItem(${index})" class="text-slate-300 hover:text-rose-500 p-1">
        <svg class="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    </div>
  `).join('');
}

function openCartDrawer() {
  renderCartDrawer();
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartBackdrop');
  if (drawer && backdrop) {
    backdrop.classList.remove('hidden');
    setTimeout(() => drawer.classList.remove('translate-x-full'), 10);
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartBackdrop');
  if (drawer && backdrop) {
    drawer.classList.add('translate-x-full');
    setTimeout(() => backdrop.classList.add('hidden'), 300);
  }
}

// ==========================================
// ৪. সহজ গেস্ট চেকআউট (Asbi's Minimal Form)
// ==========================================
// ==========================================
// ৪. সহজ চেকআউট ও সম্পূর্ণ পেমেন্ট গেটওয়ে সিস্টেম (bKash, Nagad, Rocket, Bank, COD)
// ==========================================
let selectedPaymentMethod = 'cod';
let currentGatewayMethod = '';
let currentGatewayOrderData = null;
let gatewayOtpTimerInterval = null;
let gatewayOtpRemainingSeconds = 120;

function quickOrderNow(productId) {
  const select = document.getElementById(`var-${productId}`);
  const vIndex = select ? parseInt(select.value) : 0;
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  checkoutProduct = {
    ...product,
    selectedVariant: product.variants[vIndex],
    quantity: 1
  };
  openCheckoutModal();
}

// লগইন করা গ্রাহকের প্রোফাইল তথ্য দিয়ে চেকআউট ফর্ম স্বয়ংক্রিয়ভাবে পূরণ করা
function autofillCheckoutFromProfile() {
  const nameEl = document.getElementById('custName');
  const phoneEl = document.getElementById('custPhone');
  const addrEl = document.getElementById('custAddress');
  const areaEl = document.getElementById('checkoutAreaSelect');
  const badgeEl = document.getElementById('checkoutAutofillBadge');

  const user = getParsedAuthUser();

  if (!user || !user.loggedIn) {
    if (badgeEl) badgeEl.classList.add('hidden');
    return;
  }

  if (nameEl && user.name) nameEl.value = user.name;
  if (phoneEl && user.phone) phoneEl.value = user.phone;

  // পূর্ণ ডেলিভারি ঠিকানা গঠন (Address + Upazila + District + Division)
  const parts = [];
  if (user.address && user.address.trim()) parts.push(user.address.trim());
  const baseLower = (user.address || '').toLowerCase();
  if (user.upazila && !baseLower.includes(user.upazila.toLowerCase())) parts.push(user.upazila);
  if (user.district && !baseLower.includes(user.district.toLowerCase())) parts.push(user.district);
  if (user.division && !baseLower.includes(user.division.toLowerCase())) parts.push(user.division);

  if (addrEl && parts.length > 0) {
    addrEl.value = parts.join(', ');
  }

  // প্রোফাইলের জেলা/বিভাগ অনুযায়ী স্বয়ংক্রিয় ডেলিভারি এলাকা (ঢাকার ভেতরে বনাম ঢাকার বাইরে)
  if (areaEl) {
    const dist = (user.district || '').toLowerCase();
    const div = (user.division || user.location || user.city || '').toLowerCase();
    const isDhakaCity = dist ? dist === 'dhaka' : (div === 'dhaka' || div.includes('dhaka') || div.includes('ঢাকা'));
    areaEl.value = isDhakaCity ? 'dhaka_inside' : 'dhaka_outside';
  }

  if (badgeEl) badgeEl.classList.remove('hidden');
}

function resetCheckoutCouponState() {
  appliedCoupon = null;
  const input = document.getElementById('checkoutCouponInput');
  const feedback = document.getElementById('couponFeedback');
  const discountRow = document.getElementById('checkoutDiscountRow');
  const discountAmt = document.getElementById('checkoutDiscountAmount');
  if (input) input.value = '';
  if (feedback) {
    feedback.textContent = '';
    feedback.className = 'hidden text-[11px] mt-1 font-semibold';
  }
  if (discountRow) discountRow.classList.add('hidden');
  if (discountAmt) discountAmt.textContent = '-৳0';
}

function openCheckoutModal() {
  closeCartDrawer();
  const modal = document.getElementById('checkoutModal');
  if (!modal) return;
  resetCheckoutCouponState();
  initCheckoutLocationDropdowns();
  autofillCheckoutFromProfile();
  renderCheckoutSummary();
  onPaymentMethodChange('cod'); // ডিফল্ট ক্যাশ অন ডেলিভারি
  modal.classList.remove('hidden');
  document.documentElement.classList.add('asbi-modal-open');
  document.body.classList.add('asbi-modal-open');
}

function formatBdLocationLabel(rawKey) {
  if (!rawKey) return '';
  const m = String(rawKey).match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  const isBn = getSiteLang() === 'bn';
  if (m) {
    return isBn ? m[2].trim() : m[1].trim();
  }
  return String(rawKey).trim();
}

function applyLocationSelectFont(el) {
  if (!el) return;
  if (getSiteLang() === 'bn') {
    el.classList.add('font-bangla-classic');
  } else {
    el.classList.remove('font-bangla-classic');
  }
}

function initCheckoutLocationDropdowns(forceRefresh = false) {
  const distSel = document.getElementById('custDistrict');
  const thanaSel = document.getElementById('custThana');
  const unionSel = document.getElementById('custUnion');
  if (!distSel || typeof window.BD_LOCATIONS === 'undefined') return;
  if (!forceRefresh && distSel.options.length > 1 && distSel.dataset.lang === getSiteLang()) return;

  const isBn = getSiteLang() === 'bn';
  const prevDist = distSel.value;
  distSel.dataset.lang = getSiteLang();
  distSel.innerHTML = `<option value="">${isBn ? '-- জেলা নির্বাচন করুন --' : '-- Select District --'}</option>`;
  applyLocationSelectFont(distSel);

  const districts = Object.keys(window.BD_LOCATIONS);
  districts.forEach(d => {
    const opt = document.createElement('option');
    opt.value = d;
    opt.textContent = formatBdLocationLabel(d);
    distSel.appendChild(opt);
  });

  if (prevDist && window.BD_LOCATIONS[prevDist]) {
    distSel.value = prevDist;
    onCustDistrictChange(true);
  } else {
    if (thanaSel) {
      thanaSel.innerHTML = `<option value="">${isBn ? '-- থানা / উপজেলা নির্বাচন করুন --' : '-- Select Thana / Upazila --'}</option>`;
      thanaSel.disabled = true;
      applyLocationSelectFont(thanaSel);
    }
    if (unionSel) {
      unionSel.innerHTML = `<option value="">${isBn ? '-- ইউনিয়ন / এলাকা নির্বাচন করুন --' : '-- Select Union / Area --'}</option>`;
      unionSel.disabled = true;
      applyLocationSelectFont(unionSel);
    }
  }
}

function onCustDistrictChange(preservePrev = false) {
  const distSel = document.getElementById('custDistrict');
  const thanaSel = document.getElementById('custThana');
  const unionSel = document.getElementById('custUnion');
  if (!distSel || !thanaSel || typeof window.BD_LOCATIONS === 'undefined') return;

  const isBn = getSiteLang() === 'bn';
  const dist = distSel.value;
  const prevThana = preservePrev ? thanaSel.value : '';
  thanaSel.innerHTML = `<option value="">${isBn ? '-- থানা / উপজেলা নির্বাচন করুন --' : '-- Select Thana / Upazila --'}</option>`;
  applyLocationSelectFont(thanaSel);

  if (unionSel && !preservePrev) {
    unionSel.innerHTML = `<option value="">${isBn ? '-- ইউনিয়ন / এলাকা নির্বাচন করুন --' : '-- Select Union / Area --'}</option>`;
    unionSel.disabled = true;
    applyLocationSelectFont(unionSel);
  }

  if (!dist || !window.BD_LOCATIONS[dist]) {
    thanaSel.disabled = true;
    const areaEl = document.getElementById('checkoutAreaSelect');
    if (areaEl) {
      areaEl.value = 'dhaka_inside';
      if (typeof renderCheckoutSummary === 'function') renderCheckoutSummary();
    }
    return;
  }

  const areaEl = document.getElementById('checkoutAreaSelect');
  if (areaEl) {
    areaEl.value = dist.startsWith('Dhaka (') ? 'dhaka_inside' : 'dhaka_outside';
    if (typeof renderCheckoutSummary === 'function') renderCheckoutSummary();
  }

  const thanas = Object.keys(window.BD_LOCATIONS[dist]);
  thanas.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t;
    opt.textContent = formatBdLocationLabel(t);
    thanaSel.appendChild(opt);
  });
  thanaSel.disabled = false;
  if (prevThana && window.BD_LOCATIONS[dist][prevThana]) {
    thanaSel.value = prevThana;
    onCustThanaChange(true);
  }
}

function onCustThanaChange(preservePrev = false) {
  const distSel = document.getElementById('custDistrict');
  const thanaSel = document.getElementById('custThana');
  const unionSel = document.getElementById('custUnion');
  if (!distSel || !thanaSel || !unionSel || typeof window.BD_LOCATIONS === 'undefined') return;

  const isBn = getSiteLang() === 'bn';
  const dist = distSel.value;
  const thana = thanaSel.value;
  const prevUnion = preservePrev ? unionSel.value : '';
  unionSel.innerHTML = `<option value="">${isBn ? '-- ইউনিয়ন / এলাকা নির্বাচন করুন --' : '-- Select Union / Area --'}</option>`;
  applyLocationSelectFont(unionSel);

  const unions = (window.BD_LOCATIONS[dist] && window.BD_LOCATIONS[dist][thana]) || [];
  if (unions.length === 0) {
    unionSel.disabled = true;
    return;
  }

  unions.forEach(u => {
    const opt = document.createElement('option');
    opt.value = u;
    opt.textContent = formatBdLocationLabel(u);
    unionSel.appendChild(opt);
  });
  unionSel.disabled = false;
  if (prevUnion && unions.includes(prevUnion)) {
    unionSel.value = prevUnion;
  }
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkoutModal');
  if (modal) modal.classList.add('hidden');
  document.documentElement.classList.remove('asbi-modal-open');
  document.body.classList.remove('asbi-modal-open');
  checkoutProduct = null;
  resetCheckoutCouponState();
}

function onPaymentMethodChange(method) {
  selectedPaymentMethod = method;
  
  // কার্ড স্টাইলিং আপডেট
  document.querySelectorAll('.payment-method-card').forEach(card => {
    const radio = card.querySelector('input[type="radio"]');
    if (radio && radio.value === method) {
      radio.checked = true;
      card.className = 'payment-method-card flex flex-col items-center justify-center p-2.5 rounded-xl border-2 border-emerald-600 bg-emerald-50/70 shadow-sm cursor-pointer transition-all text-center';
      if (card.classList.contains('col-span-2')) {
        card.className = 'payment-method-card col-span-2 sm:col-span-2 flex items-center justify-center gap-2 p-2.5 rounded-xl border-2 border-emerald-600 bg-emerald-50/70 shadow-sm cursor-pointer transition-all text-center';
      }
    } else {
      if (radio) radio.checked = false;
      card.className = 'payment-method-card flex flex-col items-center justify-center p-2.5 rounded-xl border-2 border-slate-200 hover:border-slate-300 bg-white cursor-pointer transition-all text-center';
      if (card.classList.contains('col-span-2')) {
        card.className = 'payment-method-card col-span-2 sm:col-span-2 flex items-center justify-center gap-2 p-2.5 rounded-xl border-2 border-slate-200 hover:border-slate-300 bg-white cursor-pointer transition-all text-center';
      }
    }
  });

  // বিস্তারিত সেকশন টগল
  const details = ['cod', 'bkash', 'nagad', 'rocket', 'bank'];
  details.forEach(d => {
    const el = document.getElementById(`detail-${d}`);
    if (el) el.classList.toggle('hidden', d !== method);
  });

  // সাবমিট বাটনের টেক্সট ও রং (Default English)
  const submitBtn = document.getElementById('checkoutSubmitBtn');
  if (submitBtn) {
    if (method === 'cod') {
      submitBtn.className = 'w-full py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 text-white font-black text-sm rounded-xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer';
      submitBtn.innerHTML = '<span>Confirm Order (Cash on Delivery)</span>';
    } else if (method === 'bkash') {
      submitBtn.className = 'w-full py-3.5 bg-gradient-to-r from-[#D12053] to-[#B01741] hover:opacity-95 text-white font-black text-sm rounded-xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer';
      submitBtn.innerHTML = '<span>Proceed to bKash Payment →</span>';
    } else if (method === 'nagad') {
      submitBtn.className = 'w-full py-3.5 bg-gradient-to-r from-[#F7941D] to-[#D97A0C] hover:opacity-95 text-white font-black text-sm rounded-xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer';
      submitBtn.innerHTML = '<span>Proceed to Nagad Payment →</span>';
    } else if (method === 'rocket') {
      submitBtn.className = 'w-full py-3.5 bg-gradient-to-r from-[#8C3494] to-[#702476] hover:opacity-95 text-white font-black text-sm rounded-xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer';
      submitBtn.innerHTML = '<span>Proceed to Rocket Payment →</span>';
    } else if (method === 'bank') {
      submitBtn.className = 'w-full py-3.5 bg-gradient-to-r from-[#1E3A8A] to-blue-900 hover:bg-blue-800 text-white font-black text-sm rounded-xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer';
      submitBtn.innerHTML = '<span>Confirm Bank Transfer Order</span>';
    }
  }
}

function renderCheckoutSummary() {
  const itemsContainer = document.getElementById('checkoutItemsList');
  const subtotalElem = document.getElementById('checkoutSubtotal');
  const deliveryElem = document.getElementById('checkoutDeliveryCharge');
  const totalElem = document.getElementById('checkoutTotalPayable');
  if (!itemsContainer) return;

  let items = [];
  let subtotal = 0;

  if (checkoutProduct) {
    const qty = checkoutProduct.quantity || 1;
    items = [{
      name: checkoutProduct.banglaName,
      size: checkoutProduct.selectedVariant.size,
      price: checkoutProduct.selectedVariant.price * qty,
      quantity: qty,
      image: checkoutProduct.image
    }];
    subtotal = checkoutProduct.selectedVariant.price * qty;
  } else {
    items = cart.map(i => ({
      name: i.banglaName,
      size: i.size,
      price: i.price * i.quantity,
      quantity: i.quantity,
      image: i.image
    }));
    subtotal = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
  }

  const areaSelect = document.getElementById('checkoutAreaSelect');
  const deliveryCharge = areaSelect && areaSelect.value === 'dhaka_outside' ? 120 : 60;
  const couponDiscount = (typeof appliedCoupon !== 'undefined' && appliedCoupon && appliedCoupon.discount) ? Number(appliedCoupon.discount) : 0;
  const total = Math.max(0, subtotal + deliveryCharge - couponDiscount);

  itemsContainer.innerHTML = items.map(i => `
    <div class="flex items-center justify-between py-1.5 border-b border-slate-100 text-xs">
      <span class="truncate max-w-[200px] text-slate-800 font-medium">${i.name} (${i.size})</span>
      <span class="font-bold text-slate-900 font-brand">৳${toBanglaNum(i.price)}</span>
    </div>
  `).join('');

  if (subtotalElem) subtotalElem.textContent = `৳${toBanglaNum(subtotal)}`;
  if (deliveryElem) deliveryElem.textContent = `৳${toBanglaNum(deliveryCharge)}`;
  if (totalElem) totalElem.textContent = `৳${toBanglaNum(total)}`;
}

async function handleCheckoutSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const distVal = document.getElementById('custDistrict')?.value.trim() || '';
  const thanaVal = document.getElementById('custThana')?.value.trim() || '';
  const unionVal = document.getElementById('custUnion')?.value.trim() || '';
  const rawAddress = document.getElementById('custAddress').value.trim();
  const address = [rawAddress, unionVal, thanaVal, distVal].filter(Boolean).join(', ');
  const areaEl = document.getElementById('checkoutAreaSelect');
  const area = areaEl ? areaEl.value : (distVal.startsWith('Dhaka (') ? 'dhaka_inside' : 'dhaka_outside');

  if (!name || !phone || !address || (document.getElementById('custDistrict') && (!distVal || !thanaVal))) {
    alert("অনুগ্রহ করে আপনার নাম, মোবাইল নম্বর এবং জেলা ও থানা নির্বাচন করুন।");
    return;
  }

  if (phone.replace(/[\s-]/g, '').length < 11) {
    alert("অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর প্রদান করুন (যেমন: 01XXXXXXXXX)।");
    return;
  }

  const deliveryCharge = area === 'dhaka_outside' ? 120 : 60;
  const couponDiscount = (typeof appliedCoupon !== 'undefined' && appliedCoupon && appliedCoupon.discount) ? Number(appliedCoupon.discount) : 0;
  let items = [];
  let totalAmount = 0;

  if (checkoutProduct) {
    const qty = checkoutProduct.quantity || 1;
    items = [{
      id: checkoutProduct.id,
      name: checkoutProduct.banglaName,
      size: checkoutProduct.selectedVariant.size,
      price: checkoutProduct.selectedVariant.price * qty,
      quantity: qty,
      image: checkoutProduct.image
    }];
    totalAmount = Math.max(0, (checkoutProduct.selectedVariant.price * qty) + deliveryCharge - couponDiscount);
  } else {
    items = cart.map(i => ({
      id: i.productId || i.id,
      name: i.banglaName,
      size: i.size,
      price: i.price * i.quantity,
      quantity: i.quantity,
      image: i.image
    }));
    totalAmount = Math.max(0, cart.reduce((sum, i) => sum + (i.price * i.quantity), 0) + deliveryCharge - couponDiscount);
  }

  if (items.length === 0) {
    alert("অর্ডার করার জন্য অন্তত একটি পণ্য কার্টে যোগ করুন।");
    return;
  }

  let authUser = null;
  try { authUser = JSON.parse(localStorage.getItem('asbi_auth_user')); } catch (err) {}
  const email = (authUser && authUser.email) ? authUser.email : '';
  const token = localStorage.getItem('asbi_auth_token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const submitBtn = document.getElementById('checkoutSubmitBtn');
  const origBtnHtml = submitBtn ? submitBtn.innerHTML : '';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'অর্ডার প্রসেস হচ্ছে...';
  }

  try {
    // ১. বিকাশ, নগদ বা রকেট — রিয়েল ব্যাকএন্ড পেমেন্ট ইনিশিয়েট (অফিসিয়াল bKash / SSLCommerz রিডাইরেক্ট অথবা রিয়েল TrxID ভেরিফিকেশন)
    if (selectedPaymentMethod === 'bkash' || selectedPaymentMethod === 'nagad' || selectedPaymentMethod === 'rocket') {
      const res = await fetch('/api/payments/initiate', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          name, phone, email, address, area, items, totalAmount,
          couponCode: (typeof appliedCoupon !== 'undefined' && appliedCoupon) ? appliedCoupon.code : '',
          method: selectedPaymentMethod
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success || !data.order) {
        alert(data.message || 'পেমেন্ট শুরু করতে সমস্যা হয়েছে।');
        return;
      }

      // অফিসিয়াল bKash বা SSLCommerz গেটওয়ে চালু থাকলে সরাসরি আসল গেটওয়েতে রিডাইরেক্ট (রিয়েল SMS OTP + PIN)
      if (data.mode === 'redirect' && data.gatewayUrl) {
        if (!checkoutProduct) { cart = []; saveCart(); }
        checkoutProduct = null;
        window.location.href = data.gatewayUrl;
        return;
      }

      // মার্চেন্ট Send Money + আসল TrxID ভেরিফিকেশন মোড
      currentGatewayOrderData = {
        orderId: data.order.orderId,
        name, phone, email, address, area, items, totalAmount,
        method: selectedPaymentMethod,
        merchantNumber: data.merchantNumber || '01821-296056'
      };
      closeCheckoutModal();
      openPaymentGateway(selectedPaymentMethod, totalAmount, phone, data.order.orderId, data.merchantNumber);
      return;
    }

    // ২. ব্যাংক ট্রান্সফার বা ক্যাশ অন ডেলিভারি — সরাসরি ব্যাকএন্ডে রিয়েল অর্ডার সংরক্ষণ ও ইমেইল কনফার্মেশন
    const isBank = selectedPaymentMethod === 'bank';
    const senderInfo = isBank && document.getElementById('bankSenderInfo') ? document.getElementById('bankSenderInfo').value.trim() : '';
    const bankTrxId = isBank && document.getElementById('bankTrxId') ? document.getElementById('bankTrxId').value.trim() : '';

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        name, phone, email, address, area, items, totalAmount,
        couponCode: (typeof appliedCoupon !== 'undefined' && appliedCoupon) ? appliedCoupon.code : '',
        paymentMethod: isBank ? 'Bank Transfer' : 'Cash on Delivery',
        paymentStatus: isBank ? 'Under Verification' : 'Cash on Delivery',
        transactionId: bankTrxId,
        senderNumber: senderInfo
      })
    });
    const data = await res.json();
    if (!res.ok || !data.success || !data.order) {
      alert(data.message || 'অর্ডার সংরক্ষণ করতে সমস্যা হয়েছে।');
      return;
    }

    const savedOrder = data.order;
    saveOrderLocallyOnly(savedOrder);
    finalizeOrderSuccess(
      savedOrder.orderId,
      savedOrder.customer.name,
      savedOrder.customer.phone,
      savedOrder.customer.address,
      savedOrder.totalAmount,
      savedOrder.paymentMethod,
      savedOrder.transactionId || null
    );
  } catch (err) {
    alert('সার্ভারের সাথে সংযোগ ব্যর্থ হয়েছে। অনুগ্রহ করে সার্ভার চালু আছে কি না যাচাই করুন।');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = origBtnHtml;
    }
  }
}

function saveOrderLocallyOnly(order) {
  let orders = [];
  try { orders = JSON.parse(localStorage.getItem('asbi_orders')) || []; } catch (e) { orders = []; }
  orders.unshift(order);
  localStorage.setItem('asbi_orders', JSON.stringify(orders));

  // Instant Real-Time Cross-Tab Notification to Admin Panel (0ms Delay via BroadcastChannel & LocalStorage)
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const orderChan = new BroadcastChannel('asbimart_order_channel');
      orderChan.postMessage({ type: 'NEW_ORDER', order });
      setTimeout(() => { try { orderChan.close(); } catch (e) {} }, 1000);

      const syncChan = new BroadcastChannel('asbimart_sync');
      syncChan.postMessage({ type: 'NEW_ORDER', order });
      setTimeout(() => { try { syncChan.close(); } catch (e) {} }, 1000);
    }
  } catch (e) {}

  try {
    localStorage.setItem('asbi_latest_order', JSON.stringify({
      order,
      timestamp: Date.now()
    }));
  } catch (e) {}

  if (!checkoutProduct) {
    cart = [];
    saveCart();
  }
  checkoutProduct = null;
}

// সফল অর্ডার পপআপ প্রদর্শন
function finalizeOrderSuccess(orderId, name, phone, address, totalAmount, paymentMethod, trxId) {
  closeCheckoutModal();
  document.getElementById('successOrderId').textContent = '#' + orderId;
  document.getElementById('successCustName').textContent = name;
  document.getElementById('successCustPhone').textContent = phone;
  document.getElementById('successCustAddress').textContent = address;
  document.getElementById('successTotalAmount').textContent = `৳${toBanglaNum(totalAmount)}`;
  document.getElementById('successPaymentMethod').textContent = paymentMethod;

  const trxRow = document.getElementById('successTrxRow');
  const trxElem = document.getElementById('successTrxId');
  if (trxRow && trxElem) {
    if (trxId) {
      trxElem.textContent = trxId;
      trxRow.classList.remove('hidden');
    } else {
      trxRow.classList.add('hidden');
    }
  }

  document.getElementById('orderSuccessModal').classList.remove('hidden');
}

function closeOrderSuccessModal() {
  document.getElementById('orderSuccessModal').classList.add('hidden');
}

// ==========================================
// ৪.১ অটোমেটেড পেমেন্ট গেটওয়ে সিস্টেম (bKash, Nagad, Rocket — Account No -> OTP -> PIN -> Auto Deduction)
// ==========================================
let gatewayCountdownInterval = null;
let gatewayRemainingSec = 60;

function openPaymentGateway(method, amount, defaultPhone, orderId, merchantNumber) {
  currentGatewayMethod = method;
  const modal = document.getElementById('paymentGatewayModal');
  const header = document.getElementById('gatewayHeader');
  const title = document.getElementById('gatewayTitle');
  const logoIcon = document.getElementById('gatewayLogoIcon');
  const amountElem = document.getElementById('gatewayPayableAmount');
  const btnAmountElem = document.getElementById('gatewayBtnAmount');
  const orderElem = document.getElementById('gatewayOrderIdDisplay');
  const phoneLabel = document.getElementById('gatewayPhoneLabel');
  const pinLabel = document.getElementById('gatewayPinLabel');
  const accountInput = document.getElementById('gatewayAccountInput');
  const toOtpBtn = document.getElementById('gatewayToOtpBtn');
  const toPinBtn = document.getElementById('gatewayToPinBtn');
  const executeBtn = document.getElementById('gatewayExecuteBtn');
  if (!modal) return;

  const bAmount = toBanglaNum(amount);
  if (amountElem) amountElem.textContent = `৳${bAmount}`;
  if (btnAmountElem) btnAmountElem.textContent = bAmount;
  if (orderElem) orderElem.textContent = '#' + (orderId || '');
  if (accountInput) accountInput.value = defaultPhone || '';

  const theme = {
    bkash: { bg: 'bg-[#D12053]', title: 'bKash Automated Gateway', name: 'bKash', icon: '🔴' },
    nagad: { bg: 'bg-[#F7941D]', title: 'Nagad Automated Gateway', name: 'Nagad', icon: '🟠' },
    rocket: { bg: 'bg-[#8C3494]', title: 'Rocket Automated Gateway', name: 'Rocket', icon: '🟣' }
  }[method] || { bg: 'bg-[#1E3A8A]', title: 'Online Payment Gateway', name: 'MFS', icon: '💳' };

  if (header) header.className = `p-4 text-white flex items-center justify-between transition-colors ${theme.bg}`;
  if (title) title.textContent = theme.title;
  if (logoIcon) logoIcon.textContent = theme.icon;
  if (phoneLabel) phoneLabel.textContent = `Your ${theme.name} Account Number`;
  if (pinLabel) pinLabel.textContent = `Enter your ${theme.name} PIN`;

  [toOtpBtn, toPinBtn, executeBtn].forEach(btn => {
    if (btn) btn.className = `py-3 rounded-xl font-black text-white text-xs shadow-md transition-all active:scale-98 flex items-center justify-center gap-1.5 ${theme.bg} hover:opacity-95 cursor-pointer`;
  });

  // Reset steps
  backGatewayToPhone();
  modal.classList.remove('hidden');
}

function closePaymentGateway() {
  const modal = document.getElementById('paymentGatewayModal');
  if (modal) modal.classList.add('hidden');
  if (gatewayCountdownInterval) clearInterval(gatewayCountdownInterval);
}

function showGatewayError(msg) {
  const box = document.getElementById('gatewayErrorNotice');
  const txt = document.getElementById('gatewayErrorMsg');
  if (box && txt) {
    txt.textContent = msg;
    box.classList.remove('hidden');
  } else {
    alert(msg);
  }
}

function hideGatewayError() {
  const box = document.getElementById('gatewayErrorNotice');
  if (box) box.classList.add('hidden');
}

async function proceedGatewayToOtp() {
  hideGatewayError();
  const accountInput = document.getElementById('gatewayAccountInput');
  const termsCheck = document.getElementById('gatewayTermsCheck');
  const toOtpBtn = document.getElementById('gatewayToOtpBtn');

  let val = accountInput ? accountInput.value.replace(/[\s-+()]/g, '').trim() : '';
  if (val.startsWith('88')) val = val.slice(2);
  if (val.length === 10 && val.startsWith('1')) val = '0' + val;

  if (val.length !== 11 || !/^01[3-9]\d{8}$/.test(val)) {
    showGatewayError('Please enter a valid 11-digit mobile number (e.g. 017XXXXXXXX)');
    if (accountInput) accountInput.focus();
    return;
  }
  if (termsCheck && !termsCheck.checked) {
    showGatewayError('Please agree to the Terms & Conditions to proceed.');
    return;
  }

  const origBtnText = toOtpBtn ? toOtpBtn.innerHTML : 'Proceed to OTP →';
  if (toOtpBtn) {
    toOtpBtn.disabled = true;
    toOtpBtn.innerHTML = '<span>Sending OTP...</span>';
  }

  try {
    const orderId = currentGatewayOrderData ? currentGatewayOrderData.orderId : '';
    const res = await fetch('/api/payments/gateway-otp/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId,
        method: currentGatewayMethod || 'bKash',
        phoneNumber: val
      })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      showGatewayError(data.message || 'Failed to send OTP code. Please try again.');
      return;
    }

    const targetDisplay = document.getElementById('gatewayTargetNumberDisplay');
    if (targetDisplay) targetDisplay.textContent = val;

    document.getElementById('gatewayStepPhone').classList.add('hidden');
    document.getElementById('gatewayStepOtp').classList.remove('hidden');
    document.getElementById('gatewayStepPin').classList.add('hidden');
    document.getElementById('gatewayStepProcessing').classList.add('hidden');

    const otpInput = document.getElementById('gatewayOtpInput');
    if (otpInput) {
      otpInput.value = '';
      otpInput.focus();
    }

    startGatewayOtpCountdown();

    if (data.devCode) {
      console.log(`[TESTING OTP CODE]: ${data.devCode}`);
      showGatewayError(`Verification Code sent to ${val}. (Test OTP: ${data.devCode})`);
    }
  } catch (err) {
    showGatewayError('Server connection failed. Please try again.');
  } finally {
    if (toOtpBtn) {
      toOtpBtn.disabled = false;
      toOtpBtn.innerHTML = origBtnText;
    }
  }
}

function startGatewayOtpCountdown() {
  if (gatewayCountdownInterval) clearInterval(gatewayCountdownInterval);
  gatewayRemainingSec = 60;
  const countElem = document.getElementById('gatewayCountdown');
  const resendBtn = document.getElementById('gatewayResendBtn');
  if (resendBtn) {
    resendBtn.disabled = true;
    resendBtn.classList.add('opacity-50', 'cursor-not-allowed');
  }

  gatewayCountdownInterval = setInterval(() => {
    gatewayRemainingSec--;
    if (countElem) countElem.textContent = `${gatewayRemainingSec}s`;
    if (gatewayRemainingSec <= 0) {
      clearInterval(gatewayCountdownInterval);
      if (resendBtn) {
        resendBtn.disabled = false;
        resendBtn.classList.remove('opacity-50', 'cursor-not-allowed');
      }
      if (countElem) countElem.textContent = 'Expired';
    }
  }, 1000);
}

async function resendGatewayOtp() {
  const accountInput = document.getElementById('gatewayAccountInput');
  let val = accountInput ? accountInput.value.replace(/[\s-+()]/g, '').trim() : '';
  if (val.startsWith('88')) val = val.slice(2);
  if (val.length === 10 && val.startsWith('1')) val = '0' + val;

  const orderId = currentGatewayOrderData ? currentGatewayOrderData.orderId : '';
  try {
    const res = await fetch('/api/payments/gateway-otp/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, method: currentGatewayMethod || 'bKash', phoneNumber: val })
    });
    const data = await res.json();
    if (data.success) {
      startGatewayOtpCountdown();
      if (data.devCode) {
        showGatewayError(`New OTP Code sent to ${val}. (Test OTP: ${data.devCode})`);
      } else {
        showGatewayError(`New 6-digit OTP code sent to ${val}.`);
      }
    }
  } catch (e) {
    startGatewayOtpCountdown();
  }
}

function backGatewayToPhone() {
  hideGatewayError();
  document.getElementById('gatewayStepPhone').classList.remove('hidden');
  document.getElementById('gatewayStepOtp').classList.add('hidden');
  document.getElementById('gatewayStepPin').classList.add('hidden');
  document.getElementById('gatewayStepProcessing').classList.add('hidden');
  if (gatewayCountdownInterval) clearInterval(gatewayCountdownInterval);
}

async function proceedGatewayToPin() {
  hideGatewayError();
  const accountInput = document.getElementById('gatewayAccountInput');
  const otpInput = document.getElementById('gatewayOtpInput');
  const toPinBtn = document.getElementById('gatewayToPinBtn');

  let phoneNumber = accountInput ? accountInput.value.replace(/[\s-+()]/g, '').trim() : '';
  if (phoneNumber.startsWith('88')) phoneNumber = phoneNumber.slice(2);
  if (phoneNumber.length === 10 && phoneNumber.startsWith('1')) phoneNumber = '0' + phoneNumber;

  const otpVal = otpInput ? otpInput.value.trim() : '';
  if (otpVal.length < 4) {
    showGatewayError('Please enter the 6-digit verification code sent to your mobile.');
    if (otpInput) otpInput.focus();
    return;
  }

  const origBtnText = toPinBtn ? toPinBtn.innerHTML : 'Verify OTP →';
  if (toPinBtn) {
    toPinBtn.disabled = true;
    toPinBtn.innerHTML = '<span>Verifying...</span>';
  }

  try {
    const orderId = currentGatewayOrderData ? currentGatewayOrderData.orderId : '';
    const res = await fetch('/api/payments/gateway-otp/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId,
        phoneNumber,
        otpCode: otpVal
      })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      showGatewayError(data.message || 'Incorrect OTP code. Please enter the valid code.');
      if (otpInput) {
        otpInput.value = '';
        otpInput.focus();
      }
      return;
    }

    document.getElementById('gatewayStepPhone').classList.add('hidden');
    document.getElementById('gatewayStepOtp').classList.add('hidden');
    document.getElementById('gatewayStepPin').classList.remove('hidden');
    document.getElementById('gatewayStepProcessing').classList.add('hidden');
  } catch (err) {
    showGatewayError('Server verification error. Please try again.');
  } finally {
    if (toPinBtn) {
      toPinBtn.disabled = false;
      toPinBtn.innerHTML = origBtnText;
    }
  }
}

function backGatewayToOtp() {
  hideGatewayError();
  document.getElementById('gatewayStepPhone').classList.add('hidden');
  document.getElementById('gatewayStepOtp').classList.remove('hidden');
  document.getElementById('gatewayStepPin').classList.add('hidden');
  document.getElementById('gatewayStepProcessing').classList.add('hidden');
}

async function executeAutomatedGatewayPayment() {
  hideGatewayError();
  if (!currentGatewayOrderData) return;
  const accountInput = document.getElementById('gatewayAccountInput');
  const otpInput = document.getElementById('gatewayOtpInput');

  let accountNumber = accountInput ? accountInput.value.replace(/[\s-+()]/g, '').trim() : '';
  if (accountNumber.startsWith('88')) accountNumber = accountNumber.slice(2);
  if (accountNumber.length === 10 && accountNumber.startsWith('1')) accountNumber = '0' + accountNumber;

  const otp = otpInput ? otpInput.value.trim() : '';

  document.getElementById('gatewayStepPin').classList.add('hidden');
  document.getElementById('gatewayStepProcessing').classList.remove('hidden');

  try {
    const res = await fetch('/api/payments/gateway-pay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: currentGatewayOrderData.orderId,
        method: currentGatewayMethod,
        accountNumber,
        otp
      })
    });
    const data = await res.json();
    if (!res.ok || !data.success || !data.order) {
      document.getElementById('gatewayStepProcessing').classList.add('hidden');
      document.getElementById('gatewayStepPin').classList.remove('hidden');
      showGatewayError(data.message || 'Payment processing failed. Please try again.');
      return;
    }

    closePaymentGateway();
    saveOrderLocallyOnly(data.order);
    finalizeOrderSuccess(
      data.order.orderId,
      data.order.customer.name,
      data.order.customer.phone,
      data.order.customer.address,
      data.order.totalAmount,
      data.order.paymentMethod,
      data.order.transactionId
    );
    currentGatewayOrderData = null;
  } catch (err) {
    document.getElementById('gatewayStepProcessing').classList.add('hidden');
    document.getElementById('gatewayStepPin').classList.remove('hidden');
    showGatewayError('Server connection error. Please try again.');
  }
}

// অফিসিয়াল bKash / SSLCommerz পেমেন্ট রিডাইরেক্ট থেকে ফিরে এলে অর্ডার কনফার্মেশন দেখানো
async function checkPaymentCallbackReturn() {
  const params = new URLSearchParams(window.location.search);
  const status = params.get('payment_status');
  const orderId = params.get('orderId');
  const trxId = params.get('trxId');
  if (!status) return;

  if (status === 'success' && orderId) {
    try {
      const res = await fetch(`/api/track/${encodeURIComponent(orderId)}`);
      const data = await res.json();
      if (data.success && data.order) {
        const o = data.order;
        finalizeOrderSuccess(o.orderId, o.customer.name, o.customer.phone, o.customer.address, o.totalAmount, o.paymentMethod, trxId || o.transactionId);
      }
    } catch (e) {}
  } else if (status === 'failed' || status === 'cancelled') {
    showToast('পেমেন্ট সম্পন্ন হয়নি। আপনি আবার চেষ্টা করতে পারেন।');
  }

  if (window.history && window.history.replaceState) {
    window.history.replaceState({}, '', window.location.pathname);
  }
}

// ==========================================
// ৫. ভাসমান চ্যাট উইজেট (Floating Chat Widget)
// ==========================================
function toggleChatBox() {
  const box = document.getElementById('chatBoxPopup');
  if (box) {
    box.classList.toggle('hidden');
  }
}

function sendChatMessage(presetText = '') {
  const input = document.getElementById('chatInput');
  const text = presetText || (input ? input.value.trim() : '');
  if (!text) return;

  const messagesContainer = document.getElementById('chatMessagesContainer');
  if (!messagesContainer) return;

  // ব্যবহারকারীর বার্তা
  const userMsg = document.createElement('div');
  userMsg.className = 'flex justify-end';
  userMsg.innerHTML = `
    <div class="bg-emerald-600 text-white text-xs px-3 py-2 rounded-2xl rounded-tr-none max-w-[80%]">
      ${escapeHtml(text)}
    </div>
  `;
  messagesContainer.appendChild(userMsg);
  if (input) input.value = '';

  messagesContainer.scrollTop = messagesContainer.scrollHeight;

  // স্বয়ংক্রিয় উত্তর
  setTimeout(() => {
    let reply = "ধন্যবাদ আসবিমার্টে যোগাযোগ করার জন্য! আমাদের কাস্টমার প্রতিনিধি খুব শীঘ্রই আপনার বার্তার উত্তর দেবেন। জরুরি প্রয়োজনে কল করুন: 01821-296056।";
    if (text.includes("অর্ডার") || text.includes("ট্র্যাক")) {
      reply = "আপনার অর্ডার নম্বরটি আমাদের মেসেজে দিলে আমরা সাথে সাথে বর্তমান ডেলিভারি স্ট্যাটাস জানিয়ে দিচ্ছি।";
    } else if (text.includes("মধু") || text.includes("খাঁটি")) {
      reply = "আসবিমার্টের প্রতিটি পণ্য শতভাগ ল্যাব টেস্টে উত্তীর্ণ এবং প্রাকৃতিক। সুন্দরবনের অপরিশোধিত কাঁচা মধুতে কোনো চিনি বা ভেজাল মেশানো হয় না।";
    } else if (text.includes("ডেলিভারি")) {
      reply = "ঢাকা সিটির ভেতরে ডেলিভারি চার্জ মাত্র ৬০ টাকা এবং ঢাকার বাইরে সারাদেশে ১২০ টাকা। প্রথম অর্ডারে ডেলিভারি সম্পূর্ণ ফ্রি!";
    }

    const botMsg = document.createElement('div');
    botMsg.className = 'flex justify-start';
    botMsg.innerHTML = `
      <div class="bg-slate-100 text-slate-800 text-xs px-3 py-2 rounded-2xl rounded-tl-none max-w-[80%] border border-slate-200">
        ${reply}
      </div>
    `;
    messagesContainer.appendChild(botMsg);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }, 700);
}

// টোস্ট
function showToast(message) {
  const toast = document.getElementById('asbiToast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('translate-y-20', 'opacity-0');
  setTimeout(() => toast.classList.add('translate-y-20', 'opacity-0'), 3000);
}

// ==========================================
// হেডার ও অথেনটিকেশন ফাংশনালিটি (Sign In, Profile, Track Order, Wishlist, More)
// ==========================================

// থ্রি-ডট মোর মেনু টগল (ক্লিক ও বাইরে ক্লিক করলে বন্ধ)
function toggleMoreMenu(event) {
  if (event) {
    event.stopPropagation();
  }
  if (typeof closeLangMenu === 'function') closeLangMenu();
  if (typeof closeSearchSuggestions === 'function') closeSearchSuggestions();
  const menu = document.getElementById('moreDropdownMenu');
  const btn = document.getElementById('moreMenuBtn');
  if (!menu) return;

  const isHidden = menu.classList.contains('hidden');
  if (isHidden) {
    menu.classList.remove('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  } else {
    menu.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
}

function closeMoreMenu() {
  const menu = document.getElementById('moreDropdownMenu');
  const btn = document.getElementById('moreMenuBtn');
  if (menu && !menu.classList.contains('hidden')) {
    menu.classList.add('hidden');
  }
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

// মোর মেনুর বাইরে ক্লিক করলে স্বয়ংক্রিয়ভাবে বন্ধ হবে
document.addEventListener('click', (e) => {
  const container = document.getElementById('moreMenuContainer');
  if (container && !container.contains(e.target)) {
    closeMoreMenu();
  }
});

function quickOrder(productId) {
  quickOrderNow(productId);
}

// ১. সাইন ইন ও সাইন আপ মোডাল
function openAuthModal() {
  const modal = document.getElementById('authModal');
  if (modal) {
    modal.classList.remove('hidden');
    switchAuthTab('login');
  }
}

function closeAuthModal() {
  const modal = document.getElementById('authModal');
  if (modal) modal.classList.add('hidden');
}

function switchAuthTab(tab) {
  const loginForm = document.getElementById('loginForm');
  const regForm = document.getElementById('registerForm');
  const tabLogin = document.getElementById('authTabLogin');
  const tabReg = document.getElementById('authTabRegister');

  if (tab === 'login') {
    if (loginForm) loginForm.classList.remove('hidden');
    if (regForm) regForm.classList.add('hidden');
    if (tabLogin) tabLogin.className = 'py-2 text-xs font-bold rounded-xl transition-all bg-white text-[#1E3A8A] shadow-sm';
    if (tabReg) tabReg.className = 'py-2 text-xs font-bold rounded-xl transition-all text-white hover:bg-white/10';
  } else {
    if (loginForm) loginForm.classList.add('hidden');
    if (regForm) regForm.classList.remove('hidden');
    if (tabReg) tabReg.className = 'py-2 text-xs font-bold rounded-xl transition-all bg-white text-emerald-700 shadow-sm';
    if (tabLogin) tabLogin.className = 'py-2 text-xs font-bold rounded-xl transition-all text-white hover:bg-white/10';
  }
}

function handleUserLogin(e) {
  if (e) e.preventDefault();
  const identifier = document.getElementById('loginIdentifier')?.value.trim() || 'আসবি মাহমুদ';
  
  const savedUser = getParsedAuthUser();

  const user = {
    name: savedUser && savedUser.name ? savedUser.name : (identifier.includes('@') ? identifier.split('@')[0] : 'আসবি মাহমুদ'),
    phone: identifier.includes('@') ? '01700000000' : identifier,
    email: identifier.includes('@') ? identifier : 'asbi@asbimart.com',
    location: savedUser && savedUser.location ? savedUser.location : 'ঢাকা (Dhaka)',
    address: savedUser && savedUser.address ? savedUser.address : 'বাড়ি ১২, রোড ৪, ধানমন্ডি, ঢাকা',
    avatar: savedUser && savedUser.avatar ? savedUser.avatar : "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23E2E8F0'/%3E%3Ccircle cx='50' cy='38' r='18' fill='%2364748B'/%3E%3Cpath d='M20 88c0-18 13-28 30-28s30 10 30 28' fill='%2364748B'/%3E%3C/svg%3E",
    loggedIn: true,
    loginTime: new Date().toISOString()
  };

  localStorage.setItem('asbi_auth_user', JSON.stringify(user));
  closeAuthModal();
  updateAuthUI();
  showToast(`স্বাগতম ${user.name}! আপনি সফলভাবে লগইন করেছেন।`);
}

function handleUserRegister(e) {
  if (e) e.preventDefault();
  const name = document.getElementById('regName')?.value.trim() || 'আসবি মাহমুদ';
  const phone = document.getElementById('regPhone')?.value.trim() || '01700000000';
  const email = document.getElementById('regEmail')?.value.trim() || 'asbi@asbimart.com';

  const newUser = {
    name: name,
    phone: phone,
    email: email,
    location: 'ঢাকা (Dhaka)',
    address: 'বাড়ি ১২, রোড ৪, ধানমন্ডি, ঢাকা',
    avatar: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23E2E8F0'/%3E%3Ccircle cx='50' cy='38' r='18' fill='%2364748B'/%3E%3Cpath d='M20 88c0-18 13-28 30-28s30 10 30 28' fill='%2364748B'/%3E%3C/svg%3E",
    loggedIn: true,
    loginTime: new Date().toISOString()
  };

  localStorage.setItem('asbi_auth_user', JSON.stringify(newUser));
  closeAuthModal();
  updateAuthUI();
  showToast(`অভিনন্দন ${name}! আসবিমার্টে আপনার অ্যাকাউন্ট তৈরি হয়েছে।`);
}

const GOOGLE_CLIENT_ID = '280069081577-ofqhdd3unutvbn5k28bhjc76k754hr82.apps.googleusercontent.com';
const FB_APP_ID = '1814698216118210';

function loadSocialSDKs() {
  if (typeof document === 'undefined') return;
  // ১. Google Identity Services (GIS) লোডার
  if (!document.getElementById('google-gsi-client')) {
    const gScript = document.createElement('script');
    gScript.id = 'google-gsi-client';
    gScript.src = 'https://accounts.google.com/gsi/client';
    gScript.async = true;
    gScript.defer = true;
    document.head.appendChild(gScript);
  }

  // ২. Facebook JavaScript SDK লোডার
  if (!document.getElementById('facebook-jssdk')) {
    window.fbAsyncInit = function() {
      if (window.FB) {
        window.FB.init({
          appId: FB_APP_ID,
          cookie: true,
          xfbml: true,
          version: 'v19.0'
        });
      }
    };
    const fbScript = document.createElement('script');
    fbScript.id = 'facebook-jssdk';
    fbScript.src = 'https://connect.facebook.net/bn_IN/sdk.js';
    fbScript.async = true;
    fbScript.defer = true;
    fbScript.crossOrigin = 'anonymous';
    document.head.appendChild(fbScript);
  }
}

async function handleSocialLoginSuccess(data, providerName) {
  if (data && data.token && data.user) {
    localStorage.setItem('asbi_auth_token', data.token);
    localStorage.setItem('asbi_auth_user', JSON.stringify({
      ...data.user,
      location: data.user.division || data.user.city || 'Dhaka',
      loggedIn: true
    }));
    updateAuthUI();
    if (typeof syncMobileBottomProfile === 'function') syncMobileBottomProfile();
    if (typeof closeAuthModal === 'function') closeAuthModal();
    showToast(`স্বাগতম ${data.user.name || 'গ্রাহক'}! ${providerName} দিয়ে সফলভাবে সাইন-ইন সম্পন্ন হয়েছে।`);
    if (window.location.pathname.includes('login')) {
      setTimeout(() => {
        const params = new URLSearchParams(window.location.search);
        const ret = params.get('returnTo') || 'index.html';
        window.location.href = decodeURIComponent(ret);
      }, 500);
    }
  }
}

function socialLogin(provider) {
  const key = String(provider || '').toLowerCase();
  const currentPath = (typeof window !== 'undefined' && window.location && window.location.pathname) ? window.location.pathname.replace(/^\//, '') : 'index.html';
  const query = (typeof window !== 'undefined' && window.location && window.location.search) ? window.location.search : '';
  const returnTo = encodeURIComponent((currentPath || 'index.html') + query);

  if (key === 'google') {
    // GIS Client Popup প্রথমে চেষ্টা করা হবে যাতে রিডাইরেক্ট মিসম্যাচ ছাড়া সরাসরি গুগল একাউন্ট বাছাই করা যায়
    if (window.google && window.google.accounts && window.google.accounts.oauth2) {
      try {
        showToast('গুগল একাউন্ট নির্বাচন উইন্ডো খোলা হচ্ছে...');
        const client = window.google.accounts.oauth2.initTokenClient({
          client_id: GOOGLE_CLIENT_ID,
          scope: 'openid email profile',
          callback: async (tokenResponse) => {
            if (tokenResponse && tokenResponse.access_token) {
              showToast('গুগল ক্রেডেনশিয়াল ভেরিফাই করা হচ্ছে...');
              try {
                const res = await fetch('/api/auth/google/verify-credential', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ accessToken: tokenResponse.access_token })
                });
                const data = await res.json();
                if (data.success) {
                  await handleSocialLoginSuccess(data, 'গুগল');
                } else {
                  showToast(data.message || 'গুগল সাইন-ইন সম্পন্ন করা যায়নি।', 'error');
                }
              } catch (err) {
                showToast('সার্ভারের সাথে যোগাযোগ ব্যর্থ হয়েছে। আবার চেষ্টা করুন।', 'error');
              }
            } else {
              showToast('গুগল সাইন-ইন বাতিল করা হয়েছে।');
            }
          },
          error_callback: () => {
            window.location.href = `/api/auth/google?returnTo=${returnTo}`;
          }
        });
        client.requestAccessToken({ prompt: 'select_account' });
        return;
      } catch (e) {}
    }
    window.location.href = `/api/auth/google?returnTo=${returnTo}`;
    return;
  }

  if (key === 'facebook') {
    showToast('ফেসবুক লগইন পেজে নেওয়া হচ্ছে...');
    window.location.href = `/api/auth/facebook?returnTo=${returnTo}`;
    return;
  }

  if (key === 'auth0') {
    window.location.href = `/api/auth/auth0?returnTo=${returnTo}`;
    return;
  }
  window.location.href = 'login.html';
}

function handleUserLogout() {
  localStorage.removeItem('asbi_auth_token');
  localStorage.removeItem('asbi_auth_user');
  closeProfileModal();
  updateAuthUI();
  showToast('আপনি সফলভাবে লগআউট করেছেন।');
}

function updateAuthUI() {
  const user = getParsedAuthUser();

  const signInBtn = document.getElementById('headerSignInBtn');
  const profileBtn = document.getElementById('headerProfileBtn');
  const userNameEl = document.getElementById('headerUserName');
  const userAvatarEl = document.getElementById('headerUserAvatar');
  const logoutContainer = document.getElementById('moreMenuLogoutContainer');
  const moreProfileSubtext = document.getElementById('moreMenuProfileSubtext');

  if (user && user.loggedIn) {
    if (signInBtn) signInBtn.classList.add('hidden');
    if (profileBtn) {
      profileBtn.classList.remove('hidden');
      if (user.name) profileBtn.title = user.name;
    }
    if (userNameEl) userNameEl.classList.add('hidden');
    if (userAvatarEl && user.avatar) {
      userAvatarEl.src = user.avatar;
      userAvatarEl.classList.remove('hidden');
    }
    if (logoutContainer) logoutContainer.classList.remove('hidden');
    if (moreProfileSubtext) moreProfileSubtext.textContent = user.name;
  } else {
    if (signInBtn) signInBtn.classList.remove('hidden');
    if (profileBtn) profileBtn.classList.add('hidden');
    if (logoutContainer) logoutContainer.classList.add('hidden');
    if (moreProfileSubtext) moreProfileSubtext.textContent = 'গ্রাহক তথ্য ও লোকেশন';
  }
}

// ২. প্রোফাইল মোডাল
function openProfileModal() {
  const user = getParsedAuthUser();

  if (!user || !user.loggedIn) {
    openAuthModal();
    return;
  }

  const nameEl = document.getElementById('profileModalName');
  const phoneEl = document.getElementById('profileModalPhone');
  const emailEl = document.getElementById('profileModalEmail');
  const cityEl = document.getElementById('profileModalCity');
  const addressEl = document.getElementById('profileModalAddress');
  const avatarEl = document.getElementById('profileModalAvatarImg');
  const wishlistCountEl = document.getElementById('profileModalWishlistCount');

  if (nameEl) nameEl.textContent = user.name;
  if (phoneEl) phoneEl.textContent = user.phone;
  if (emailEl) emailEl.textContent = user.email;
  if (cityEl) cityEl.textContent = user.location || 'ঢাকা (Dhaka)';
  if (addressEl) addressEl.textContent = user.address || 'ধানমন্ডি, ঢাকা';
  if (avatarEl && user.avatar) avatarEl.src = user.avatar;
  if (wishlistCountEl) wishlistCountEl.textContent = String(wishlist.length);

  const modal = document.getElementById('profileModal');
  if (modal) modal.classList.remove('hidden');
}

function closeProfileModal() {
  const modal = document.getElementById('profileModal');
  if (modal) modal.classList.add('hidden');
}

// ৩. ট্র্যাক অর্ডার মোডাল
function openTrackOrderModal() {
  const modal = document.getElementById('trackOrderModal');
  if (modal) {
    modal.classList.remove('hidden');
    renderTrackOrders();
  }
}

function closeTrackOrderModal() {
  const modal = document.getElementById('trackOrderModal');
  if (modal) modal.classList.add('hidden');
}

function renderTrackOrders(filterId = '') {
  const container = document.getElementById('trackOrdersListContainer');
  if (!container) return;

  const orders = [
    {
      id: 'ASBI-984210',
      items: 'সুন্দরবনের চাকভাঙা কাঁচা মধু (১ কেজি)',
      date: '১৭ নভেম্বর ২০২৬, দুপুর ২:১৫',
      total: 1250,
      status: 'ডেলিভারির পথে (Out for Delivery)',
      statusStep: 3,
      courier: 'রেডএক্স (RedX Express) • ট্র্যাকিং: RDX-88910',
      eta: 'আজ সন্ধ্যা ৭টার মধ্যে'
    },
    {
      id: 'ASBI-781423',
      items: 'পাবনার খাঁটি দানাদার গাওয়া ঘি (১ কেজি)',
      date: '১৫ নভেম্বর ২০২৬',
      total: 1550,
      status: 'সফলভাবে ডেলিভারড (Delivered)',
      statusStep: 4,
      courier: 'সুন্দরবন কুরিয়ার',
      eta: 'ডেলিভারি সম্পন্ন'
    }
  ];

  const matched = filterId 
    ? orders.filter(o => o.id.toLowerCase().includes(filterId.toLowerCase())) 
    : orders;

  if (matched.length === 0) {
    container.innerHTML = `
      <div class="text-center py-6 bg-slate-50 rounded-2xl border border-slate-200">
        <p class="text-xs text-slate-500 font-bangla">এই অর্ডার আইডিতে কোনো তথ্য পাওয়া যায়নি। অনুগ্রহ করে সঠিক আইডি লিখুন।</p>
      </div>
    `;
    return;
  }

  container.innerHTML = matched.map(order => `
    <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
      <div class="flex items-center justify-between">
        <div>
          <span class="text-xs font-black text-blue-900 font-brand">#${order.id}</span>
          <p class="text-[11px] text-slate-500">${order.date}</p>
        </div>
        <span class="px-2.5 py-1 text-[11px] font-bold rounded-full ${order.statusStep === 4 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
          ${order.status}
        </span>
      </div>

      <div class="text-xs text-slate-700">
        <p class="font-bold">${order.items}</p>
        <p class="text-[11px] text-slate-500 mt-0.5">মোট বিল: <span class="font-bold text-emerald-700 font-brand">৳${order.total}</span> (ক্যাশ অন ডেলিভারি)</p>
      </div>

      <!-- প্রোগ্রেস বার -->
      <div class="space-y-1.5 pt-1">
        <div class="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
          <div class="bg-gradient-to-r from-emerald-500 to-blue-600 h-full rounded-full" style="width: ${order.statusStep === 4 ? '100%' : '75%'}"></div>
        </div>
        <div class="flex justify-between text-[10px] text-slate-500 font-medium">
          <span>অর্ডার গৃহীত</span>
          <span>প্যাকিং সম্পন্ন</span>
          <span class="${order.statusStep >= 3 ? 'text-blue-900 font-bold' : ''}">ডেলিভারির পথে</span>
          <span class="${order.statusStep === 4 ? 'text-emerald-700 font-bold' : ''}">ডেলিভারড</span>
        </div>
      </div>

      <div class="text-[11px] bg-white p-2.5 rounded-xl border border-slate-200 text-slate-600 flex justify-between items-center">
        <span>🚚 কুরিয়ার: ${order.courier}</span>
        <span class="font-bold text-blue-900">${order.eta}</span>
      </div>
    </div>
  `).join('');
}

function searchTrackOrder() {
  const input = document.getElementById('trackOrderIdInput');
  const val = input ? input.value.trim() : '';
  renderTrackOrders(val);
}

// ৪. উইশলিস্ট মোডাল
function openWishlistModal() {
  const modal = document.getElementById('wishlistModal');
  if (modal) {
    modal.classList.remove('hidden');
    renderWishlistModal();
  }
}

function closeWishlistModal() {
  const modal = document.getElementById('wishlistModal');
  if (modal) modal.classList.add('hidden');
}

function clearAllWishlist() {
  wishlist = [];
  localStorage.setItem('asbi_wishlist', JSON.stringify(wishlist));
  updateBadges();
  renderWishlistModal();
  showToast('উইশলিস্ট খালি করা হয়েছে।');
}

function renderWishlistModal() {
  const container = document.getElementById('wishlistItemsContainer');
  if (!container) return;

  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="text-center py-10 space-y-3">
        <div class="w-14 h-14 bg-rose-50 text-rose-400 rounded-full flex items-center justify-center mx-auto text-2xl">❤️</div>
        <p class="text-xs font-bold text-slate-700">আপনার উইশলিস্ট বর্তমানে খালি!</p>
        <p class="text-[11px] text-slate-400">পছন্দের পণ্যের হার্ট আইকনে ক্লিক করে সংরক্ষণ করুন।</p>
      </div>
    `;
    return;
  }

  const items = wishlist.map(id => PRODUCTS_DATA.find(p => p.id === id)).filter(Boolean);
  container.innerHTML = items.map(product => `
    <div class="flex items-center gap-3.5 py-3">
      <img src="${product.image}" class="w-16 h-16 rounded-xl object-cover border border-slate-200">
      <div class="flex-grow min-w-0">
        <h4 class="text-xs font-bold text-slate-800 truncate">${escapeHtml(product.banglaName)}</h4>
        <p class="text-[11px] text-emerald-700 font-black font-brand">৳${product.variants[0]?.price || 0}</p>
      </div>
      <div class="flex items-center gap-2 flex-shrink-0">
        <button onclick="addToCart('${escapeHtml(product.id)}', 0);" class="py-1.5 px-3 bg-[#1E3A8A] hover:bg-blue-800 text-white font-bold text-[11px] rounded-lg shadow-sm transition-all">
          কার্টে যোগ
        </button>
        <button onclick="toggleWishlist('${product.id}'); renderWishlistModal();" class="p-1.5 text-slate-400 hover:text-rose-600 transition-colors" title="Remove">
          ✕
        </button>
      </div>
    </div>
  `).join('');
}

// ৫. মোর মেনুর তথ্যভিত্তিক মোডালসমূহ
function openContactModal() {
  const modal = document.getElementById('contactModal');
  if (modal) modal.classList.remove('hidden');
}
function closeContactModal() {
  const modal = document.getElementById('contactModal');
  if (modal) modal.classList.add('hidden');
}

function openAboutModal() {
  const modal = document.getElementById('aboutModal');
  if (modal) modal.classList.remove('hidden');
}
function closeAboutModal() {
  const modal = document.getElementById('aboutModal');
  if (modal) modal.classList.add('hidden');
}

function openFaqModal() {
  const modal = document.getElementById('faqModal');
  if (modal) modal.classList.remove('hidden');
}
function closeFaqModal() {
  const modal = document.getElementById('faqModal');
  if (modal) modal.classList.add('hidden');
}

function openReturnPolicyModal() {
  const modal = document.getElementById('returnPolicyModal');
  if (modal) modal.classList.remove('hidden');
}
function closeReturnPolicyModal() {
  const modal = document.getElementById('returnPolicyModal');
  if (modal) modal.classList.add('hidden');
}

// ==========================================
// মোবাইল বটম নেভিগেশন বার (Home | Profile | Search)
// ==========================================
function syncMobileBottomProfile() {
  const link = document.getElementById('mobileNavProfileLink');
  const iconWrap = document.getElementById('mobileNavProfileIcon');
  const label = document.getElementById('mobileNavProfileLabel');
  if (!link || !iconWrap) return;

  const user = getParsedAuthUser();

  if (user && user.loggedIn) {
    link.href = 'profile.html';
    if (user.avatar) {
      iconWrap.innerHTML = `<img src="${user.avatar}" alt="Profile" class="w-5 h-5 rounded-full object-cover ring-1.5 ring-emerald-500">`;
    }
    if (label) label.textContent = (user.name || 'Profile').split(' ')[0];
  } else {
    link.href = 'login.html';
    if (label) label.textContent = getSiteLang() === 'bn' ? 'প্রোফাইল' : 'Profile';
  }
}

function initMobileBottomNav() {
  const nav = document.getElementById('mobileBottomNav');
  if (!nav) return;

  const updateVisibility = () => {
    if (window.scrollY > 100) {
      nav.classList.add('visible');
    } else {
      nav.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', updateVisibility, { passive: true });
  updateVisibility();
  syncMobileBottomProfile();
}

function scrollToHomeTop() {
  if (isOnCategoryPage()) {
    window.location.href = 'index.html';
    return;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openMobileSearchFromBar() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(() => {
    const mobInput = document.getElementById('mobileSearchInput');
    const mainInput = document.getElementById('mainSearchInput');
    const target = (mobInput && mobInput.offsetParent !== null) ? mobInput : mainInput;
    if (target) {
      target.focus();
      target.select();
    }
  }, 350);
}

// ==========================================
// মোবাইল ভিউ নেভিগেশন বার অ্যারো স্ক্রলিং (❮ / ❯)
// ==========================================
function updateMainNavArrows() {
  const track = document.getElementById('mainNavScrollTrack');
  const prevBtn = document.getElementById('mobileNavPrevBtn');
  const nextBtn = document.getElementById('mobileNavNextBtn');
  if (!track || !prevBtn || !nextBtn) return;

  const canScroll = track.scrollWidth > track.clientWidth + 4;
  if (!canScroll) {
    prevBtn.style.opacity = '0.35';
    nextBtn.style.opacity = '0.35';
    return;
  }

  const atStart = track.scrollLeft <= 2;
  const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  prevBtn.style.opacity = atStart ? '0.4' : '1';
  nextBtn.style.opacity = atEnd ? '0.4' : '1';
}

function scrollMainNav(direction) {
  const track = document.getElementById('mainNavScrollTrack');
  if (!track) return;
  const step = Math.max(150, Math.round(track.clientWidth * 0.65));
  track.scrollBy({ left: direction * step, behavior: 'smooth' });
  setTimeout(updateMainNavArrows, 320);
}

function initMainNavScrollArrows() {
  const track = document.getElementById('mainNavScrollTrack');
  if (!track) return;
  track.addEventListener('scroll', updateMainNavArrows, { passive: true });
  window.addEventListener('resize', updateMainNavArrows);
  updateMainNavArrows();
}

// ============================================================================
// AsbiMart Pro এন্টারপ্রাইজ ফিচারস (Coupons, Master Catalog Sync & Support)
// ============================================================================
let appliedCoupon = null;

async function applyCheckoutCoupon() {
  const input = document.getElementById('checkoutCouponInput');
  const feedback = document.getElementById('couponFeedback');
  const discountRow = document.getElementById('checkoutDiscountRow');
  const discountAmt = document.getElementById('checkoutDiscountAmount');
  const totalElem = document.getElementById('checkoutTotalPayable');
  if (!input) return;

  const code = input.value.trim().toUpperCase();
  if (!code) {
    if (feedback) {
      feedback.textContent = 'দয়া করে একটি কুপন কোড লিখুন।';
      feedback.className = 'text-xs text-rose-600 mt-1 block';
    }
    return;
  }

  const subtotal = checkoutProduct
    ? ((Number(checkoutProduct.selectedVariant?.price) || 0) * (Number(checkoutProduct.quantity) || 1))
    : ((typeof cart !== 'undefined' && Array.isArray(cart))
        ? cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1), 0)
        : 0);

  const areaEl = document.getElementById('checkoutAreaSelect') || document.getElementById('custArea');
  const area = (areaEl && areaEl.value) || 'dhaka_inside';

  try {
    const res = await fetch('/api/coupons/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, subtotal, area })
    });
    const data = await res.json();

    if (!res.ok || !data.success) {
      appliedCoupon = null;
      if (feedback) {
        feedback.textContent = data.message || 'অকার্যকর কুপন কোড।';
        feedback.className = 'text-xs text-rose-600 mt-1 block';
      }
      if (discountRow) discountRow.classList.add('hidden');
      return;
    }

    appliedCoupon = data;
    if (feedback) {
      feedback.textContent = `✓ ${data.message}`;
      feedback.className = 'text-xs text-emerald-700 font-bold mt-1 block';
    }
    if (discountRow && discountAmt) {
      discountRow.classList.remove('hidden');
      discountAmt.textContent = `-৳${data.discount}`;
    }
    if (totalElem) {
      totalElem.textContent = `৳${data.finalTotal}`;
    }
  } catch (err) {
    if (feedback) {
      feedback.textContent = 'কুপন যাচাই করতে সমস্যা হয়েছে।';
      feedback.className = 'text-xs text-rose-600 mt-1 block';
    }
  }
}

// সেন্ট্রালাইজড প্রোডাক্ট ডেটাবেস সিঙ্ক (Triple-Decoupling Flaw Fix & Video Preservation)
async function syncMasterCatalogFromBackend() {
  try {
    const res = await fetch('/api/products');
    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.products) && data.products.length > 0) {
        // Merge with local products to ensure video & videoFallback properties are NEVER lost
        const localList = (typeof PRODUCTS_DATA !== 'undefined' && Array.isArray(PRODUCTS_DATA)) ? PRODUCTS_DATA : (window.PRODUCTS_DATA || []);
        const localMap = new Map(localList.map(p => [p.id, p]));

        const merged = data.products.map(bp => {
          const local = localMap.get(bp.id);
          return {
            ...bp,
            video: bp.video || (local && local.video),
            videoFallback: bp.videoFallback || (local && local.videoFallback)
          };
        });

        if (typeof PRODUCTS_DATA !== 'undefined' && Array.isArray(PRODUCTS_DATA)) {
          PRODUCTS_DATA.length = 0;
          PRODUCTS_DATA.push(...merged);
        }
        window.PRODUCTS_DATA = merged;
        if (typeof renderFeaturedCategories === 'function') renderFeaturedCategories();
        if (typeof renderTopProductsGrid === 'function') renderTopProductsGrid();
        const urlQ = new URLSearchParams(window.location.search).get('q') || new URLSearchParams(window.location.search).get('search');
        if (urlQ && urlQ.trim()) {
          syncSearchInputs(urlQ.trim());
          handleSearch(urlQ.trim(), true);
        } else {
          if (typeof renderProductGrid === 'function') renderProductGrid();
          if (typeof initCategoryPage === 'function' && typeof isOnCategoryPage === 'function' && isOnCategoryPage()) {
            initCategoryPage();
          }
        }
        if (typeof initBestsellerVideoHovers === 'function') {
          setTimeout(initBestsellerVideoHovers, 80);
        }
      }
    }
  } catch (e) {
    console.warn('Master catalog sync fallback:', e);
  }
}

// লাইভ কাস্টমার সাপোর্ট ড্রয়ার হ্যান্ডলার
function toggleSupportDrawer() {
  const drawer = document.getElementById('supportDrawer');
  if (drawer) drawer.classList.toggle('hidden');
}

async function handleSupportTicketSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('suppName').value.trim();
  const phone = document.getElementById('suppPhone').value.trim();
  const message = document.getElementById('suppMsg').value.trim();
  const btn = document.getElementById('suppBtn');

  if (!name || !phone || !message) return;

  btn.disabled = true;
  btn.textContent = 'পাঠানো হচ্ছে...';

  try {
    const res = await fetch('/api/support/ticket', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, message })
    });
    const data = await res.json();
    if (res.ok && data.success) {
      alert('আলহামদুলিল্লাহ! আপনার বার্তাটি সফলভাবে পৌঁছেছে। আমরা দ্রুত যোগাযোগ করব।');
      document.getElementById('suppMsg').value = '';
      toggleSupportDrawer();
    } else {
      alert(data.message || 'বার্তা পাঠাতে সমস্যা হয়েছে।');
    }
  } catch (err) {
    alert('সার্ভারে যোগাযোগ ব্যর্থ হয়েছে।');
  } finally {
    btn.disabled = false;
    btn.textContent = 'বার্তা পাঠান';
  }
}

// ইনিশিয়ালাইজেশন
document.addEventListener('DOMContentLoaded', () => {
  loadSocialSDKs();
  syncMasterCatalogFromBackend();
  initHeroCarousel();
  renderFeaturedCategories();
  renderTopProductsGrid();
  renderProductGrid();
  initCategoryPage();
  initProductDetailPage();
  updateBadges();
  updateAuthUI();
  syncCartFromServer();
  checkPaymentCallbackReturn();
  initMobileBottomNav();
  initMainNavScrollArrows();
  initSmartStickyHeader();

  // OAuth লগইন রিডাইরেক্ট টোকেন হ্যান্ডলিং (Cloudflare Pages & Real OAuth Callback)
  try {
    const authParams = new URLSearchParams(window.location.search);
    const oauthToken = authParams.get('token');
    const oauthLogin = authParams.get('login');
    if (oauthToken && oauthLogin === 'success') {
      localStorage.setItem('asbi_auth_token', oauthToken);
      fetch('/api/auth/me', {
        headers: { 'Authorization': `Bearer ${oauthToken}` }
      })
      .then(res => res.json())
      .then(data => {
        if (data.success && data.user) {
          localStorage.setItem('asbi_auth_user', JSON.stringify({
            ...data.user,
            location: data.user.division || data.user.city || 'Dhaka',
            loggedIn: true
          }));
          updateAuthUI();
          syncMobileBottomProfile();
        }
      })
      .catch(() => {});

      if (window.history && window.history.replaceState) {
        authParams.delete('token');
        authParams.delete('login');
        authParams.delete('provider');
        const cleanSearch = authParams.toString() ? `?${authParams.toString()}` : '';
        window.history.replaceState({}, '', window.location.pathname + cleanSearch);
      }
    }
  } catch (e) {}

  // পারমালিংক ও শেয়ারযোগ্য ইউআরএল হ্যান্ডলিং (URL Permalink & Search Auto-Restore)
  try {
    const params = new URLSearchParams(window.location.search);
    if (!isOnProductPage()) {
      const prodParam = params.get('product') || (window.location.pathname.startsWith('/product/') ? window.location.pathname.replace('/product/', '').replace(/\/$/, '') : null);
      if (prodParam) {
        window.location.replace(`product.html?id=${encodeURIComponent(decodeURIComponent(prodParam))}`);
        return;
      }
    }
    if (!isOnCategoryPage()) {
      const qParam = params.get('q') || params.get('search');
      if (qParam) {
        setTimeout(() => {
          syncSearchInputs(qParam);
          handleSearch(qParam, true);
        }, 200);
      }
    }
  } catch (e) {}

  // ব্রাউজার ব্যাক / ফরোয়ার্ড বোতাম হ্যান্ডলিং
  window.addEventListener('popstate', () => {
    try {
      const params = new URLSearchParams(window.location.search);
      const prodId = params.get('product');
      if (prodId) {
        openProductDetailPage(prodId);
      } else {
        const modal = document.getElementById('productDetailModal');
        if (modal && !modal.classList.contains('hidden')) {
          closeProductDetailPage();
        }
      }
    } catch (err) {}
  });

  // PWA সার্ভিস ওয়ার্কার রেজিস্ট্রেশন (Offline Capability)
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  // মোডাল ব্যাকড্রপ ক্লিক এবং এস্কেপ (Esc) কি দিয়ে বন্ধ করা
  const detailModal = document.getElementById('productDetailModal');
  if (detailModal) {
    detailModal.addEventListener('click', (e) => {
      if (e.target === detailModal) {
        closeProductDetailPage();
      }
    });
  }

  document.addEventListener('click', (e) => {
    const langCont = document.getElementById('langDropdownContainer');
    if (langCont && !langCont.contains(e.target)) closeLangMenu();
    const mSortCont = document.getElementById('mobileSortMenuContainer');
    if (mSortCont && !mSortCont.contains(e.target)) closeMobileSortMenu();
    const mTypesCont = document.getElementById('mobileTypesMenuContainer');
    if (mTypesCont && !mTypesCont.contains(e.target)) closeMobileTypesMenu();
    if (!e.target.closest || !e.target.closest('.nav-item-dropdown')) {
      closeAllNavDropdowns();
    }
  });

  // হেডারের Language ও More ড্রপডাউন থেকে মাউস সরিয়ে নিলে স্বয়ংক্রিয়ভাবে বন্ধ হবে
  const bindHoverAutoClose = (containerId, closeFn) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    let hoverCloseTimer = null;
    container.addEventListener('mouseenter', () => {
      if (hoverCloseTimer) {
        clearTimeout(hoverCloseTimer);
        hoverCloseTimer = null;
      }
    });
    container.addEventListener('mouseleave', () => {
      if (hoverCloseTimer) clearTimeout(hoverCloseTimer);
      hoverCloseTimer = setTimeout(() => {
        closeFn();
        hoverCloseTimer = null;
      }, 180);
    });
  };
  bindHoverAutoClose('langDropdownContainer', closeLangMenu);
  bindHoverAutoClose('moreMenuContainer', closeMoreMenu);
  document.querySelectorAll('.nav-item-dropdown').forEach(dd => {
    dd.addEventListener('mouseenter', () => {
      document.querySelectorAll('.nav-item-dropdown.active').forEach(other => {
        if (other !== dd) other.classList.remove('active');
      });
      if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.nav-item-dropdown') !== dd) {
        if (document.activeElement.closest('.nav-item-dropdown')) document.activeElement.blur();
      }
    });
  });
  initSiteTheme();
  syncSiteLangUi();

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLangMenu();
      if (typeof closeMobileCategoriesSheet === 'function') closeMobileCategoriesSheet();
      closeMoreMenu();
      closeSearchSuggestions();
      closeProductDetailPage();
      closeCartDrawer();
      closeCheckoutModal();
      closeAuthModal();
      closeProfileModal();
      closeTrackOrderModal();
      closeWishlistModal();
      closeContactModal();
      closeAboutModal();
      closeFaqModal();
      closeReturnPolicyModal();
    }
  });
});

function openMobileCategoriesSheet() {
  const sheet = document.getElementById('mobileCategoriesSheet');
  const list = document.getElementById('mobileCatsSheetList');
  const titleEl = document.getElementById('mobileCatsSheetTitle');
  if (!sheet || !list) return;

  const isBn = getSiteLang() === 'bn';
  if (titleEl) titleEl.textContent = isBn ? 'সকল ক্যাটাগরি' : 'All Categories';

  const items = [
    { id: 'organic_grocery', name: isBn ? 'অর্গানিক ও গ্রোসারি' : 'Organic & Grocery' },
    { id: 'fashion_dress', name: isBn ? 'ড্রেস ও ফ্যাশন' : 'Dress & Fashion' },
    { id: 'accessories', name: isBn ? 'ঘড়ি ও ব্যাগ' : 'Watches & Bags' },
    { id: 'personalcare', name: isBn ? 'পার্সোনাল কেয়ার' : 'Personal Care' },
    { id: 'home_living', name: isBn ? 'হোম ও কিচেন' : 'Home & Kitchen' },
    { id: 'gadgets_essentials', name: isBn ? 'গ্যাজেটস ও টেক' : 'Gadgets & Tech' },
    { id: 'all', name: isBn ? 'সব পণ্য দেখুন' : 'All Products' }
  ];

  list.innerHTML = items.map(item => `
    <button
      type="button"
      onclick="closeMobileCategoriesSheet(); filterAndScrollToCategory('${item.id}');"
      class="w-full text-left px-3.5 py-3 rounded-2xl bg-slate-50 hover:bg-blue-50 text-slate-800 hover:text-[#1E3A8A] border border-slate-200 font-bold text-xs transition-all active:scale-95 cursor-pointer"
    >
      ${item.name}
    </button>
  `).join('');

  sheet.classList.remove('hidden');
}

function closeMobileCategoriesSheet() {
  const sheet = document.getElementById('mobileCategoriesSheet');
  if (sheet) sheet.classList.add('hidden');
}

function openMobileFilterDrawer() {
  const sidebar = document.getElementById('categoryFilterSidebar');
  const backdrop = document.getElementById('mobileFilterDrawerBackdrop');
  if (sidebar) sidebar.classList.remove('hidden');
  if (backdrop) backdrop.classList.remove('hidden');
}

function closeMobileFilterDrawer() {
  const sidebar = document.getElementById('categoryFilterSidebar');
  const backdrop = document.getElementById('mobileFilterDrawerBackdrop');
  if (sidebar && window.innerWidth < 1024) sidebar.classList.add('hidden');
  if (backdrop) backdrop.classList.add('hidden');
}

function toggleMobileSortMenu(e) {
  if (e) e.stopPropagation();
  closeMobileTypesMenu();
  const dd = document.getElementById('mobileSortDropdown');
  if (dd) dd.classList.toggle('hidden');
}

function closeMobileSortMenu() {
  const dd = document.getElementById('mobileSortDropdown');
  if (dd) dd.classList.add('hidden');
}

function toggleMobileTypesMenu(e) {
  if (e) e.stopPropagation();
  closeMobileSortMenu();
  const dd = document.getElementById('mobileTypesDropdown');
  if (dd) dd.classList.toggle('hidden');
}

function closeMobileTypesMenu() {
  const dd = document.getElementById('mobileTypesDropdown');
  if (dd) dd.classList.add('hidden');
}

function initSmartStickyHeader() {
  const header = document.getElementById('mainHeader');
  const nav = document.getElementById('mainCategoryNav');
  if (!header) return;

  const syncHeaderHeight = () => {
    const h = header.offsetHeight || 58;
    const nh = nav ? (nav.offsetHeight || 44) : 0;
    document.documentElement.style.setProperty('--asbi-header-h', `${h}px`);
    document.documentElement.style.setProperty('--asbi-nav-h', `${nh}px`);
    document.body.classList.add('asbi-has-smart-header');
  };
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight, { passive: true });

  let lastScrollY = window.scrollY || window.pageYOffset || 0;
  let ticking = false;

  const updateScrollState = () => {
    const currentY = Math.max(0, window.scrollY || window.pageYOffset || 0);
    const delta = currentY - lastScrollY;
    const headerH = header.offsetHeight || 58;

    const hasOpenOverlay = !!document.querySelector(
      '#langDropdownMenu:not(.hidden), #moreDropdownMenu:not(.hidden), #mainSearchSuggestions:not(.hidden), #mobileSearchSuggestions:not(.hidden)'
    );

    if (currentY <= headerH || hasOpenOverlay) {
      document.body.classList.remove('asbi-header-hidden');
    } else if (delta > 5) {
      // নিচের দিকে স্ক্রল করলে হেডার হাইড হবে, নেভিগেশন বার স্টিক থাকবে
      document.body.classList.add('asbi-header-hidden');
    } else if (delta < -5) {
      // উপরের দিকে স্ক্রল করলে হেডার এবং নেভিগেশন বার দুইটাই চলে আসবে
      document.body.classList.remove('asbi-header-hidden');
    }

    lastScrollY = currentY;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollState);
      ticking = true;
    }
  }, { passive: true });
}
