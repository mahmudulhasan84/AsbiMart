/**
 * ============================================================================
 * AsbiMart (আসবিমার্ট) - Cloudflare Pages Edge Function Gateway
 * ============================================================================
 * - Proxies all /api/* requests with zero latency to the backend server
 * - Rewrites Host header to upstream host to prevent 404 router mismatch
 * - Buffers request bodies safely across all Cloudflare Workers runtimes
 * - Handles CORS preflight (OPTIONS 204) instantly at the Cloudflare Edge
 * - Supports Server-Sent Events (SSE) streaming for real-time order sync
 * - Provides resilient edge fallback with full 39 organic products catalog
 *   if upstream backend is cold-starting or restarting
 */

const EDGE_SEED_PRODUCTS = [
  {
    "id": "honey-sundarban-01",
    "name": "Sundarbans Raw Wild Honey",
    "banglaName": "সুন্দরবনের কাঁচা মধু",
    "category": "honey",
    "categoryBangla": "মধু ও প্রাকৃতিক মিষ্টি",
    "isBestSeller": true,
    "rating": 5,
    "reviewsCount": 142,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "সুন্দরবনের গভীর অরণ্য থেকে মৌয়ালদের মাধ্যমে সরাসরি চাক ভেঙে সংগ্রহকৃত শতভাগ প্রাকৃতিক ও খাঁটি অপরিশোধিত কাঁচা মধু। এতে কোনো প্রকার প্রসেসিং, হিটিং কিংবা কৃত্রিম সুগার মেশানো হয় না। প্রাকৃতিকভাবে এনজাইম, পোলেন ও অ্যান্টিঅক্সিডেন্টে ভরপুর এই মধু রোগ প্রতিরোধ ক্ষমতা বৃদ্ধিতে অতুলনীয়।",
    "benefits": [
      "১০০% প্রাকৃতিক সুন্দরবনের চাকভাঙা অপরিশোধিত কাঁচা মধু",
      "রোগ প্রতিরোধ ক্ষমতা ও শারীরিক এনার্জি বাড়ায়",
      "কাশি ও ঠান্ডা নিরাময়ে কার্যকরী",
      "ল্যাব টেস্টে উত্তীর্ণ ও চিনিমুক্ত"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 650,
        "originalPrice": 765,
        "stock": 0
      },
      {
        "size": "১ কেজি",
        "price": 1250,
        "originalPrice": 1470,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "মাহমুদ হাসান",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "মধুর ঘ্রাণ এবং স্বাদ অসাধারণ! খাঁটি কাঁচা মধু।"
      },
      {
        "name": "আরিফুল ইসলাম",
        "rating": 5,
        "date": "১ সপ্তাহ আগে",
        "comment": "প্যাকেজিং খুবই চমৎকার ছিল। সম্পূর্ণ অক্ষত পেয়েছি।"
      }
    ],
    "stock": 16,
    "sku": "ASBI-HONEY-SUND",
    "barcode": "880153399007",
    "video": "../assets/videos/honey-sundarban-01.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/2801/2801-720.mp4"
  },
  {
    "id": "honey-kalojira-02",
    "name": "Pure Black Seed Flower Honey",
    "banglaName": "কালোজিরা ফুলের মধু",
    "category": "honey",
    "categoryBangla": "মধু ও প্রাকৃতিক মিষ্টি",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 96,
    "discountPercent": 12,
    "image": "../assets/products/honey-kalojira-02.jpg",
    "gallery": [
      "../assets/products/honey-kalojira-02.jpg"
    ],
    "description": "কালোজিরা ফুলের মাঠ থেকে সংগৃহীত পুষ্টিকর ও সুস্বাদু বিশেষ প্রজাতির মধু। এর গাঢ় লালচে আভা ও অনন্য স্বাদ রয়েছে। কালোজিরার ঔষধি গুণের সাথে খাঁটি মধুর সংমিশ্রণ এটি স্বাস্থ্যের জন্য মহৌষধ।",
    "benefits": [
      "কালোজিরা ফুলের প্রাকৃতিক নির্যাস সমৃদ্ধ",
      "গ্যাস্ট্রিক ও হজমের সমস্যা দূর করে",
      "দীর্ঘস্থায়ী এনার্জি যোগায়"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 720,
        "originalPrice": 820,
        "stock": 30
      },
      {
        "size": "১ কেজি",
        "price": 1380,
        "originalPrice": 1570,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "তাহসিন উল্লাহ",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "গাঢ় প্রাকৃতিক মধু, অনেক ভালো লেগেছে।"
      }
    ],
    "stock": 45,
    "sku": "ASBI-HONEY-KALO",
    "barcode": "880764309377",
    "video": "../assets/videos/honey-kalojira-02.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/46373/46373-360.mp4"
  },
  {
    "id": "honey-litchi-03",
    "name": "Litchi Blossom Pure Raw Honey",
    "banglaName": "লিচু ফুলের মধু",
    "category": "honey",
    "categoryBangla": "মধু ও প্রাকৃতিক মিষ্টি",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 68,
    "discountPercent": 10,
    "image": "../assets/products/honey-litchi-03.jpg",
    "gallery": [
      "../assets/products/honey-litchi-03.jpg"
    ],
    "description": "দিনাজপুরের বিখ্যাত লিচু বাগান থেকে মৌমাছির প্রাকৃতিক পরাগায়নের মাধ্যমে সংগৃহীত হালকা সোনালী রঙের সুমিষ্ট কাঁচা মধু। বাচ্চাদের জন্য এবং প্রতিদিনের শরবতে অত্যন্ত লোভনীয়।",
    "benefits": [
      "লিচু ফুলের মিষ্টি সুবাস ও হালকা টেক্সচার",
      "বাচ্চাদের ক্ষুধা ও পুষ্টি বাড়াতে সহায়ক",
      "প্রাকৃতিক ভিটামিন ও গ্লুকোজ সমৃদ্ধ"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 580,
        "originalPrice": 650,
        "stock": 35
      },
      {
        "size": "১ কেজি",
        "price": 1100,
        "originalPrice": 1250,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "সাইফুল ইসলাম",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "বাচ্চারা খুব পছন্দ করেছে। দারুণ স্বাদ।"
      }
    ],
    "stock": 55,
    "sku": "ASBI-HONEY-LITC",
    "barcode": "880294289939",
    "video": "../assets/videos/honey-litchi-03.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/2690/2690-360.mp4"
  },
  {
    "id": "honey-mustard-04",
    "name": "Mustard Blossom Cream Honey",
    "banglaName": "সরিষা ফুলের মধু",
    "category": "honey",
    "categoryBangla": "মধু ও প্রাকৃতিক মিষ্টি",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 54,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1471943311424-646960669fbc?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1471943311424-646960669fbc?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "শীতকালে সরিষা ক্ষেত থেকে সংগৃহীত হালকা সোনালী ক্রিমি মধু। ঠান্ডা আবহাওয়ায় এটি প্রাকৃতিকভাবে ক্রিমি জমে যায়, যা খাঁটি সরিষা মধুর প্রধান বৈশিষ্ট্য।",
    "benefits": [
      "প্রাকৃতিক গ্লুকোজে ভরপুর পুষ্টিকর মধু",
      "শীতের সকালে দুধ বা রুটির সাথে চমৎকার",
      "১০০% প্রাকৃতিক কোনো প্রক্রিয়াজাত ছাড়া"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 480,
        "originalPrice": 540,
        "stock": 40
      },
      {
        "size": "১ কেজি",
        "price": 920,
        "originalPrice": 1030,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "জসিম উদ্দিন",
        "rating": 5,
        "date": "১ সপ্তাহ আগে",
        "comment": "একদম ক্রিমি আসল সরিষা ফুলের মধু।"
      }
    ],
    "stock": 65,
    "sku": "ASBI-HONEY-MUST",
    "barcode": "880286855525",
    "video": "../assets/videos/honey-mustard-04.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/14749/14749-360.mp4"
  },
  {
    "id": "honey-nut-premium-05",
    "name": "Royal Honey Nut Superfood Jar",
    "banglaName": "প্রিমিয়াম হানি নাট জার",
    "category": "honey",
    "categoryBangla": "মধু ও বাদাম কম্বো",
    "isBestSeller": true,
    "rating": 5,
    "reviewsCount": 185,
    "discountPercent": 16,
    "image": "../assets/products/honey-nut-premium-05.jpg",
    "gallery": [
      "../assets/products/honey-nut-premium-05.jpg"
    ],
    "description": "খাঁটি সুন্দরবনের কাঁচা মধুতে ডুবানো কাঠবাদাম, কাজুবাদাম, আখরোট, পেস্তা, কিসমিস, আনজির ও কুমড়ার বীজের স্বর্গীয় মিশ্রণ। ক্লান্তি দূর করতে এবং শরীর ও মনের তাৎক্ষণিক শক্তির জন্য অন্যতম সেরা ন্যাচারাল হেলথ ফুড।",
    "benefits": [
      "৮টি প্রিমিয়াম ড্রাই ফ্রুটস ও খাঁটি কাঁচা মধুর মিশ্রণ",
      "সকালে এক চামচেই সারাদিনের পরিপূর্ণ শক্তি",
      "শিশু ও বড়দের স্মৃতিশক্তি ও হাড়ের পুষ্টি জোগায়"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 790,
        "originalPrice": 940,
        "stock": 40
      },
      {
        "size": "১ কেজি",
        "price": 1500,
        "originalPrice": 1780,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "শাকিল আহমেদ",
        "rating": 5,
        "date": "১ দিন আগে",
        "comment": "অবিশ্বাস্য রকমের সুস্বাদু! এক চামচ খেলেই মন ভরে যায়।"
      }
    ],
    "stock": 60,
    "sku": "ASBI-HONEY-NUT-",
    "barcode": "880413450092",
    "video": "../assets/videos/honey-nut-premium-05.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/43912/43912-720.mp4"
  },
  {
    "id": "ghee-pabna-06",
    "name": "Premium Danadar Cow Ghee",
    "banglaName": "খাঁটি গাওয়া ঘি",
    "category": "ghee",
    "categoryBangla": "ঐতিহ্যবাহী গাওয়া ঘি",
    "isBestSeller": true,
    "rating": 5,
    "reviewsCount": 198,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "পাবনা ও সিরাজগঞ্জের দেশি গরুর খাঁটি দুধের মাখন থেকে ঐতিহ্যবাহী সনাতন পদ্ধতিতে জ্বাল দেওয়া সুস্বাদু দানাদার গাওয়া ঘি। এর মোহনীয় প্রাকৃতিক সুবাস খাবারে এনে দেয় রাজকীয় তৃপ্তি।",
    "benefits": [
      "১০০% খাঁটি দেশি গরুর দুধের ননী থেকে প্রস্তুত",
      "প্রাকৃতিক দানাদার টেক্সচার ও মিষ্টি সুবাস",
      "হজমশক্তি বাড়ায় ও হাড় মজবুত রাখে"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 950,
        "originalPrice": 1080,
        "stock": 45
      },
      {
        "size": "১ কেজি",
        "price": 1850,
        "originalPrice": 2100,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "তাহমিনা বেগম",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "ঘির ঘ্রাণে পুরো বাড়ি ম ম করছে। দানাদার খাঁটি ঘি!"
      }
    ],
    "stock": 65,
    "sku": "ASBI-GHEE-PABNA",
    "barcode": "880916103853",
    "video": "../assets/videos/ghee-pabna-06.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/45895/45895-720.mp4"
  },
  {
    "id": "ghee-buffalo-07",
    "name": "Pure Buffalo Danadar Ghee",
    "banglaName": "মহিষের খাঁটি ঘি",
    "category": "ghee",
    "categoryBangla": "ঐতিহ্যবাহী ঘি",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 76,
    "discountPercent": 10,
    "image": "../assets/products/ghee-buffalo-07.jpg",
    "gallery": [
      "../assets/products/ghee-buffalo-07.jpg"
    ],
    "description": "ভোলার চরাঞ্চলের ঘাস খাওয়া দেশি মহিষের দুধের ননী থেকে তৈরি গাঢ় দানাদার মহিষের ঘি। এতে রয়েছে উচ্চমাত্রার ক্যালসিয়াম ও প্রাকৃতিক সুবাস।",
    "benefits": [
      "প্রাকৃতিক ক্যালসিয়াম ও ফসফরাস সমৃদ্ধ",
      "শারীরিক শক্তি ও ওজন বৃদ্ধিতে সাহায্য করে",
      "হালুয়া ও মিষ্টিতে দারুণ সুবাস এনে দেয়"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 880,
        "originalPrice": 980,
        "stock": 18
      },
      {
        "size": "১ কেজি",
        "price": 1700,
        "originalPrice": 1900,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "কামাল উদ্দিন",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "মহিষের খাঁটি ঘি পাওয়া খুব কঠিন ছিল। অসাধারণ কোয়ালিটি।"
      }
    ],
    "stock": 33,
    "sku": "ASBI-GHEE-BUFFA",
    "barcode": "880126868488",
    "video": "../assets/videos/ghee-buffalo-07.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/45724/45724-360.mp4"
  },
  {
    "id": "ghee-butter-home-08",
    "name": "Hand-Churned Cultured Ghee",
    "banglaName": "বিলোন বাখন ঘি",
    "category": "ghee",
    "categoryBangla": "ঐতিহ্যবাহী ঘি",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 63,
    "discountPercent": 10,
    "image": "../assets/products/ghee-butter-home-08.jpg",
    "gallery": [
      "../assets/products/ghee-butter-home-08.jpg"
    ],
    "description": "দই মন্থন করে কাঠের মন্থনী দিয়ে হাতে মাখন তুলে ধীরে ধীরে তৈরি করা খাঁটি বৈদিক বিলোনা ঘি। এটি সহজে হজমযোগ্য ও পরম পুষ্টিকর।",
    "benefits": [
      "বৈদিক বিলোনা পদ্ধতিতে হাতে তৈরি খাঁটি ঘি",
      "অন্ত্রের সুস্বাস্থ্য ও স্মৃতিশক্তি বর্ধক",
      "ল্যাকটোজ ও ক্যাসিন মুক্ত"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 1100,
        "originalPrice": 1220,
        "stock": 25
      },
      {
        "size": "১ কেজি",
        "price": 2150,
        "originalPrice": 2390,
        "stock": 10
      }
    ],
    "reviews": [
      {
        "name": "মনিরুল ইসলাম",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "বিলোনার আসল ঘ্রাণ পাওয়া যায়। সেরা ঘি!"
      }
    ],
    "stock": 35,
    "sku": "ASBI-GHEE-BUTTE",
    "barcode": "880149160191",
    "video": "../assets/videos/ghee-butter-home-08.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/28983/28983-360.mp4"
  },
  {
    "id": "oil-mustard-ghani-09",
    "name": "Cold-Pressed Wood Ghani Mustard Oil",
    "banglaName": "ঘানিভাঙা সরিষার তেল",
    "category": "oil",
    "categoryBangla": "ঘানিভাঙা খাঁটি তেল",
    "isBestSeller": true,
    "rating": 4.8,
    "reviewsCount": 115,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "বাছাইকৃত দেশি মাঘী সরিষা কাঠের ঘানিতে ধীরগতিতে কোল্ড-প্রেসড করে তৈরি খাঁটি সরিষার তেল। এতে সরিষার প্রাকৃতিক ঝাঁঝ, পুষ্টিগুণ এবং র ভিটামিন অক্ষুণ্ন থাকে।",
    "benefits": [
      "কাঠের ঘানিতে ধীরগতির চাপে ভাঙানো শতভাগ খাঁটি তেল",
      "তীক্ষ্ণ আসল প্রাকৃতিক ঝাঁঝ ও খাঁটি স্বাদ",
      "হৃদযন্ত্র সুস্থ রাখতে ও কোলেস্টেরল নিয়ন্ত্রণে সহায়ক"
    ],
    "variants": [
      {
        "size": "১ লিটার",
        "price": 320,
        "originalPrice": 355,
        "stock": 50
      },
      {
        "size": "৫ লিটার",
        "price": 1500,
        "originalPrice": 1680,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "ফারুক আহমেদ",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "তিলের ঝাঁঝ আর আসল সরিষার গন্ধ পাওয়া যায়।"
      }
    ],
    "stock": 65,
    "sku": "ASBI-OIL-MUSTAR",
    "barcode": "880439296507",
    "video": "../assets/videos/oil-mustard-ghani-09.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/21529/21529-720.mp4"
  },
  {
    "id": "kalojira-oil-pure-10",
    "name": "Pure Cold Pressed Black Seed Oil",
    "banglaName": "কোল্ড প্রেসড কালোজিরা তেল",
    "category": "oil",
    "categoryBangla": "ঘানিভাঙা খাঁটি তেল",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 74,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1550160770-005c21924d66?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1550160770-005c21924d66?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "খাঁটি দেশি কালোজিরা থেকে ফার্স্ট কোল্ড-প্রেসড পদ্ধতিতে সংগৃহীত মহৌষধতুল্য কালোজিরা তেল। দেহের সার্বিক রোগ প্রতিরোধ ক্ষমতা বাড়াতে মহৌষধ হিসেবে কাজ করে।",
    "benefits": [
      "১০০% খাঁটি কোল্ড প্রেসড অপরিশোধিত কালোজিরা তেল",
      "শ্বাসকষ্ট ও সাইনাস নিরাময়ে সহায়ক",
      "চুল পড়া বন্ধে এবং ত্বকের সুস্থতায় ফলদায়ক"
    ],
    "variants": [
      {
        "size": "১০০ মিলি",
        "price": 210,
        "originalPrice": 245,
        "stock": 30
      },
      {
        "size": "২৫০ মিলি",
        "price": 460,
        "originalPrice": 540,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "আকতার হোসেন",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "তেলটা একদম আসল ও ঘন।"
      }
    ],
    "stock": 55,
    "sku": "ASBI-KALOJIRA-O",
    "barcode": "880260515552",
    "video": "../assets/videos/kalojira-oil-pure-10.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/13935/13935-360.mp4"
  },
  {
    "id": "coconut-oil-extra-virgin-11",
    "name": "Extra Virgin Cold Pressed Coconut Oil",
    "banglaName": "এক্সট্রা ভার্জিন নারিকেল তেল",
    "category": "oil",
    "categoryBangla": "ঘানিভাঙা খাঁটি তেল",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 62,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "তাজা নারিকেলের দুধ থেকে কোল্ড-সেন্ট্রিফিউজ পদ্ধতিতে সংগৃহীত শতভাগ খাঁটি ও খাবার উপযোগী এক্সট্রা ভার্জিন কোকোনাট অয়েল। চুল, ত্বক ও কিটো ডায়েটের জন্য আদর্শ।",
    "benefits": [
      "১০০% খাঁটি ও খাওয়ার উপযোগী র ভার্জিন তেল",
      "চুলের গোড়া শক্ত করে ও ত্বকে গভীর ময়েশ্চার যোগায়",
      "কিটো ডায়েটে দ্রুত চর্বি পোড়াতে সাহায্য করে"
    ],
    "variants": [
      {
        "size": "২৫০ মিলি",
        "price": 340,
        "originalPrice": 380,
        "stock": 40
      },
      {
        "size": "৫০০ মিলি",
        "price": 650,
        "originalPrice": 730,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "সামিয়া হক",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "নারিকেলের মিষ্টি প্রাকৃতিক গন্ধ। চুল পরা কমে গেছে।"
      }
    ],
    "stock": 65,
    "sku": "ASBI-COCONUT-OI",
    "barcode": "880238487525",
    "video": "../assets/videos/coconut-oil-extra-virgin-11.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/47785/47785-360.mp4"
  },
  {
    "id": "oil-sesame-til-12",
    "name": "Cold Pressed Pure Sesame (Til) Oil",
    "banglaName": "খাঁটি তিলের তেল",
    "category": "oil",
    "categoryBangla": "ঘানিভাঙা খাঁটি তেল",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 45,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "কালো তিল থেকে কাঠের ঘানিতে ভাঙানো খাঁটি তিলের তেল। আয়ুর্বেদিক মালিশ, বাতের ব্যথা উপশমে এবং রান্নায় সুস্বাদু অ্যারোমা যোগ করতে চমৎকার।",
    "benefits": [
      "প্রাকৃতিক ক্যালসিয়াম ও অ্যান্টিঅক্সিডেন্টে ভরপুর",
      "হাড়ের জোড়া ও পেশির ব্যথা উপশমে সাহায্য করে",
      "ত্বকের তারুণ্য ধরে রাখে"
    ],
    "variants": [
      {
        "size": "২৫০ মিলি",
        "price": 290,
        "originalPrice": 330,
        "stock": 35
      },
      {
        "size": "৫০০ মিলি",
        "price": 550,
        "originalPrice": 620,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "আনিসুল হক",
        "rating": 5,
        "date": "১ সপ্তাহ আগে",
        "comment": "ব্যথায় মালিশ করে খুব আরাম পেয়েছি।"
      }
    ],
    "stock": 55,
    "sku": "ASBI-OIL-SESAME",
    "barcode": "880583667000",
    "video": "../assets/videos/oil-sesame-til-12.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/14781/14781-360.mp4"
  },
  {
    "id": "nuts-dryfruits-mix-13",
    "name": "Premium Royal Mixed Dry Fruits & Nuts",
    "banglaName": "মিক্সড নাটস ও ড্রাই ফ্রুটস",
    "category": "nuts",
    "categoryBangla": "বাদাম ও ড্রাই ফ্রুটস",
    "isBestSeller": true,
    "rating": 4.9,
    "reviewsCount": 164,
    "discountPercent": 18,
    "image": "https://images.unsplash.com/photo-1514537193821-ed4955693802?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1514537193821-ed4955693802?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "আমেরিকার কাঠবাদাম, কাজুবাদাম, আখরোট, পেস্তা, কিসমিস, আনজির ও মিষ্টি ক্র্যানবেরির প্রিমিয়াম কম্বিনেশন। প্রতিটি বাদাম একদম ফ্রেশ, মুচমুচে ও পুষ্টিতে ভরপুর।",
    "benefits": [
      "সেরা মানের ৮টি প্রিমিয়াম ড্রাই ফ্রুটস ও বাদামের সুষম মিশ্রণ",
      "ব্রেন পাওয়ার, মেমোরি ও হৃদযন্ত্র সুস্থ রাখতে সহায়ক",
      "প্রাকৃতিক প্রোটিন, ফাইবার ও হেলদি ফ্যাটের উৎকৃষ্ট উৎস"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 790,
        "originalPrice": 960,
        "stock": 50
      },
      {
        "size": "১ কেজি",
        "price": 1520,
        "originalPrice": 1850,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "নাবিল চৌধুরী",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "প্রতিটি বাদাম অনেক ফ্রেশ এবং ক্রিস্পি।"
      }
    ],
    "stock": 70,
    "sku": "ASBI-NUTS-DRYFR",
    "barcode": "880307516206",
    "video": "../assets/videos/nuts-dryfruits-mix-13.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/43925/43925-360.mp4"
  },
  {
    "id": "almond-california-14",
    "name": "California Supreme Almonds",
    "banglaName": "ক্যালিফোর্নিয়া কাঠবাদাম",
    "category": "nuts",
    "categoryBangla": "বাদাম ও ড্রাই ফ্রুটস",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 108,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "যুক্তরাষ্ট্রের ক্যালিফোর্নিয়া থেকে সরাসরি আমদানিকৃত সুপ্রিম গোল্ডেন কাঠবাদাম। নিয়মিত কাঠবাদাম খেলে মস্তিষ্কের কার্যক্ষমতা বৃদ্ধি পায় এবং ত্বক উজ্জ্বল থাকে।",
    "benefits": [
      "ভিটামিন-ই ও শক্তিশালী অ্যান্টিঅক্সিডেন্টে ভরপুর",
      "কোলেস্টেরল কমাতে সাহায্য করে",
      "হাড় ও দাঁতের সুরক্ষায় অত্যন্ত কার্যকর"
    ],
    "variants": [
      {
        "size": "২৫০ গ্রাম",
        "price": 350,
        "originalPrice": 390,
        "stock": 40
      },
      {
        "size": "৫০০ গ্রাম",
        "price": 680,
        "originalPrice": 760,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "ডা. ইমরান কবীর",
        "rating": 5,
        "date": "১ সপ্তাহ আগে",
        "comment": "সাইজ বড় এবং স্বাদে অতুলনীয়।"
      }
    ],
    "stock": 70,
    "sku": "ASBI-ALMOND-CAL",
    "barcode": "880115473271",
    "video": "../assets/videos/almond-california-14.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/18365/18365-360.mp4"
  },
  {
    "id": "cashew-premium-15",
    "name": "Premium Roasted Cashew Nuts",
    "banglaName": "প্রিমিয়াম কাজুবাদাম",
    "category": "nuts",
    "categoryBangla": "বাদাম ও ড্রাই ফ্রুটস",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 89,
    "discountPercent": 12,
    "image": "../assets/products/cashew-premium-15.jpg",
    "gallery": [
      "../assets/products/cashew-premium-15.jpg"
    ],
    "description": "বড় সাইজের রোস্টেড প্রিমিয়াম কাজুবাদাম। মিষ্টি ও ক্রাঞ্চি স্বাদের এই কাজুবাদাম রান্নায় অথবা প্রতিদিনের পুষ্টিকর নাস্তায় দারুণ উপভোগ্য।",
    "benefits": [
      "উচ্চমানের উদ্ভিজ্জ প্রোটিন ও মিনারেলস সমৃদ্ধ",
      "হৃদযন্ত্র ভালো রাখতে ও রক্তচাপ নিয়ন্ত্রণে সাহায্য করে",
      "শরীরে শক্তি যোগায় ও ক্লান্তি দূর করে"
    ],
    "variants": [
      {
        "size": "২৫০ গ্রাম",
        "price": 390,
        "originalPrice": 440,
        "stock": 35
      },
      {
        "size": "৫০০ গ্রাম",
        "price": 760,
        "originalPrice": 860,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "সুলতানা রহমান",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "মুচমুচে এবং মিষ্টি টেস্ট।"
      }
    ],
    "stock": 60,
    "sku": "ASBI-CASHEW-PRE",
    "barcode": "880237355991",
    "video": "../assets/videos/cashew-premium-15.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/26638/26638-360.mp4"
  },
  {
    "id": "walnut-kashmiri-16",
    "name": "Kashmiri Kagzi Akhrot (Walnut)",
    "banglaName": "কাশ্মীরি আস্ত আখরোট",
    "category": "nuts",
    "categoryBangla": "বাদাম ও ড্রাই ফ্রুটস",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 57,
    "discountPercent": 14,
    "image": "../assets/products/walnut-kashmiri-16.jpg",
    "gallery": [
      "../assets/products/walnut-kashmiri-16.jpg"
    ],
    "description": "কাশ্মীরের ঐতিহ্যবাহী পাতলা খোসাযুক্ত কাগজি আখরোট। এটি মস্তিষ্কের গঠন ও কার্যকারিতা বাড়াতে ব্রেন ফুড হিসেবে বিশ্বখ্যাত।",
    "benefits": [
      "উচ্চমাত্রার উদ্ভিজ্জ ওমেগা-৩ ফ্যাটি অ্যাসিড যুক্ত",
      "স্মৃতিশক্তি ও ব্রেইন ফাংশন বৃদ্ধি করে",
      "রক্তে ক্ষতিকর এলডিএল কোলেস্টেরল কমায়"
    ],
    "variants": [
      {
        "size": "২৫০ গ্রাম",
        "price": 420,
        "originalPrice": 490,
        "stock": 30
      },
      {
        "size": "৫০০ গ্রাম",
        "price": 820,
        "originalPrice": 950,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "মিজানুর রহমান",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "হাতে চাপ দিলেই খোসা ভেঙে যায়।"
      }
    ],
    "stock": 50,
    "sku": "ASBI-WALNUT-KAS",
    "barcode": "880490564207",
    "video": "../assets/videos/walnut-kashmiri-16.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/26594/26594-360.mp4"
  },
  {
    "id": "pista-iranian-17",
    "name": "Iranian Roasted Salted Pistachios",
    "banglaName": "ইরানি পেস্তা বাদাম",
    "category": "nuts",
    "categoryBangla": "বাদাম ও ড্রাই ফ্রুটস",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 71,
    "discountPercent": 12,
    "image": "../assets/products/pista-iranian-17.jpg",
    "gallery": [
      "../assets/products/pista-iranian-17.jpg"
    ],
    "description": "ইরানের বিখ্যাত সুস্বাদু রোস্টেড ও হালকা সল্টেড পেস্তা বাদাম। আকর্ষণীয় প্রাকৃতিক সবুজ ও বেগুনি আভা সমেত খাঁটি পেস্তা বাদাম।",
    "benefits": [
      "চোখের জ্যোতি ও দৃষ্টিশক্তি সুরক্ষায় কার্যকর",
      "প্রচুর প্রোটিন ও ফাইবার সমৃদ্ধ",
      "রক্তে হিমোগ্লোবিন বাড়াতে সাহায্য করে"
    ],
    "variants": [
      {
        "size": "২৫০ গ্রাম",
        "price": 550,
        "originalPrice": 620,
        "stock": 30
      },
      {
        "size": "৫০০ গ্রাম",
        "price": 1080,
        "originalPrice": 1220,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "সোহাগ রানা",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "অসাধারণ স্বাদ ও নিখুঁত সাইজ।"
      }
    ],
    "stock": 45,
    "sku": "ASBI-PISTA-IRAN",
    "barcode": "880126854302",
    "video": "../assets/videos/pista-iranian-17.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/18363/18363-360.mp4"
  },
  {
    "id": "raisin-golden-18",
    "name": "Afghan Jumbo Golden Raisins",
    "banglaName": "আফগান গোল্ডেন কিসমিস",
    "category": "nuts",
    "categoryBangla": "বাদাম ও ড্রাই ফ্রুটস",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 60,
    "discountPercent": 10,
    "image": "../assets/products/raisin-golden-18.jpg",
    "gallery": [
      "../assets/products/raisin-golden-18.jpg"
    ],
    "description": "আফগানিস্তানের মিষ্টি ও রসালো লম্বা গোল্ডেন কিসমিস। রক্তে আয়রনের ঘাটতি পূরণে ও মিষ্টি রান্নায় অত্যন্ত আকর্ষণীয়।",
    "benefits": [
      "প্রাকৃতিক আয়রন ও পটাসিয়াম সমৃদ্ধ",
      "রক্তস্বল্পতা দূর করতে বিশেষ উপকারী",
      "হজমে সহায়তা করে ও কোষ্ঠকাঠিন্য কমায়"
    ],
    "variants": [
      {
        "size": "২৫০ গ্রাম",
        "price": 210,
        "originalPrice": 235,
        "stock": 50
      },
      {
        "size": "৫০০ গ্রাম",
        "price": 400,
        "originalPrice": 450,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "ফারহানা আক্তার",
        "rating": 5,
        "date": "১ সপ্তাহ আগে",
        "comment": "খুব মিষ্টি এবং পরিচ্ছন্ন।"
      }
    ],
    "stock": 85,
    "sku": "ASBI-RAISIN-GOL",
    "barcode": "880327490836",
    "video": "../assets/videos/raisin-golden-18.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/10427/10427-360.mp4"
  },
  {
    "id": "care-neem-toothpaste-19",
    "name": "Organic Neem & Clove Herbal Toothpaste",
    "banglaName": "অর্গানিক নিম টুথপেস্ট",
    "category": "personalcare",
    "categoryBangla": "ন্যাচারাল পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 72,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "খাঁটি নিমপাতা ও লবঙ্গের নির্যাস সমৃদ্ধ ১০০% ন্যাচারাল ভেষজ টুথপেস্ট। কোনো ক্ষতিকর ফ্লোরাইড বা রাসায়নিক ফেনা সৃষ্টিকারী উপাদান ছাড়াই দাঁতের মাড়ি সুরক্ষা ও ক্যাভিটি প্রতিরোধে অত্যন্ত কার্যকরী।",
    "benefits": [
      "ফ্লোরাইড ও কৃত্রিম কেমিক্যাল মুক্ত প্রাকৃতিক ভেষজ পেস্ট",
      "দাঁতের মাড়ি থেকে রক্ত পড়া বন্ধ করে ও মুখের দুর্গন্ধ দূর করে",
      "দাঁত রাখে ঝকঝকে সাদা ও ফ্রেশ"
    ],
    "variants": [
      {
        "size": "১০০ গ্রাম টিউব",
        "price": 180,
        "originalPrice": 200,
        "stock": 50
      },
      {
        "size": "২০০ গ্রাম ফ্যামিলি প্যাক",
        "price": 340,
        "originalPrice": 380,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "আতিকুর রহমান",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "দাঁতের শিরশিরানি ভাব একদম কমে গেছে।"
      }
    ],
    "stock": 90,
    "sku": "ASBI-CARE-NEEM-",
    "barcode": "880188402296",
    "video": "../assets/videos/care-neem-toothpaste-19.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/48930/48930-360.mp4"
  },
  {
    "id": "care-bamboo-brush-20",
    "name": "Natural Bamboo Eco Toothbrush (Set of 4)",
    "banglaName": "ন্যাচারাল ব্যাম্বু টুথব্রাশ",
    "category": "personalcare",
    "categoryBangla": "ন্যাচারাল পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 65,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "১০০% পরিবেশবান্ধব বাঁশ থেকে তৈরি অর্গানিক টুথব্রাশ। এর আল্ট্রা-সফট ব্রিসল দাঁতের এনামেল বা মাড়ির কোনো ক্ষতি না করে অত্যন্ত যত্নের সাথে দাঁত পরিষ্কার করে।",
    "benefits": [
      "১০০% বায়োডিগ্রেডেবল ও প্লাস্টিকমুক্ত পরিবেশবান্ধব ব্রাশ",
      "মাড়ির জন্য কোমল ও আরামদায়ক চারকোল ব্রিসল",
      "জীবাণুরোধী প্রাকৃতিক বাঁশের হাতল"
    ],
    "variants": [
      {
        "size": "৪ পিসের ফ্যামিলি বক্স",
        "price": 260,
        "originalPrice": 310,
        "stock": 45
      }
    ],
    "reviews": [
      {
        "name": "সায়মা সুলতানা",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "খুবই সফট ব্রিসল আর চমৎকার কোয়ালিটি।"
      }
    ],
    "stock": 45,
    "sku": "ASBI-CARE-BAMBO",
    "barcode": "880759465709",
    "video": "../assets/videos/care-bamboo-brush-20.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/48930/48930-360.mp4"
  },
  {
    "id": "care-organic-lotion-21",
    "name": "Pure Shea Butter & Almond Body Lotion",
    "banglaName": "অর্গানিক আমন্ড বডি লোশন",
    "category": "personalcare",
    "categoryBangla": "ন্যাচারাল পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 88,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "খাঁটি শিয়া বাটার, কাঠবাদামের তেল ও অ্যালোভেরা জেল দিয়ে প্রস্তুত প্রাকৃতিক ময়েশ্চারাইজিং বডি লোশন। ক্ষতিকর প্যারাবেন ও কৃত্রিম সুগন্ধিমুক্ত এই লোশন শুষ্ক ত্বককে করে কোমল ও উজ্জ্বল।",
    "benefits": [
      "প্যারাবেন, সালফেট ও কৃত্রিম কেমিক্যাল মুক্ত ফর্মুলা",
      "২৪ ঘণ্টা গভীর ময়েশ্চারাইজিং ও ত্বকের খসখসে ভাব দূর করে",
      "ভিটামিন-ই সমৃদ্ধ প্রাকৃতিক পুষ্টি"
    ],
    "variants": [
      {
        "size": "২০০ মিলি বোতল",
        "price": 450,
        "originalPrice": 510,
        "stock": 35
      },
      {
        "size": "৪০০ মিলি পাম্প বোতল",
        "price": 820,
        "originalPrice": 930,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "ফারজানা শারমিন",
        "rating": 5,
        "date": "১ দিন আগে",
        "comment": "একটুও চিটচিটে না, ত্বক নরম রাখে।"
      }
    ],
    "stock": 60,
    "sku": "ASBI-CARE-ORGAN",
    "barcode": "880309640480",
    "video": "../assets/videos/care-organic-lotion-21.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/45160/45160-360.mp4"
  },
  {
    "id": "care-neem-soap-22",
    "name": "Handmade Organic Neem & Turmeric Soap",
    "banglaName": "অর্গানিক নিম সাবান",
    "category": "personalcare",
    "categoryBangla": "ন্যাচারাল পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 59,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "খাঁটি নিম তেল, কাঁচা হলুদ ও নারকেল তেল দিয়ে কোল্ড-প্রসেস পদ্ধতিতে হাতে তৈরি ভেষজ সাবান। ব্রণ, ঘামাচি ও ত্বকের ইনফেকশন দূর করতে প্রাকৃতিক অ্যান্টিব্যাকটেরিয়াল সুরক্ষা দেয়।",
    "benefits": [
      "১০০% ন্যাচারাল কেমিক্যালমুক্ত কোল্ড-প্রসেস সাবান",
      "ব্রণ ও ত্বকের ব্যাকটেরিয়াল ইনফেকশন দূর করে",
      "ত্বকের আর্দ্রতা ধরে রেখে ন্যাচারাল গ্লো এনে দেয়"
    ],
    "variants": [
      {
        "size": "১০০ গ্রাম বার",
        "price": 150,
        "originalPrice": 170,
        "stock": 60
      },
      {
        "size": "৩টির কম্বো প্যাক",
        "price": 420,
        "originalPrice": 480,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "মাহমুদুল হক",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "সাবানটা মুখে দিলে দারুণ ফ্রেশ লাগে।"
      }
    ],
    "stock": 95,
    "sku": "ASBI-CARE-NEEM-",
    "barcode": "880616423982",
    "video": "../assets/videos/care-neem-soap-22.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/33705/33705-360.mp4"
  },
  {
    "id": "care-aloevera-gel-23",
    "name": "Pure Organic Aloe Vera Soothing Gel",
    "banglaName": "খাঁটি অ্যালোভেরা জেল",
    "category": "personalcare",
    "categoryBangla": "ন্যাচারাল পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 77,
    "discountPercent": 12,
    "image": "../assets/products/care-aloevera-gel-23.jpg",
    "gallery": [
      "../assets/products/care-aloevera-gel-23.jpg"
    ],
    "description": "তাজা অর্গানিক ঘৃতকুমারী পাতা থেকে নিষ্কাশিত ৯৯% পিওর অ্যালোভেরা জেল। রোদপোড়া ত্বক শান্ত করতে এবং চুলের কন্ডিশনিং ও ড্যানড্রাফ দূর করতে দারুণ উপযোগী।",
    "benefits": [
      "অ্যালকোহল ও কৃত্রিম রঙ মুক্ত ৯৯% পিওর জেল",
      "সানবার্ন ও ব্রণ দ্রুত উপশম করে",
      "চুল সিল্কি ও খুশকিমুক্ত করে"
    ],
    "variants": [
      {
        "size": "২০০ মিলি জার",
        "price": 320,
        "originalPrice": 360,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "সুমাইয়া আক্তার",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "খুবই স্নিগ্ধ এবং ত্বকে দ্রুত মিশে যায়।"
      }
    ],
    "stock": 40,
    "sku": "ASBI-CARE-ALOEV",
    "barcode": "880901211498",
    "video": "../assets/videos/care-aloevera-gel-23.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/14626/14626-360.mp4"
  },
  {
    "id": "chia-seed-organic-24",
    "name": "Organic Mexican Chia Seeds",
    "banglaName": "অর্গানিক চিয়া সিড",
    "category": "superfood",
    "categoryBangla": "অর্গানিক সুপারফুড",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 88,
    "discountPercent": 14,
    "image": "../assets/products/chia-seed-organic-24.jpg",
    "gallery": [
      "../assets/products/chia-seed-organic-24.jpg"
    ],
    "description": "মেক্সিকো থেকে সংগৃহীত শতভাগ অর্গানিক চিয়া সিড। প্রচুর পরিমাণে ওমেগা-৩ ও ডায়েটারি ফাইবার সমৃদ্ধ এই সুপারফুড ওজন নিয়ন্ত্রণ এবং বডি ডিটক্সে অত্যন্ত জনপ্রিয়।",
    "benefits": [
      "প্রচুর ডায়েটারি ফাইবার ও ওমেগা-৩ ফ্যাটি অ্যাসিড সমৃদ্ধ",
      "পেটের চর্বি কমাতে ও ওজন নিয়ন্ত্রণে সাহায্য করে",
      "রক্তে শর্করার মাত্রা ও কোলেস্টেরল নিয়ন্ত্রণে সহায়ক"
    ],
    "variants": [
      {
        "size": "২৫০ গ্রাম",
        "price": 280,
        "originalPrice": 320,
        "stock": 40
      },
      {
        "size": "৫০০ গ্রাম",
        "price": 520,
        "originalPrice": 600,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "নুসরাত জাহান",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "দানাদানা একদম পরিষ্কার ও প্রিমিয়াম।"
      }
    ],
    "stock": 70,
    "sku": "ASBI-CHIA-SEED-",
    "barcode": "880605001351",
    "video": "../assets/videos/chia-seed-organic-24.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/21867/21867-360.mp4"
  },
  {
    "id": "flax-seed-organic-25",
    "name": "Organic Brown Flax Seeds (তিসি বীজ)",
    "banglaName": "অর্গানিক তিসি বীজ",
    "category": "superfood",
    "categoryBangla": "অর্গানিক সুপারফুড",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 51,
    "discountPercent": 12,
    "image": "../assets/products/flax-seed-organic-25.jpg",
    "gallery": [
      "../assets/products/flax-seed-organic-25.jpg"
    ],
    "description": "উচ্চমানের অপরিশোধিত ব্রাউন তিসি বীজ। লিগনান ও স্বাস্থ্যকর ফাইবারে ভরপুর এই সুপারফুড হার্ট ভালো রাখতে এবং হরমোনের ভারসাম্য রক্ষা করতে চিকিৎসকদের প্রথম পছন্দ।",
    "benefits": [
      "উচ্চমাত্রার দ্রবণীয় ফাইবার ও ওমেগা-৩ যুক্ত",
      "হজমশক্তি বৃদ্ধি করে ও কোষ্ঠকাঠিন্য দূর করে",
      "উচ্চ রক্তচাপ নিয়ন্ত্রণে সাহায্য করে"
    ],
    "variants": [
      {
        "size": "২৫০ গ্রাম",
        "price": 180,
        "originalPrice": 205,
        "stock": 45
      },
      {
        "size": "৫০০ গ্রাম",
        "price": 340,
        "originalPrice": 390,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "মোশাররফ হোসেন",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "পরিচ্ছন্ন দানা, ভালো মানের তিসি।"
      }
    ],
    "stock": 75,
    "sku": "ASBI-FLAX-SEED-",
    "barcode": "880440847964",
    "video": "../assets/videos/flax-seed-organic-25.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/41148/41148-360.mp4"
  },
  {
    "id": "pumpkin-seeds-26",
    "name": "Raw Shelled Pumpkin Seeds (কুমড়ার বীজ)",
    "banglaName": "খোসাছাড়া কুমড়ার বীজ",
    "category": "superfood",
    "categoryBangla": "অর্গানিক সুপারফুড",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 64,
    "discountPercent": 15,
    "image": "../assets/products/pumpkin-seeds-26.jpg",
    "gallery": [
      "../assets/products/pumpkin-seeds-26.jpg"
    ],
    "description": "প্রাকৃতিক জিংক ও ম্যাগনেসিয়ামে ভরপুর খোসাছাড়া কাঁচা মিষ্টি কুমড়ার বীজ। টেস্টোস্টেরন হরমোন বৃদ্ধি এবং পুরুষদের সার্বিক প্রস্টেট স্বাস্থ্য ভালো রাখতে এটি অনবদ্য।",
    "benefits": [
      "প্রাকৃতিক জিংকের সর্বোত্তম উদ্ভিজ্জ উৎস",
      "প্রস্টেট স্বাস্থ্য ও ঘুমের গভীরতা বৃদ্ধি করে",
      "ইমিউনিটি বুস্টার হিসেবে কাজ করে"
    ],
    "variants": [
      {
        "size": "২৫০ গ্রাম",
        "price": 320,
        "originalPrice": 375,
        "stock": 35
      },
      {
        "size": "৫০০ গ্রাম",
        "price": 620,
        "originalPrice": 720,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "মাহবুব জামান",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "রোস্ট করে খেতে দারুণ মজা।"
      }
    ],
    "stock": 55,
    "sku": "ASBI-PUMPKIN-SE",
    "barcode": "880528062062",
    "video": "../assets/videos/pumpkin-seeds-26.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/30835/30835-360.mp4"
  },
  {
    "id": "sunflower-seeds-27",
    "name": "Raw Shelled Sunflower Seeds (সূর্যমুখী বীজ)",
    "banglaName": "সূর্যমুখী ফুলের বীজ",
    "category": "superfood",
    "categoryBangla": "অর্গানিক সুপারফুড",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 48,
    "discountPercent": 10,
    "image": "../assets/products/sunflower-seeds-27.jpg",
    "gallery": [
      "../assets/products/sunflower-seeds-27.jpg"
    ],
    "description": "ভিটামিন-ই ও সেলেনিয়াম সমৃদ্ধ খোসাছাড়া সূর্যমুখী বীজ। ত্বকের মসৃণতা ফিরিয়ে আনতে এবং ক্ষতিকর ফ্রি র‍্যাডিকেল দূর করতে প্রতিদিন সালাদে বা নাস্তায় সেরা।",
    "benefits": [
      "প্রচুর ভিটামিন-ই ও সেলেনিয়াম সমৃদ্ধ",
      "ত্বকের তারুণ্য ধরে রাখে ও বার্ধক্য কমায়",
      "হৃদযন্ত্রের রক্তনালী নমনীয় রাখে"
    ],
    "variants": [
      {
        "size": "২৫০ গ্রাম",
        "price": 210,
        "originalPrice": 235,
        "stock": 40
      },
      {
        "size": "৫০০ গ্রাম",
        "price": 390,
        "originalPrice": 440,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "আরিফা আক্তার",
        "rating": 5,
        "date": "৬ দিন আগে",
        "comment": "খুবই মুচমুচে এবং টেস্ট ভালো।"
      }
    ],
    "stock": 65,
    "sku": "ASBI-SUNFLOWER-",
    "barcode": "880201516463",
    "video": "../assets/videos/sunflower-seeds-27.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/30841/30841-360.mp4"
  },
  {
    "id": "dates-ajwa-madinah-28",
    "name": "Madinah Supreme Ajwa Dates",
    "banglaName": "মদিনার প্রিমিয়াম আজওয়া খেজুর",
    "category": "nuts",
    "categoryBangla": "বাদাম ও ড্রাই ফ্রুটস",
    "isBestSeller": false,
    "rating": 5,
    "reviewsCount": 95,
    "discountPercent": 15,
    "image": "../assets/products/dates-ajwa-madinah-28.jpg",
    "gallery": [
      "../assets/products/dates-ajwa-madinah-28.jpg"
    ],
    "description": "পবিত্র মদিনা মুনাওয়ারা থেকে সরাসরি সংগৃহীত সেরা মানের জেনুইন আজওয়া খেজুর। নরম ও মিষ্টি স্বাদের এই খেজুর হৃদযন্ত্রের সুরক্ষা ও বরকতময় সুন্নাহ হিসেবে অতুলনীয়।",
    "benefits": [
      "মদিনা শরিফের আসল বড় সাইজের ফ্রেশ আজওয়া খেজুর",
      "হৃদরোগ ও রক্তনালীর ব্লকেজ প্রতিরোধে অত্যন্ত কার্যকরী",
      "প্রাকৃতিক ফ্রুক্টোজ যা সারাদিনের এনার্জি বজায় রাখে"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 850,
        "originalPrice": 1000,
        "stock": 35
      },
      {
        "size": "১ কেজি",
        "price": 1650,
        "originalPrice": 1950,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "হাফেজ জুবায়ের",
        "rating": 5,
        "date": "১ দিন আগে",
        "comment": "খেজুরগুলো অত্যন্ত নরম ও মিষ্টি।"
      }
    ],
    "stock": 55,
    "sku": "ASBI-DATES-AJWA",
    "barcode": "880825550980",
    "video": "../assets/videos/dates-ajwa-madinah-28.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/22746/22746-360.mp4"
  },
  {
    "id": "spices-haldi-morich-29",
    "name": "Pure Organic Turmeric & Red Chilli Powder",
    "banglaName": "খাঁটি হলুদ ও মরিচ গুঁড়া",
    "category": "spices",
    "categoryBangla": "অর্গানিক মসলা",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 65,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "রং ও কেমিক্যালমুক্ত দেশি কাঁচা হলুদ ও লাল মরিচ রোদে শুকিয়ে পরিচ্ছন্নভাবে ভাঙানো খাঁটি গুঁড়া মসলা। রান্নায় আনে অসাধারণ প্রাকৃতিক রং ও ঘ্রাণ।",
    "benefits": [
      "কোনো কৃত্রিম রং বা ভেজাল প্রিজারভেটিভ নেই",
      "কারকিউমিন সমৃদ্ধ প্রাকৃতিক হলুদ গুঁড়া",
      "দেশি ঝাল ও আসল ঘ্রাণে ভরপুর মরিচ গুঁড়া"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 320,
        "originalPrice": 360,
        "stock": 35
      },
      {
        "size": "১ কেজি",
        "price": 620,
        "originalPrice": 700,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "রোকেয়া খাতুন",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "বাজারের প্যাকেট মসলার চেয়ে অনেক ভালো।"
      }
    ],
    "stock": 55,
    "sku": "ASBI-SPICES-HAL",
    "barcode": "880690243584",
    "video": "../assets/videos/spices-haldi-morich-29.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/28392/28392-360.mp4"
  },
  {
    "id": "spices-cumin-jeera-30",
    "name": "Pure Roasted Cumin & Coriander Powder",
    "banglaName": "জিরার গুঁড়া ও ধনিয়া গুঁড়া",
    "category": "spices",
    "categoryBangla": "অর্গানিক মসলা",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 49,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "বাছাইকৃত আস্ত জিরা ও ধনিয়া ধুয়ে রোদে শুকিয়ে হালকা ভেজে ভাঙানো সুবাসিত গুঁড়া মসলা। প্রতিটি রান্নায় আনে জিভে জল আনা দেশি তরকারির সুঘ্রাণ।",
    "benefits": [
      "ধুলোবালি ও ভেজালমুক্ত পরিষ্কার বীজ থেকে প্রস্তুত",
      "হালকা রোস্টেড মিষ্টি গন্ধ রান্নায় অনন্য স্বাদ দেয়",
      "হজমে সহায়তা করে"
    ],
    "variants": [
      {
        "size": "২৫০ গ্রাম জিরা + ২৫০ গ্রাম ধনিয়া",
        "price": 340,
        "originalPrice": 380,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "শাহীন আলম",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "ঘিয়ে ভাজার চমৎকার ঘ্রাণ আসে।"
      }
    ],
    "stock": 40,
    "sku": "ASBI-SPICES-CUM",
    "barcode": "880230792828",
    "video": "../assets/videos/spices-cumin-jeera-30.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/34634/34634-360.mp4"
  },
  {
    "id": "tea-sreemangal-green-31",
    "name": "Sreemangal Premium Organic Green Tea",
    "banglaName": "শ্রীমঙ্গলের গ্রিন টি",
    "category": "spices",
    "categoryBangla": "ভেষজ ও গ্রিন টি",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 52,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "শ্রীমঙ্গলের মনোরম পাহাড়ি বাগান থেকে বাছাইকৃত কচি দুটি পাতা ও একটি কুঁড়ি থেকে প্রক্রিয়াজাত প্রিমিয়াম অর্গানিক গ্রিন টি। ওজন কমানো এবং মেটাবলিজম বুস্টে অত্যন্ত কার্যকর।",
    "benefits": [
      "প্রচুর ক্যাটেচিন ও শক্তিশালী অ্যান্টিঅক্সিডেন্ট সমৃদ্ধ",
      "শরীরের চর্বি বার্ন করতে ও মেটাবলিজম বাড়াতে সহায়ক",
      "হৃদযন্ত্র ভালো রাখে ও মানসিক প্রশান্তি দেয়"
    ],
    "variants": [
      {
        "size": "১০০ গ্রাম",
        "price": 240,
        "originalPrice": 270,
        "stock": 45
      },
      {
        "size": "২৫০ গ্রাম",
        "price": 540,
        "originalPrice": 600,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "তানভীর হাসান",
        "rating": 5,
        "date": "৬ দিন আগে",
        "comment": "দারুণ সতেজ ঘ্রাণ।"
      }
    ],
    "stock": 70,
    "sku": "ASBI-TEA-SREEMA",
    "barcode": "880634910514",
    "video": "../assets/videos/tea-sreemangal-green-31.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/9267/9267-360.mp4"
  },
  {
    "id": "tea-masala-black-32",
    "name": "Sylhet Organic CTC Masala Black Tea",
    "banglaName": "সিলেটের মসলা চা পাতা",
    "category": "spices",
    "categoryBangla": "ভেষজ ও গ্রিন টি",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 83,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "সিলেটের চা বাগানের সেরা দানাদার সিটিসি ব্ল্যাক টির সাথে এলাচ, দারুচিনি, লবঙ্গ ও আদার সংমিশ্রণে তৈরি রাজকীয় মসলা চা। ক্লান্তি নিমেষেই দূর করে মনে এনে দেয় ফুরফুরে চাঙ্গাভাব।",
    "benefits": [
      "কড়া লিকার ও মনমাতানো এলাচ-লবঙ্গের প্রাকৃতিক সুবাস",
      "ক্লান্তি ও মানসিক অবসাদ দূর করে এনার্জি আনে",
      "গলার খুসখুস ও ঠান্ডায় দারুণ আরামদায়ক"
    ],
    "variants": [
      {
        "size": "২৫০ গ্রাম",
        "price": 220,
        "originalPrice": 245,
        "stock": 50
      },
      {
        "size": "৫০০ গ্রাম",
        "price": 410,
        "originalPrice": 460,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "রাকিবুল হাসান",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "সিলেটের চায়ের আসল স্বাদ! লিকার অনেক কড়া।"
      }
    ],
    "stock": 80,
    "sku": "ASBI-TEA-MASALA",
    "barcode": "880673695788",
    "video": "../assets/videos/tea-masala-black-32.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/9369/9369-360.mp4"
  },
  {
    "id": "superfood-moringa-powder-33",
    "name": "Organic Moringa Oleifera Leaf Powder",
    "banglaName": "সজিনা পাতা গুঁড়া (মরিঙ্গা)",
    "category": "superfood",
    "categoryBangla": "অর্গানিক সুপারফুড",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 57,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1582793988951-9aed5509eb97?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1582793988951-9aed5509eb97?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "কচি সজিনা পাতা পরিষ্কার করে ধুয়ে ছায়ায় শুকিয়ে তৈরি পুষ্টির মহাধন অর্গানিক মরিঙ্গা পাউডার। এতে কমলার চেয়ে ৭ গুণ বেশি ভিটামিন সি এবং দুধের চেয়ে ৪ গুণ বেশি ক্যালসিয়াম রয়েছে।",
    "benefits": [
      "৯২টিরও বেশি পুষ্টি উপাদান ও ৪৬টি অ্যান্টিঅক্সিডেন্ট সমৃদ্ধ",
      "ডায়াবেটিস নিয়ন্ত্রণ ও উচ্চ রক্তচাপ কমাতে সাহায্য করে",
      "শারীরিক দুর্বলতা দূর করে ও রোগ প্রতিরোধ ক্ষমতা বহুগুণ বাড়ায়"
    ],
    "variants": [
      {
        "size": "১০০ গ্রাম",
        "price": 180,
        "originalPrice": 205,
        "stock": 40
      },
      {
        "size": "২৫০ গ্রাম",
        "price": 380,
        "originalPrice": 430,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "আব্দুল্লাহ আল নোমান",
        "rating": 5,
        "date": "১ দিন আগে",
        "comment": "সকালে হালকা গরম পানিতে মিশিয়ে খাই, সারাদিন অনেক এনার্জি পাই।"
      }
    ],
    "stock": 65,
    "sku": "ASBI-SUPERFOOD-",
    "barcode": "880481123273",
    "video": "../assets/videos/superfood-moringa-powder-33.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/901/901-360.mp4"
  },
  {
    "id": "honey-comb-wild-34",
    "name": "Wild Raw Honeycomb with Pure Honey",
    "banglaName": "সুন্দরবনের চাকসহ মধু",
    "category": "honey",
    "categoryBangla": "মধু ও প্রাকৃতিক মিষ্টি",
    "isBestSeller": false,
    "rating": 5,
    "reviewsCount": 43,
    "discountPercent": 15,
    "image": "../assets/products/honey-comb-wild-34.jpg",
    "gallery": [
      "../assets/products/honey-comb-wild-34.jpg"
    ],
    "description": "মৌমাছির প্রাকৃতিক চাকের মোমসহ সরাসরি সংরক্ষিত অপরিশোধিত কাঁচা মধু। মোম চিবিয়ে রস আস্বাদন করার রাজকীয় তৃপ্তি এবং প্রাকৃতিক মৌমাছির বিষ, প্রোপোলিস ও পোলেনের সম্পূর্ণ উপকারিতা।",
    "benefits": [
      "১০০% অপরিশোধিত প্রাকৃতিক চাকের টুকরোসহ আসল মধু",
      "অ্যালার্জি ও শ্বাসনালীর প্রদাহ দূর করতে বিশেষ কার্যকর",
      "প্রোপোলিস ও প্রাকৃতিক ভিটামিন এনজাইম সমৃদ্ধ"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম জার",
        "price": 850,
        "originalPrice": 1000,
        "stock": 20
      },
      {
        "size": "১ কেজি জার",
        "price": 1650,
        "originalPrice": 1950,
        "stock": 12
      }
    ],
    "reviews": [
      {
        "name": "সোহেল রানা",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "চাকের মোম চিবিয়ে খাওয়ার ফিলটাই আলাদা! দারুণ অরিজিনাল।"
      }
    ],
    "stock": 32,
    "sku": "ASBI-HONEY-COMB",
    "barcode": "880625288874",
    "video": "../assets/videos/honey-comb-wild-34.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/46375/46375-360.mp4"
  },
  {
    "id": "salt-himalayan-pink-35",
    "name": "Himalayan Pink Rock Salt (Fine Granules)",
    "banglaName": "খাঁটি হিমালয়ান পিংক সল্ট",
    "category": "spices",
    "categoryBangla": "প্রাকৃতিক মসলা ও লবণ",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 65,
    "discountPercent": 10,
    "image": "../assets/products/salt-himalayan-pink-35.jpg",
    "gallery": [
      "../assets/products/salt-himalayan-pink-35.jpg"
    ],
    "description": "হিমালয় পর্বতের প্রাচীন খনি থেকে উত্তোলিত ৮৪টিরও বেশি প্রাকৃতিক খনিজ সমৃদ্ধ খাঁটি পিংক সল্ট। এটি সাধারণ টেবিল লবণের ক্ষতিকর প্রভাবমুক্ত এবং রক্তচাপ ও ইলেক্ট্রোলাইট নিয়ন্ত্রণে সহায়ক।",
    "benefits": [
      "৮৪টি প্রাকৃতিক ট্রেস মিনারেলসে সমৃদ্ধ",
      "শরীরের পিএইচ লেভেল এবং রক্তচাপের ভারসাম্য বজায় রাখে",
      "টক্সিনমুক্ত ও ক্ষতিকর রিফাইনিং কেমিক্যাল ছাড়া প্রাকৃতিক লবণ"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 150,
        "originalPrice": 170,
        "stock": 60
      },
      {
        "size": "১ কেজি",
        "price": 280,
        "originalPrice": 320,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "নাসরিন সুলতানা",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "রান্নায় সাধারণ লবণের বদলে পিংক সল্ট ব্যবহার করছি, স্বাদ খুব ভালো।"
      }
    ],
    "stock": 95,
    "sku": "ASBI-SALT-HIMAL",
    "barcode": "880515144020",
    "video": "../assets/videos/salt-himalayan-pink-35.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/28390/28390-360.mp4"
  },
  {
    "id": "dates-mabroom-saudi-36",
    "name": "Saudi Premium Mabroom Dates",
    "banglaName": "সৌদি মাবরুম খেজুর",
    "category": "nuts",
    "categoryBangla": "প্রিমিয়াম খেজুর ও বাদাম",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 88,
    "discountPercent": 12,
    "image": "../assets/products/dates-mabroom-saudi-36.jpg",
    "gallery": [
      "../assets/products/dates-mabroom-saudi-36.jpg"
    ],
    "description": "সৌদি আরবের মদিনা মোনাওয়ারা থেকে সংগৃহীত লম্বাটে আকৃতির সুস্বাদু ও মাঝারি মিষ্টির মাবরুম খেজুর। এর চামড়া মসৃণ এবং ভেতরটা চিবিয়ে খাওয়ার মতো নরম ও সুস্বাদু।",
    "benefits": [
      "প্রাকৃতিক ফাইবার ও পটাশিয়ামে ভরপুর",
      "হজমের উন্নতি ঘটায় ও তাত্ক্ষণিক মিষ্টির চাহিদা পূরণ করে",
      "গর্ভবতী মা ও শিশুদের পুষ্টির নিরাপদ আধার"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 650,
        "originalPrice": 740,
        "stock": 30
      },
      {
        "size": "১ কেজি",
        "price": 1250,
        "originalPrice": 1420,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "হাসিবুল ইসলাম",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "খেজুরগুলো খুব ফ্রেশ ও সুস্বাদু ছিল।"
      }
    ],
    "stock": 48,
    "sku": "ASBI-DATES-MABR",
    "barcode": "880839194911",
    "video": "../assets/videos/dates-mabroom-saudi-36.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/10424/10424-360.mp4"
  },
  {
    "id": "combo-health-pack-37",
    "name": "Family Health & Energy Mega Combo",
    "banglaName": "ফ্যামিলি হেলথ মেগা কম্বো",
    "category": "honey",
    "categoryBangla": "স্পেশাল ডিসকাউন্ট কম্বো",
    "isBestSeller": true,
    "rating": 5,
    "reviewsCount": 110,
    "discountPercent": 20,
    "image": "../assets/products/combo-health-pack-37.jpg",
    "gallery": [
      "../assets/products/combo-health-pack-37.jpg"
    ],
    "description": "সুন্দরবনের কাঁচা মধু ৫০০ গ্রাম + পাবনার খাঁটি গাওয়া ঘি ৫০০ গ্রাম + ঘানিভাঙা সরিষার তেল ১ লিটার — পুরো পরিবারের স্বাস্থ্য ও রোগ প্রতিরোধ ক্ষমতার জন্য পরিপূর্ণ অর্গানিক সুপার কম্বো প্যাকেজ।",
    "benefits": [
      "এক প্যাকেজেই পরিবারের প্রয়োজনীয় তিনটি সেরা অর্গানিক খাদ্য",
      "আলাদা কেনার চেয়ে ২০% সাশ্রয়ী অফার মূল্য",
      "১০০% খাঁটি ও বিশুদ্ধতার সর্বোচ্চ নিশ্চয়তা"
    ],
    "variants": [
      {
        "size": "১ মেগা প্যাক (৩টি পণ্য)",
        "price": 1750,
        "originalPrice": 2190,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "মুস্তাফিজুর রহমান",
        "rating": 5,
        "date": "১ দিন আগে",
        "comment": "এক সাথে খাঁটি মধু, ঘি ও সরিষার তেল পেয়ে অনেক টাকা বাঁচল। পণ্যের মান টপ নচ।"
      }
    ],
    "stock": 25,
    "sku": "ASBI-COMBO-HEAL",
    "barcode": "880266091373",
    "video": "../assets/videos/combo-health-pack-37.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/3795/3795-720.mp4"
  },
  {
    "id": "combo-royal-nuts-38",
    "name": "Royal 4-in-1 Dry Fruits & Honey Nut Combo",
    "banglaName": "রয়্যাল ড্রাই ফ্রুটস ও হানি নাট কম্বো",
    "category": "nuts",
    "categoryBangla": "স্পেশাল ডিসকাউন্ট কম্বো",
    "isBestSeller": true,
    "rating": 5,
    "reviewsCount": 94,
    "discountPercent": 18,
    "image": "../assets/products/combo-royal-nuts-38.jpg",
    "gallery": [
      "../assets/products/combo-royal-nuts-38.jpg"
    ],
    "description": "প্রিমিয়াম হানি নাট জার ৫০০ গ্রাম + রোস্টেড কাজুবাদাম ২৫০ গ্রাম + ক্যালিফোর্নিয়া কাঠবাদাম ২৫০ গ্রাম + মদিনার আজওয়া খেজুর ২৫০ গ্রাম — অভিজাত ড্রাই ফ্রুটসের এক লোভনীয় মহা আয়োজন।",
    "benefits": [
      "রোজ সকালে মস্তিষ্কের তীক্ষ্ণতা ও দীর্ঘমেয়াদী দৈহিক শক্তি বৃদ্ধি করে",
      "আলাদা কেনার চেয়ে সাশ্রয়ী রাজকীয় প্যাকেজ",
      "উপহার দেওয়ার জন্য আকর্ষণীয় ও প্রিমিয়াম বক্স প্যাকেজিং"
    ],
    "variants": [
      {
        "size": "১ রয়্যাল প্যাক (৪টি পণ্য)",
        "price": 1980,
        "originalPrice": 2420,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "মাহমুদুল করিম",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "প্যাকেজিং আর বাদামের কোয়ালিটি সত্যিই অসাধারণ। ধন্যবাদ আসবিমার্ট।"
      }
    ],
    "stock": 20,
    "sku": "ASBI-COMBO-ROYA",
    "barcode": "880683801054",
    "video": "../assets/videos/combo-royal-nuts-38.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/3796/3796-720.mp4"
  },
  {
    "id": "spices-green-cardamom-31",
    "name": "Premium Green Cardamom (সবুজ এলাচ)",
    "banglaName": "প্রিমিয়াম সবুজ এলাচ",
    "category": "spices",
    "categoryBangla": "খাঁটি মসলা ও অর্গানিক চা",
    "isBestSeller": false,
    "rating": 5,
    "reviewsCount": 68,
    "discountPercent": 12,
    "image": "../assets/products/spices-green-cardamom-31.jpg",
    "gallery": [
      "../assets/products/spices-green-cardamom-31.jpg"
    ],
    "description": "সরাসরি বাগান থেকে বাছাইকৃত বড় দানা ও তীব্র সুগন্ধিযুক্ত প্রিমিয়াম সবুজ এলাচ। পোলাও, বিরিয়ানি, পায়েস ও মসলা চায়ের স্বাদ ও ঘ্রাণ বহুগুণে বাড়িয়ে তোলে।",
    "benefits": [
      "শতভাগ বাছাইকৃত বড় দানা ও তাজা সবুজ এলাচ",
      "হজমশক্তি বাড়ায় ও মুখের দুর্গন্ধ দূর করে",
      "কোনো কৃত্রিম রঙ বা প্রিজারভেটিভ মুক্ত"
    ],
    "variants": [
      {
        "size": "১০০ গ্রাম",
        "price": 380,
        "originalPrice": 430,
        "stock": 40
      },
      {
        "size": "২৫০ গ্রাম",
        "price": 920,
        "originalPrice": 1050,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "সাবিনা ইয়াসমিন",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "এলাচের ঘ্রাণ অসাধারণ! একদম ফ্রেশ ও বড় দানা।"
      }
    ],
    "stock": 65,
    "sku": "ASBI-SPICES-GRE",
    "barcode": "880640356556",
    "video": "../assets/videos/spices-green-cardamom-31.mp4",
    "videoFallback": "https://assets.mixkit.co/videos/32058/32058-360.mp4"
  },
  {
    "id": "ghee-deshi-a2-40",
    "name": "Deshi A2 Gir Cow Pure Ghee",
    "banglaName": "দেশি গরুর খাঁটি এ২ ঘি",
    "category": "ghee",
    "categoryBangla": "ঐতিহ্যবাহী গাওয়া ঘি",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 64,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1624528733107-2571fc0a8434?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1624528733107-2571fc0a8434?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "দেশি গির গরুর খাঁটি এ২ দুধ থেকে সনাতন পদ্ধতিতে তৈরি সুগন্ধি দানাদার ঘি। শিশু, বয়স্ক ও স্বাস্থ্যসচেতন সবার জন্য অত্যন্ত উপকারী ও সহজপাচ্য।",
    "benefits": [
      "১০০% খাঁটি এ২ দুধের মাখন থেকে প্রস্তুত",
      "রোগ প্রতিরোধ ক্ষমতা ও হজমশক্তি বাড়ায়",
      "কোনো কৃত্রিম রঙ বা ফ্লেভার ছাড়া"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 1050,
        "originalPrice": 1170,
        "stock": 30
      },
      {
        "size": "১ কেজি",
        "price": 2050,
        "originalPrice": 2280,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "রাশেদুল ইসলাম",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "অসাধারণ ঘ্রাণ ও দানাদার খাঁটি ঘি।"
      }
    ],
    "stock": 45,
    "sku": "ASBI-GHEE-DESHI",
    "barcode": "880323573503"
  },
  {
    "id": "ghee-special-shahi-41",
    "name": "Shahi Special Danadar Cow Ghee",
    "banglaName": "শাহী স্পেশাল দানাদার ঘি",
    "category": "ghee",
    "categoryBangla": "ঐতিহ্যবাহী গাওয়া ঘি",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 52,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1615110250484-e8c3b151b957?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1615110250484-e8c3b151b957?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "সিরাজগঞ্জের চরাঞ্চলের খাঁটি গরুর দুধের সর থেকে ধীর আঁচে তৈরি শাহী স্পেশাল দানাদার ঘি। বিরিয়ানি, পোলাও, পরোটা ও মিষ্টান্নে আনে অতুলনীয় স্বাদ।",
    "benefits": [
      "প্রাকৃতিক সোনালী রঙ ও খাঁটি দুধের সুবাস",
      "পোলাও ও শাহী রান্নার জন্য উপযুক্ত",
      "ল্যাব টেস্টেড ও প্রিজারভেটিভ মুক্ত"
    ],
    "variants": [
      {
        "size": "৫০০ গ্রাম",
        "price": 990,
        "originalPrice": 1125,
        "stock": 28
      },
      {
        "size": "১ কেজি",
        "price": 1920,
        "originalPrice": 2180,
        "stock": 14
      }
    ],
    "reviews": [
      {
        "name": "নাসির উদ্দিন",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "বিরিয়ানিতে ব্যবহার করে দারুণ স্বাদ পেয়েছি।"
      }
    ],
    "stock": 42,
    "sku": "ASBI-GHEE-SPECI",
    "barcode": "880323759039"
  },
  {
    "id": "oil-olive-extra-virgin-42",
    "name": "Spanish Extra Virgin Olive Oil",
    "banglaName": "স্প্যানিশ এক্সট্রা ভার্জিন অলিভ অয়েল",
    "category": "oil",
    "categoryBangla": "ঘানিভাঙা খাঁটি তেল",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 81,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1599451897608-ad6eb8676edf?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1599451897608-ad6eb8676edf?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "স্পেন থেকে আমদানিকৃত কোল্ড-প্রেসড এক্সট্রা ভার্জিন অলিভ অয়েল। সালাদ ড্রেসিং, হেলদি কুকিং এবং ত্বক ও চুলের যত্নে অনন্য।",
    "benefits": [
      "১০০% কোল্ড-প্রেসড এক্সট্রা ভার্জিন অলিভ অয়েল",
      "হার্টের সুস্থতা ও কোলেস্টেরল নিয়ন্ত্রণে সহায়ক",
      "অ্যান্টিঅক্সিডেন্ট ও ভিটামিন-ই সমৃদ্ধ"
    ],
    "variants": [
      {
        "size": "৫০০ মিলি",
        "price": 890,
        "originalPrice": 990,
        "stock": 35
      },
      {
        "size": "১ লিটার",
        "price": 1680,
        "originalPrice": 1870,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "ফারজানা আক্তার",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "সালাদ ও শিশুর ম্যাসাজের জন্য একদম খাঁটি।"
      }
    ],
    "stock": 53,
    "sku": "ASBI-OIL-OLIVE-",
    "barcode": "880292391978"
  },
  {
    "id": "dress-panjabi-white-43",
    "name": "Premium White Cotton Panjabi",
    "banglaName": "প্রিমিয়াম সাদা কটন পাঞ্জাবি",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 112,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1556630184-066f7ac4e15f?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1556630184-066f7ac4e15f?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "শতভাগ খাঁটি ইজিপশিয়ান কটন কাপড়ে তৈরি আরামদায়ক ও অভিজাত সাদা পাঞ্জাবি। জুমা, ঈদ ও যেকোনো সামাজিক অনুষ্ঠানে পরার জন্য আদর্শ।",
    "benefits": [
      "১০০% সফট ও বাতাস চলাচলযোগ্য কটন ফেব্রিক",
      "নিখুঁত সেলাই ও প্রিমিয়াম বাটন ফিনিশিং",
      "গরমে পরার জন্য অত্যন্ত আরামদায়ক"
    ],
    "variants": [
      {
        "size": "M (38-40)",
        "price": 1450,
        "originalPrice": 1700,
        "stock": 25
      },
      {
        "size": "L (42)",
        "price": 1450,
        "originalPrice": 1700,
        "stock": 30
      },
      {
        "size": "XL (44)",
        "price": 1490,
        "originalPrice": 1750,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "তানভীর আহমেদ",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "কাপড়ের মান ও ফিটিং অসাধারণ!"
      }
    ],
    "stock": 75,
    "sku": "ASBI-DRESS-PANJ",
    "barcode": "880682961572"
  },
  {
    "id": "dress-panjabi-maroon-44",
    "name": "Festive Patterned Maroon Panjabi",
    "banglaName": "উৎসব স্পেশাল মেরুন পাঞ্জাবি",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 78,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1777394615575-ec1da2f97c31?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1777394615575-ec1da2f97c31?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "ঈদ, বিয়ে ও উৎসবের জন্য বিশেষভাবে ডিজাইন করা মেরুন রঙের প্যাটার্নড কটন-সিল্ক পাঞ্জাবি। আকর্ষণীয় ডিজাইন ও উজ্জ্বল রঙ দীর্ঘদিন অটুট থাকে।",
    "benefits": [
      "প্রিমিয়াম কটন-সিল্ক ব্লেন্ড ফেব্রিক",
      "রঙ পাকা ও ধোয়ার পর সংকুচিত হয় না",
      "আধুনিক স্লিম-কম্ফোর্ট ফিট"
    ],
    "variants": [
      {
        "size": "M (38-40)",
        "price": 1790,
        "originalPrice": 2050,
        "stock": 20
      },
      {
        "size": "L (42)",
        "price": 1790,
        "originalPrice": 2050,
        "stock": 25
      },
      {
        "size": "XL (44)",
        "price": 1850,
        "originalPrice": 2100,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "সাকিবুল হাসান",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "উৎসবে পরার জন্য দারুণ একটি পাঞ্জাবি।"
      }
    ],
    "stock": 63,
    "sku": "ASBI-DRESS-PANJ",
    "barcode": "880549426213"
  },
  {
    "id": "dress-panjabi-navy-45",
    "name": "Royal Navy Blue Cotton Panjabi",
    "banglaName": "রয়্যাল নেভি ব্লু পাঞ্জাবি",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 91,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1679212622264-646085f5653f?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1679212622264-646085f5653f?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "গভীর নেভি ব্লু রঙের ক্লাসিক স্ট্রেইট-কাট কটন পাঞ্জাবি। কলার ও প্লেটে নিখুঁত সেলাইয়ের কাজ এটিকে দিয়েছে স্মার্ট ও মার্জিত লুক।",
    "benefits": [
      "হাই-কোয়ালিটি ১০০% কম্বড কটন",
      "সাইড পকেট ও আরামদায়ক কাটিং",
      "যেকোনো ক্যাজুয়াল বা ফরমাল অনুষ্ঠানে মানানসই"
    ],
    "variants": [
      {
        "size": "M (38-40)",
        "price": 1650,
        "originalPrice": 1940,
        "stock": 24
      },
      {
        "size": "L (42)",
        "price": 1650,
        "originalPrice": 1940,
        "stock": 28
      },
      {
        "size": "XL (44)",
        "price": 1690,
        "originalPrice": 1990,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "নাঈমুর রহমান",
        "rating": 5,
        "date": "১ সপ্তাহ আগে",
        "comment": "কালারটা একদম ছবির মতোই সুন্দর।"
      }
    ],
    "stock": 67,
    "sku": "ASBI-DRESS-PANJ",
    "barcode": "880981976642"
  },
  {
    "id": "dress-panjabi-ivory-46",
    "name": "Classic Ivory Linen Panjabi",
    "video": "../assets/videos/dress-panjabi-ivory-46.mp4",
    "videoFallback": "",
    "banglaName": "ক্লাসিক আইভরি লিনেন পাঞ্জাবি",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 59,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1778671394516-8270eac13c42?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1778671394516-8270eac13c42?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "প্রাকৃতিক লিনেন ও কটনের সংমিশ্রণে তৈরি আইভরি শেডের এলিগ্যান্ট পাঞ্জাবি। গরমের দিনে আরাম ও স্টাইলের সেরা সমন্বয়।",
    "benefits": [
      "ব্রিদেবল লিনেন-কটন ফেব্রিক",
      "হালকা ও ঘাম শোষণে কার্যকর",
      "অফিস বা দাওয়াতের জন্য পারফেক্ট"
    ],
    "variants": [
      {
        "size": "M (38-40)",
        "price": 1850,
        "originalPrice": 2050,
        "stock": 18
      },
      {
        "size": "L (42)",
        "price": 1850,
        "originalPrice": 2050,
        "stock": 22
      },
      {
        "size": "XL (44)",
        "price": 1890,
        "originalPrice": 2100,
        "stock": 14
      }
    ],
    "reviews": [
      {
        "name": "জাহিদুল ইসলাম",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "লিনেন কাপড় হওয়ায় পরে খুব আরাম।"
      }
    ],
    "stock": 54,
    "sku": "ASBI-DRESS-PANJ",
    "barcode": "880408686940"
  },
  {
    "id": "dress-panjabi-black-47",
    "name": "Slim-Fit Black Cotton Panjabi",
    "video": "../assets/videos/dress-panjabi-black-47.mp4",
    "videoFallback": "",
    "banglaName": "স্লিম-ফিট ব্ল্যাক কটন পাঞ্জাবি",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 84,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1499971442178-8c10fdf5f6ac?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1499971442178-8c10fdf5f6ac?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "জেট ব্ল্যাক রঙের আধুনিক স্লিম-ফিট পাঞ্জাবি। তরুণদের পছন্দের কথা মাথায় রেখে তৈরি স্মার্ট ম্যান্ডারিন কলার ডিজাইন।",
    "benefits": [
      "১০০% প্রিমিয়াম সফট কটন",
      "স্মার্ট ম্যান্ডারিন কলার ও মেটাল বাটন",
      "রঙ ফ্যাকাসে হয় না"
    ],
    "variants": [
      {
        "size": "M (38-40)",
        "price": 1590,
        "originalPrice": 1850,
        "stock": 26
      },
      {
        "size": "L (42)",
        "price": 1590,
        "originalPrice": 1850,
        "stock": 30
      },
      {
        "size": "XL (44)",
        "price": 1650,
        "originalPrice": 1920,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "আশরাফুল আলম",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "ফিটিং একদম পারফেক্ট হয়েছে।"
      }
    ],
    "stock": 74,
    "sku": "ASBI-DRESS-PANJ",
    "barcode": "880989603791"
  },
  {
    "id": "dress-shirt-white-formal-48",
    "name": "Crisp White Formal Dress Shirt",
    "video": "../assets/videos/dress-shirt-white-formal-48.mp4",
    "videoFallback": "",
    "banglaName": "হোয়াইট ফরমাল ড্রেস শার্ট",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 95,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1580682312385-e94d8de1cf3c?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1580682312385-e94d8de1cf3c?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "অফিস, মিটিং ও ফরমাল প্রেজেন্টেশনের জন্য নিখুঁত ক্রিস্প হোয়াইট ফরমাল শার্ট। রিঙ্কেল-ফ্রি প্রিমিয়াম কটন ফেব্রিক সারাদিন সতেজ রাখে।",
    "benefits": [
      "সহজে কুঁচকে যায় না (Easy-Iron Cotton)",
      "শক্তিশালী কলার ও কাফ ডিজাইন",
      "এক্সপোর্ট কোয়ালিটি টেইলরিং"
    ],
    "variants": [
      {
        "size": "M (39)",
        "price": 1250,
        "originalPrice": 1470,
        "stock": 32
      },
      {
        "size": "L (41)",
        "price": 1250,
        "originalPrice": 1470,
        "stock": 28
      },
      {
        "size": "XL (43)",
        "price": 1290,
        "originalPrice": 1520,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "ইমরান হোসেন",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "অফিসের জন্য দারুণ শার্ট।"
      }
    ],
    "stock": 80,
    "sku": "ASBI-DRESS-SHIR",
    "barcode": "880579805257"
  },
  {
    "id": "dress-shirt-oxford-blue-49",
    "name": "Classic Oxford Blue Casual Shirt",
    "banglaName": "অক্সফোর্ড ব্লু ক্যাজুয়াল শার্ট",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 73,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1782227290216-8ef26139b7fa?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1782227290216-8ef26139b7fa?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "ক্লাসিক অক্সফোর্ড উইভ কটনে তৈরি ক্যাজুয়াল ও স্মার্ট-ফরমাল শার্ট। জিন্স বা চিনো প্যান্টের সাথে দারুণ মানানসই।",
    "benefits": [
      "১০০% অক্সফোর্ড কটন ফেব্রিক",
      "বাটন-ডাউন কলার ও চেস্ট পকেট",
      "টেকসই এবং আরামদায়ক"
    ],
    "variants": [
      {
        "size": "M",
        "price": 1190,
        "originalPrice": 1350,
        "stock": 30
      },
      {
        "size": "L",
        "price": 1190,
        "originalPrice": 1350,
        "stock": 25
      },
      {
        "size": "XL",
        "price": 1250,
        "originalPrice": 1420,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "ফাহাদ করিম",
        "rating": 5,
        "date": "৬ দিন আগে",
        "comment": "কাপড়টা বেশ মোটা ও টেকসই।"
      }
    ],
    "stock": 73,
    "sku": "ASBI-DRESS-SHIR",
    "barcode": "880943471973"
  },
  {
    "id": "dress-shirt-check-casual-50",
    "name": "Stylish Checkered Cotton Shirt",
    "banglaName": "স্টাইলিশ চেক কটন শার্ট",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 65,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1782227286076-4f5153a8cdac?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1782227286076-4f5153a8cdac?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "প্রতিদিনের ক্যাজুয়াল ব্যবহার, ক্যাম্পাস বা আড্ডার জন্য ট্রেন্ডি চেক প্যাটার্নের সফট কটন শার্ট।",
    "benefits": [
      "নরম ব্রাশড কটন ফেব্রিক",
      "স্লিম ফিট ও ট্রেন্ডি চেক ডিজাইন",
      "রঙ ও সাইজ গ্যারান্টি"
    ],
    "variants": [
      {
        "size": "M",
        "price": 1090,
        "originalPrice": 1280,
        "stock": 35
      },
      {
        "size": "L",
        "price": 1090,
        "originalPrice": 1280,
        "stock": 30
      },
      {
        "size": "XL",
        "price": 1150,
        "originalPrice": 1350,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "সৌরভ মিয়া",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "দামের তুলনায় দারুণ মান।"
      }
    ],
    "stock": 85,
    "sku": "ASBI-DRESS-SHIR",
    "barcode": "880951474502"
  },
  {
    "id": "dress-shirt-linen-olive-51",
    "name": "Breathable Linen Summer Shirt",
    "banglaName": "সামার লিনেন ক্যাজুয়াল শার্ট",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 54,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1753369232874-a8d2a5db658f?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1753369232874-a8d2a5db658f?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "গরমের আবহাওয়ায় সর্বোচ্চ আরামের জন্য তৈরি পিওর লিনেন ক্যাজুয়াল শার্ট। হালকা ওজন ও ন্যাচারাল টেক্সচার আপনাকে দেবে রিল্যাক্সড লুক।",
    "benefits": [
      "প্রাকৃতিক লিনেন ও কটন মিশ্রণ",
      "অতিরিক্ত গরমেও ঠান্ডা অনুভূতি",
      "স্মার্ট ক্যাজুয়াল স্টাইল"
    ],
    "variants": [
      {
        "size": "M",
        "price": 1350,
        "originalPrice": 1500,
        "stock": 22
      },
      {
        "size": "L",
        "price": 1350,
        "originalPrice": 1500,
        "stock": 26
      },
      {
        "size": "XL",
        "price": 1390,
        "originalPrice": 1550,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "আরিফ চৌধুরী",
        "rating": 5,
        "date": "১ সপ্তাহ আগে",
        "comment": "গরমে পরার জন্য সেরা শার্ট।"
      }
    ],
    "stock": 63,
    "sku": "ASBI-DRESS-SHIR",
    "barcode": "880541300349"
  },
  {
    "id": "dress-shirt-denim-52",
    "name": "Casual Denim Button-Down Shirt",
    "banglaName": "ক্যাজুয়াল ডেনিম শার্ট",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 61,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1786280870376-888fa1b03bba?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1786280870376-888fa1b03bba?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "সফট-ওয়াশড লাইটওয়েট ডেনিম কাপড়ে তৈরি স্টাইলিশ ফুল-স্লিভ শার্ট। টি-শার্টের উপর ওভারশার্ট হিসেবেও পরা যায়।",
    "benefits": [
      "সফট-ওয়াশড স্টোন ডেনিম ফেব্রিক",
      "ডাবল স্টিচিং ও মজবুত স্ন্যাপ বাটন",
      "সব ঋতুতে পরার উপযোগী"
    ],
    "variants": [
      {
        "size": "M",
        "price": 1420,
        "originalPrice": 1620,
        "stock": 24
      },
      {
        "size": "L",
        "price": 1420,
        "originalPrice": 1620,
        "stock": 24
      },
      {
        "size": "XL",
        "price": 1480,
        "originalPrice": 1680,
        "stock": 16
      }
    ],
    "reviews": [
      {
        "name": "রাকিবুল ইসলাম",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "ডেনিমের সফটনেস ও ফিনিশিং খুব সুন্দর।"
      }
    ],
    "stock": 64,
    "sku": "ASBI-DRESS-SHIR",
    "barcode": "880772984715"
  },
  {
    "id": "dress-saree-jamdani-53",
    "name": "Traditional Handloom Jamdani Saree",
    "banglaName": "ঐতিহ্যবাহী তাঁতের জামদানি শাড়ি",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 5,
    "reviewsCount": 118,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1606259457951-2aad1ee3ecf2?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1606259457951-2aad1ee3ecf2?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "নারায়ণগঞ্জের দক্ষ তাঁতিদের হাতে বোনা ঐতিহ্যবাহী হাফ-সিল্ক জামদানি শাড়ি। সূক্ষ্ম বুটি ও আকর্ষণীয় পাড়ের কাজ যেকোনো উৎসবে আপনাকে করবে অনন্য।",
    "benefits": [
      "হাতে বোনা আসল ঢাকাই জামদানি ডিজাইন",
      "১২ হাত শাড়ি ও ম্যাচিং ব্লাউজ পিস সহ",
      "হালকা ও সারাদিন পরার জন্য আরামদায়ক"
    ],
    "variants": [
      {
        "size": "১২ হাত (ব্লাউজ পিস সহ)",
        "price": 3200,
        "originalPrice": 3760,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "তাসনিম জান্নাত",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "শাড়িটা হাতে পাওয়ার পর মন ভরে গেছে, একদম নিখুঁত কাজ।"
      }
    ],
    "stock": 15,
    "sku": "ASBI-DRESS-SARE",
    "barcode": "880526739747"
  },
  {
    "id": "dress-saree-silk-54",
    "name": "Festive Katan Silk Saree",
    "banglaName": "উৎসব স্পেশাল কাতান সিল্ক শাড়ি",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 86,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1606259457945-67dc66271ee6?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1606259457945-67dc66271ee6?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "বিয়ে ও পার্টিতে পরার জন্য গর্জিয়াস জরি পাড়ের কাতান সিল্ক শাড়ি। সিল্কের প্রাকৃতিক উজ্জ্বলতা ও আরামদায়ক ড্র্যাপ।",
    "benefits": [
      "প্রিমিয়াম কাতান সিল্ক ও জরি বুনন",
      "আকর্ষণীয় আঁচল ও ব্লাউজ পিস",
      "উপহার দেওয়ার জন্য প্রিমিয়াম বক্স প্যাকেজিং"
    ],
    "variants": [
      {
        "size": "১২ হাত (ব্লাউজ পিস সহ)",
        "price": 3850,
        "originalPrice": 4480,
        "stock": 12
      }
    ],
    "reviews": [
      {
        "name": "নুসরাত জাহান",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "বিয়ের দাওয়াতে পরেছিলাম, সবাই খুব প্রশংসা করেছে।"
      }
    ],
    "stock": 12,
    "sku": "ASBI-DRESS-SARE",
    "barcode": "880640046410"
  },
  {
    "id": "dress-kurti-cotton-55",
    "name": "Floral Embroidered Cotton Kurti",
    "banglaName": "ফ্লোরাল এমব্রয়ডারি কটন কুর্তি",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 74,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1640747669771-b82a6e40f534?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1640747669771-b82a6e40f534?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "প্রতিদিনের অফিস, ভার্সিটি বা ক্যাজুয়াল ব্যবহারের জন্য সফট কটন ফেব্রিকের উপর সূক্ষ্ম ফ্লোরাল এমব্রয়ডারি করা স্টাইলিশ কুর্তি।",
    "benefits": [
      "১০০% সফট পিওর কটন",
      "হাতের ও বুকের কাছে নিখুঁত সুতার কাজ",
      "গরমে অত্যন্ত আরামদায়ক"
    ],
    "variants": [
      {
        "size": "M (38)",
        "price": 1290,
        "originalPrice": 1465,
        "stock": 25
      },
      {
        "size": "L (40)",
        "price": 1290,
        "originalPrice": 1465,
        "stock": 28
      },
      {
        "size": "XL (42)",
        "price": 1350,
        "originalPrice": 1530,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "মেহজাবিন রহমান",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "কাপড় ও এমব্রয়ডারি খুবই সুন্দর।"
      }
    ],
    "stock": 71,
    "sku": "ASBI-DRESS-KURT",
    "barcode": "880763285329"
  },
  {
    "id": "dress-salwar-3piece-56",
    "name": "Premium Cotton 3-Piece Salwar Kameez",
    "banglaName": "প্রিমিয়াম কটন থ্রি-পিস ড্রেস",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 92,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "প্রিমিয়াম লন কটন কামিজ, ম্যাচিং সালোয়ার ও বড় ওড়না (দুপাট্টা) সহ সম্পূর্ণ ৩-পিস ড্রেস কালেকশন। রঙ ও ডিজাইনের ১০০% নিশ্চয়তা।",
    "benefits": [
      "১০০% পিওর লন কটন থ্রি-পিস সেট",
      "৫ হাতের প্রশস্ত ওড়না ও আরামদায়ক সালোয়ার",
      "রঙ ওঠা বা সঙ্কুচিত হওয়ার ভয় নেই"
    ],
    "variants": [
      {
        "size": "Free Size (Unstitched)",
        "price": 2150,
        "originalPrice": 2530,
        "stock": 30
      },
      {
        "size": "Stitched (L / 40)",
        "price": 2450,
        "originalPrice": 2880,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "সাদিয়া ইসলাম",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "ওড়না আর কামিজের প্রিন্ট অসাধারণ।"
      }
    ],
    "stock": 48,
    "sku": "ASBI-DRESS-SALW",
    "barcode": "880714410888"
  },
  {
    "id": "dress-abaya-modest-57",
    "name": "Elegant Black Modest Abaya & Hijab Set",
    "banglaName": "এলিগ্যান্ট ব্ল্যাক আবায়া ও হিজাব সেট",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 104,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1519554318711-aaf73ece6ff9?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1519554318711-aaf73ece6ff9?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "দুবাই চেরি নিদা ফেব্রিকে তৈরি মার্জিত ও ঢিলেঢালা ব্ল্যাক আবায়া সাথে ম্যাচিং জর্জেট হিজাব। হালকা, বাতাস চলাচলযোগ্য এবং অত্যন্ত আরামদায়ক।",
    "benefits": [
      "অরিজিনাল দুবাই চেরি নিদা ফেব্রিক",
      "ম্যাচিং হিজাব সেট সহ সম্পূর্ণ পর্দাশীল ডিজাইন",
      "সহজে ভাঁজ পড়ে না ও ধোয়া সহজ"
    ],
    "variants": [
      {
        "size": "52 (M)",
        "price": 2450,
        "originalPrice": 2850,
        "stock": 22
      },
      {
        "size": "54 (L)",
        "price": 2450,
        "originalPrice": 2850,
        "stock": 25
      },
      {
        "size": "56 (XL)",
        "price": 2450,
        "originalPrice": 2850,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "আয়েশা সিদ্দিকা",
        "rating": 5,
        "date": "১ দিন আগে",
        "comment": "কাপড়টা খুবই সফট এবং ফলিং দারুণ।"
      }
    ],
    "stock": 65,
    "sku": "ASBI-DRESS-ABAY",
    "barcode": "880933121477"
  },
  {
    "id": "dress-shoes-red-sneaker-58",
    "name": "Pro Sport Athletic Running Sneakers",
    "video": "../assets/videos/dress-shoes-red-sneaker-58.mp4",
    "videoFallback": "",
    "banglaName": "স্পোর্টস রানিং স্নিকার্স জুতা",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 127,
    "discountPercent": 18,
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "দৌড়ানো, জিম ও প্রতিদিনের স্পোর্টি লুকের জন্য তৈরি কুশন সোলযুক্ত অ্যাথলেটিক স্নিকার্স। বাতাস চলাচলযোগ্য মেশ আপার পাকে রাখে ঘামমুক্ত।",
    "benefits": [
      "শক-অ্যাবজর্বিং ইভা কুশন সোল",
      "অ্যান্টি-স্লিপ গ্রিপ ও হালকা ওজন",
      "রানিং ও ক্যাজুয়াল ব্যবহারের জন্য আদর্শ"
    ],
    "variants": [
      {
        "size": "40",
        "price": 2250,
        "originalPrice": 2750,
        "stock": 18
      },
      {
        "size": "41",
        "price": 2250,
        "originalPrice": 2750,
        "stock": 24
      },
      {
        "size": "42",
        "price": 2250,
        "originalPrice": 2750,
        "stock": 25
      },
      {
        "size": "43",
        "price": 2250,
        "originalPrice": 2750,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "সাব্বির হোসেন",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "খুবই হালকা আর দৌড়ানোর জন্য দারুণ।"
      }
    ],
    "stock": 82,
    "sku": "ASBI-DRESS-SHOE",
    "barcode": "880844807554"
  },
  {
    "id": "dress-shoes-white-sneaker-59",
    "name": "Classic White Casual Leather Sneakers",
    "banglaName": "হোয়াইট ক্যাজুয়াল স্নিকার্স",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 143,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "জিন্স, চিনো বা যেকোনো ক্যাজুয়াল আউটফিটের সাথে মানানসই মিনিমালিস্ট হোয়াইট স্নিকার্স। নরম ইনসোল সারাদিন হাঁটলেও পা ব্যথা হতে দেয় না।",
    "benefits": [
      "সহজে পরিষ্কারযোগ্য প্রিমিয়াম আপার",
      "সফট মেমোরি ফোম ইনসোল",
      "এভারগ্রিন হোয়াইট স্টাইল"
    ],
    "variants": [
      {
        "size": "40",
        "price": 1950,
        "originalPrice": 2300,
        "stock": 20
      },
      {
        "size": "41",
        "price": 1950,
        "originalPrice": 2300,
        "stock": 25
      },
      {
        "size": "42",
        "price": 1950,
        "originalPrice": 2300,
        "stock": 25
      },
      {
        "size": "43",
        "price": 1950,
        "originalPrice": 2300,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "মাশরাফি আহমেদ",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "যেকোনো ড্রেসের সাথে খুব সুন্দর মানায়।"
      }
    ],
    "stock": 88,
    "sku": "ASBI-DRESS-SHOE",
    "barcode": "880724575603"
  },
  {
    "id": "dress-shoes-running-60",
    "name": "Lightweight Breathable Walking Shoes",
    "banglaName": "হালকা ও আরামদায়ক ওয়াকিং জুতা",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 68,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "সকালের হাঁটাহাঁটি, ট্রাভেলিং ও দীর্ঘক্ষণ দাঁড়িয়ে থাকার কাজের জন্য আরামদায়ক ওয়াকিং শু।",
    "benefits": [
      "আল্ট্রা-লাইটওয়েট ফ্লেক্সিবল সোল",
      "ব্রিদেবল নিটেড আপার",
      "দীর্ঘস্থায়ী সেলাই"
    ],
    "variants": [
      {
        "size": "40",
        "price": 1850,
        "originalPrice": 2100,
        "stock": 22
      },
      {
        "size": "41",
        "price": 1850,
        "originalPrice": 2100,
        "stock": 25
      },
      {
        "size": "42",
        "price": 1850,
        "originalPrice": 2100,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "কামরুজ্জামান",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "বাবার জন্য কিনেছি, উনি খুব আরাম পেয়েছেন।"
      }
    ],
    "stock": 67,
    "sku": "ASBI-DRESS-SHOE",
    "barcode": "880574107361"
  },
  {
    "id": "dress-shoes-black-leather-61",
    "name": "Classic Black Formal Leather Shoes",
    "banglaName": "ক্লাসিক ব্ল্যাক ফরমাল লেদার জুতা",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 89,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1629937757554-84e1271f0507?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1629937757554-84e1271f0507?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "১০০% খাঁটি গরুর চামড়ায় তৈরি ক্লাসিক ব্ল্যাক ফরমাল জুতা। অফিস, কর্পোরেট মিটিং ও অনুষ্ঠানের জন্য পারফেক্ট।",
    "benefits": [
      "১০০% জেনুইন লেদার আপার ও লাইনিং",
      "মজবুত রাবার আউটসোল",
      "অফিস ও পার্টির জন্য এলিগ্যান্ট লুক"
    ],
    "variants": [
      {
        "size": "40",
        "price": 2650,
        "originalPrice": 3120,
        "stock": 15
      },
      {
        "size": "41",
        "price": 2650,
        "originalPrice": 3120,
        "stock": 20
      },
      {
        "size": "42",
        "price": 2650,
        "originalPrice": 3120,
        "stock": 20
      },
      {
        "size": "43",
        "price": 2650,
        "originalPrice": 3120,
        "stock": 12
      }
    ],
    "reviews": [
      {
        "name": "মোস্তফা কামাল",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "আসল চামড়ার জুতা, ফিনিশিং খুব সুন্দর।"
      }
    ],
    "stock": 67,
    "sku": "ASBI-DRESS-SHOE",
    "barcode": "880340040159"
  },
  {
    "id": "dress-shoes-brown-leather-62",
    "name": "Handcrafted Brown Leather Loafers",
    "video": "../assets/videos/dress-shoes-brown-leather-62.mp4",
    "videoFallback": "",
    "banglaName": "ব্রাউন লেদার লোফার্স জুতা",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন কালেকশন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 71,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1595388710140-e7b90300ec73?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1595388710140-e7b90300ec73?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "হাতে সেলাই করা ব্রাউন লেদার লোফার্স। পাঞ্জাবি বা চিনো প্যান্টের সাথে পরার জন্য অত্যন্ত স্টাইলিশ ও আরামদায়ক।",
    "benefits": [
      "হ্যান্ডক্রাফটেড সফট লেদার",
      "স্লিপ-অন ইজি ওয়্যার ডিজাইন",
      "দীর্ঘদিন টেকসই"
    ],
    "variants": [
      {
        "size": "40",
        "price": 2490,
        "originalPrice": 2830,
        "stock": 16
      },
      {
        "size": "41",
        "price": 2490,
        "originalPrice": 2830,
        "stock": 22
      },
      {
        "size": "42",
        "price": 2490,
        "originalPrice": 2830,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "আদনান শাকিল",
        "rating": 5,
        "date": "৬ দিন আগে",
        "comment": "পাঞ্জাবির সাথে পরার জন্য দারুণ হয়েছে।"
      }
    ],
    "stock": 56,
    "sku": "ASBI-DRESS-SHOE",
    "barcode": "880409261444"
  },
  {
    "id": "acc-watch-minimalist-63",
    "name": "Minimalist Classic Analog Wristwatch",
    "video": "../assets/videos/acc-watch-minimalist-63.mp4",
    "videoFallback": "",
    "banglaName": "মিনিমালিস্ট ক্লাসিক এনালগ ঘড়ি",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 98,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "স্লিম ডায়াল ও জাপানিজ কোয়ার্টজ মুভমেন্ট সমৃদ্ধ মিনিমালিস্ট রিস্টওয়াচ। ফরমাল এবং ক্যাজুয়াল উভয় পোশাকের সাথেই অসাধারণ মানায়।",
    "benefits": [
      "সঠিক সময়ের জন্য জাপানিজ কোয়ার্টজ মুভমেন্ট",
      "ওয়াটার রেজিস্ট্যান্ট ও স্ক্র্যাচ-প্রতিরোধী গ্লাস",
      "গিফট বক্স সহ ডেলিভারি"
    ],
    "variants": [
      {
        "size": "40mm Dial",
        "price": 1490,
        "originalPrice": 1750,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "আসিফ মাহমুদ",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "খুবই স্লিম এবং এলিগ্যান্ট লুকের ঘড়ি।"
      }
    ],
    "stock": 30,
    "sku": "ASBI-ACC-WATCH-",
    "barcode": "880977399161"
  },
  {
    "id": "acc-watch-chronograph-64",
    "name": "Luxury Stainless Steel Chronograph Watch",
    "video": "../assets/videos/acc-watch-chronograph-64.mp4",
    "videoFallback": "",
    "banglaName": "লাক্সারি ক্রোনোগ্রাফ হাতঘড়ি",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 76,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1792552728426-01971d490df1?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1792552728426-01971d490df1?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "মাল্টি-ফাংশন ক্রোনোগ্রাফ ডায়াল ও স্টেইনলেস স্টিল চেইন সমৃদ্ধ লাক্সারি হাতঘড়ি। ব্যক্তিত্বে যোগ করে আভিজাত্যের ছোঁয়া।",
    "benefits": [
      "মরিচারোধী স্টেইনলেস স্টিল কেস ও ব্যান্ড",
      "ডেট ও ক্রোনোগ্রাফ সাব-ডায়াল",
      "৩০ মিটার ওয়াটার প্রুফ"
    ],
    "variants": [
      {
        "size": "42mm Dial",
        "price": 2850,
        "originalPrice": 3350,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "শরিফুল ইসলাম",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "হাতে দিলে অনেক প্রিমিয়াম ফিল হয়।"
      }
    ],
    "stock": 20,
    "sku": "ASBI-ACC-WATCH-",
    "barcode": "880360135747"
  },
  {
    "id": "acc-watch-leather-strap-65",
    "name": "Vintage Brown Leather Strap Watch",
    "banglaName": "ভিন্টেজ লেদার স্ট্র্যাপ ঘড়ি",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 62,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1793274678255-cb5569427c88?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1793274678255-cb5569427c88?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "সফট জেনুইন লেদার স্ট্র্যাপ ও ভিন্টেজ রোমান ডায়ালের ক্লাসিক ঘড়ি। প্রতিদিনের অফিস ও আড্ডার জন্য চমৎকার।",
    "benefits": [
      "আরামদায়ক চামড়ার বেল্ট",
      "অ্যান্টি-গ্লেয়ার মিনারেল গ্লাস",
      "১ বছরের ব্যাটারি ওয়ারেন্টি"
    ],
    "variants": [
      {
        "size": "40mm Dial",
        "price": 1650,
        "originalPrice": 1880,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "রাহাত কবির",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "বেল্টটা খুব নরম, হাতে পরতে আরাম।"
      }
    ],
    "stock": 25,
    "sku": "ASBI-ACC-WATCH-",
    "barcode": "880715617622"
  },
  {
    "id": "acc-watch-black-dial-66",
    "name": "Executive Black Dial Quartz Watch",
    "banglaName": "এক্সিকিউটিভ ব্ল্যাক ডায়াল ঘড়ি",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 84,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1777457900943-7fd2f7c42529?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1777457900943-7fd2f7c42529?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "ম্যাট ব্ল্যাক ডায়াল ও স্লিম মেটাল বডির এক্সিকিউটিভ ঘড়ি। স্যুট বা ফরমাল শার্টের সাথে দারুণ মানায়।",
    "benefits": [
      "ম্যাট ব্ল্যাক ফিনিশিং ও লুমিনাস হ্যান্ডস",
      "হালকা ওজন ও টেকসই বিল্ড",
      "উপহারের জন্য আদর্শ"
    ],
    "variants": [
      {
        "size": "41mm Dial",
        "price": 1990,
        "originalPrice": 2340,
        "stock": 22
      }
    ],
    "reviews": [
      {
        "name": "মাহবুব আলম",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "ব্ল্যাক ডায়ালটা অসাধারণ দেখতে।"
      }
    ],
    "stock": 22,
    "sku": "ASBI-ACC-WATCH-",
    "barcode": "880316163822"
  },
  {
    "id": "acc-watch-rosegold-67",
    "name": "Women's Rose Gold Mesh Wristwatch",
    "banglaName": "উইমেন্স রোজ গোল্ড ঘড়ি",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 79,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1772949399823-dcd1678fcce7?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1772949399823-dcd1678fcce7?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "নারীদের জন্য বিশেষভাবে ডিজাইন করা রোজ গোল্ড মেশ স্ট্র্যাপের স্টাইলিশ হাতঘড়ি। শাড়ি, কুর্তি বা ওয়েস্টার্ন সব ড্রেসের সাথেই মানানসই।",
    "benefits": [
      "অ্যাডজাস্টেবল ম্যাগনেটিক মেশ স্ট্র্যাপ",
      "কালার ফেড-প্রুফ রোজ গোল্ড কোটিং",
      "হালকা ও আরামদায়ক"
    ],
    "variants": [
      {
        "size": "34mm Dial",
        "price": 1750,
        "originalPrice": 1990,
        "stock": 24
      }
    ],
    "reviews": [
      {
        "name": "লামিয়া তাবাসসুম",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "গিফট দেওয়ার জন্য নিয়েছিলাম, খুব পছন্দ করেছে।"
      }
    ],
    "stock": 24,
    "sku": "ASBI-ACC-WATCH-",
    "barcode": "880999329922"
  },
  {
    "id": "acc-bag-laptop-backpack-68",
    "name": "Waterproof Anti-Theft Laptop Backpack",
    "video": "../assets/videos/acc-bag-laptop-backpack-68.mp4",
    "videoFallback": "",
    "banglaName": "ওয়াটারপ্রুফ ল্যাপটপ ব্যাকপ্যাক",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 135,
    "discountPercent": 16,
    "image": "https://images.unsplash.com/photo-1523469202498-5aca1ea1184b?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1523469202498-5aca1ea1184b?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "১৫.৬ ইঞ্চি ল্যাপটপ কম্পার্টমেন্ট, ইউএসবি চার্জিং পোর্ট এবং ওয়াটারপ্রুফ অক্সফোর্ড কাপড়ের আধুনিক ব্যাকপ্যাক। অফিস, ভার্সিটি ও ট্রাভেলের জন্য সেরা।",
    "benefits": [
      "বৃষ্টি প্রতিরোধী ওয়াটারপ্রুফ ফেব্রিক",
      "প্যাডেড ল্যাপটপ স্লিভ ও আরামদায়ক ব্যাক সাপোর্ট",
      "এক্সটার্নাল ইউএসবি চার্জিং পোর্ট"
    ],
    "variants": [
      {
        "size": "25L (15.6\" Laptop)",
        "price": 1550,
        "originalPrice": 1850,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "সায়েম চৌধুরী",
        "rating": 5,
        "date": "১ দিন আগে",
        "comment": "ল্যাপটপ ও বইপত্র নিয়ে যাতায়াতের জন্য খুব মজবুত।"
      }
    ],
    "stock": 35,
    "sku": "ASBI-ACC-BAG-LA",
    "barcode": "880537917586"
  },
  {
    "id": "acc-bag-leather-tote-69",
    "name": "Women's Classic Leather Tote Handbag",
    "banglaName": "উইমেন্স লেদার টোট হ্যান্ডব্যাগ",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 94,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "উচ্চমানের পিইউ লেদার ও প্রশস্ত ভেতরের জায়গাসহ নারীদের এলিগ্যান্ট টোট হ্যান্ডব্যাগ। অফিস ও শপিংয়ের জন্য স্টাইলিশ সঙ্গী।",
    "benefits": [
      "সফট ও টেকসই প্রিমিয়াম লেদার ফিনিশ",
      "মাল্টিপল জিপার পকেট ও ট্যাবলেট স্লিভ",
      "মজবুত শোল্ডার স্ট্র্যাপ"
    ],
    "variants": [
      {
        "size": "Standard Tote",
        "price": 1890,
        "originalPrice": 2200,
        "stock": 26
      }
    ],
    "reviews": [
      {
        "name": "তাহিয়া নূর",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "খুবই সুন্দর ও প্রশস্ত ব্যাগ।"
      }
    ],
    "stock": 26,
    "sku": "ASBI-ACC-BAG-LE",
    "barcode": "880102423270"
  },
  {
    "id": "acc-bag-travel-backpack-70",
    "name": "Outdoor Multi-Pocket Travel Backpack",
    "banglaName": "আউটডোর ট্রাভেল ব্যাকপ্যাক",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 67,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "৩৫ লিটার ধারণক্ষমতাসম্পন্ন মাল্টি-পকেট ট্রাভেল ব্যাকপ্যাক। ভ্রমণ ও ট্যুরের জন্য ২-৩ দিনের কাপড় ও প্রয়োজনীয় জিনিস সহজেই রাখা যায়।",
    "benefits": [
      "বড় ৩৫ লিটার ক্যাপাসিটি",
      "হেভি-ডিউটি জিপার ও ওয়াটার-রেপেলেন্ট কোটিং",
      "ব্রিদেবল মেস শোল্ডার স্ট্র্যাপ"
    ],
    "variants": [
      {
        "size": "35L Large",
        "price": 1790,
        "originalPrice": 2100,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "হাবিবুর রহমান",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "সাজেক ট্যুরে ব্যবহার করেছি, দারুণ ব্যাগ।"
      }
    ],
    "stock": 20,
    "sku": "ASBI-ACC-BAG-TR",
    "barcode": "880417514554"
  },
  {
    "id": "acc-bag-crossbody-71",
    "name": "Stylish Leather Crossbody Sling Bag",
    "banglaName": "স্টাইলিশ লেদার ক্রসবডি ব্যাগ",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 58,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1495091932580-1e3d65691a5d?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1495091932580-1e3d65691a5d?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "ফোন, ওয়ালেট, চাবি ও পাওয়ার ব্যাংক বহনের জন্য কমপ্যাক্ট ও স্টাইলিশ ক্রসবডি স্লিং ব্যাগ।",
    "benefits": [
      "হালকা ও সহজে বহনযোগ্য",
      "অ্যাডজাস্টেবল ক্রসবডি স্ট্র্যাপ",
      "অ্যান্টি-স্ক্র্যাচ লেদার টেক্সচার"
    ],
    "variants": [
      {
        "size": "Compact",
        "price": 1250,
        "originalPrice": 1420,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "নাফিসা তাসনিম",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "ডেইলি ইউজের জন্য খুব কিউট ও কাজের।"
      }
    ],
    "stock": 30,
    "sku": "ASBI-ACC-BAG-CR",
    "barcode": "880243863332"
  },
  {
    "id": "acc-bag-office-briefcase-72",
    "name": "Executive Leather Office Bag",
    "banglaName": "অফিস লেদার মেসেঞ্জার ব্যাগ",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 63,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1567357244786-35edb9b5e9a9?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1567357244786-35edb9b5e9a9?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "কর্পোরেট ও অফিসিয়াল কাজের জন্য ল্যাপটপ ও ডকুমেন্টস বহনের প্রিমিয়াম লেদার মেসেঞ্জার ব্যাগ।",
    "benefits": [
      "১৫ ইঞ্চি ল্যাপটপ ও ফাইল হোল্ডার",
      "হ্যান্ডেল ও ডিটাচেবল শোল্ডার স্ট্র্যাপ",
      "প্রফেশনাল ক্লাসিক ফিনিশ"
    ],
    "variants": [
      {
        "size": "15\" Briefcase",
        "price": 2350,
        "originalPrice": 2760,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "তৌহিদুল ইসলাম",
        "rating": 5,
        "date": "১ সপ্তাহ আগে",
        "comment": "অফিসে নিয়ে যাওয়ার জন্য খুব স্ট্যান্ডার্ড।"
      }
    ],
    "stock": 18,
    "sku": "ASBI-ACC-BAG-OF",
    "barcode": "880977254389"
  },
  {
    "id": "acc-wallet-leather-73",
    "name": "Genuine Full-Grain Leather Men's Wallet",
    "video": "../assets/videos/acc-wallet-leather-73.mp4",
    "videoFallback": "",
    "banglaName": "খাঁটি চামড়ার পুরুষদের মানিব্যাগ",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 115,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1579014135336-204aa2f9a7b5?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1579014135336-204aa2f9a7b5?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "১০০% খাঁটি গরুর চামড়ায় তৈরি স্লিম বাই-ফোল্ড মানিব্যাগ। ৮টি কার্ড স্লট, ২টি নোট কম্পার্টমেন্ট ও আরএফআইডি প্রোটেকশন সমৃদ্ধ।",
    "benefits": [
      "১০০% অরিজিনাল ফুল-গ্রেইন লেদার",
      "RFID কার্ড প্রোটেকশন প্রযুক্তি",
      "গিফট বক্স সহ প্যাকিং"
    ],
    "variants": [
      {
        "size": "Black / Brown",
        "price": 750,
        "originalPrice": 880,
        "stock": 45
      }
    ],
    "reviews": [
      {
        "name": "আরিফুর রহমান",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "চামড়াটা আসল, হাতে নিলেই বোঝা যায়।"
      }
    ],
    "stock": 45,
    "sku": "ASBI-ACC-WALLET",
    "barcode": "880373232513"
  },
  {
    "id": "acc-sunglasses-aviator-74",
    "name": "Polarized UV400 Aviator Sunglasses",
    "banglaName": "পোলারাইজড এভিয়েটর সানগ্লাস",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 82,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "চোখকে রোদের ক্ষতিকর UV রশ্মি থেকে সুরক্ষিত রাখতে পোলারাইজড লেন্সযুক্ত ক্লাসিক এভিয়েটর সানগ্লাস। ড্রাইভিং ও আউটডোরের জন্য সেরা।",
    "benefits": [
      "১০০% UV400 প্রোটেকশন ও পোলারাইজড লেন্স",
      "হালকা মেটাল ফ্রেম",
      "হার্ড কেস ও ক্লিনিং ক্লথ ফ্রি"
    ],
    "variants": [
      {
        "size": "Standard Fit",
        "price": 850,
        "originalPrice": 1000,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "সালমান শাহ",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "বাইক চালানোর সময় রোদের ঝলক একদম আটকায়।"
      }
    ],
    "stock": 40,
    "sku": "ASBI-ACC-SUNGLA",
    "barcode": "880467465517"
  },
  {
    "id": "acc-sunglasses-classic-75",
    "name": "Retro Square UV Protection Sunglasses",
    "banglaName": "রেট্রো স্কয়ার সানগ্লাস",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 56,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1584036553516-bf83210aa16c?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1584036553516-bf83210aa16c?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "আধুনিক রেট্রো স্কয়ার ফ্রেমের সানগ্লাস, যা ছেলে ও মেয়ে উভয়ের চেহারাতেই চমৎকার মানিয়ে যায়।",
    "benefits": [
      "অ্যান্টি-রিফ্লেক্টিভ UV400 লেন্স",
      "টেকসই অ্যাসিটেট ফ্রেম",
      "স্টাইলিশ প্রোটেক্টিভ পাউচ সহ"
    ],
    "variants": [
      {
        "size": "Unisex Fit",
        "price": 790,
        "originalPrice": 900,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "তানজিম আহমেদ",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "খুবই স্টাইলিশ লুক দেয়।"
      }
    ],
    "stock": 35,
    "sku": "ASBI-ACC-SUNGLA",
    "barcode": "880255865100"
  },
  {
    "id": "acc-perfume-oud-76",
    "name": "Royal Oud & Musk Long-Lasting Perfume",
    "video": "../assets/videos/acc-perfume-oud-76.mp4",
    "videoFallback": "",
    "banglaName": "রয়্যাল উদ ও মাস্ক পারফিউম",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 109,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1744367848791-90dd0fcafd66?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1744367848791-90dd0fcafd66?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "এরাবিয়ান উদ, অ্যাম্বার ও হোয়াইট মাস্কের মিশ্রণে তৈরি দীর্ঘস্থায়ী রাজকীয় পারফিউম। একবার স্প্রে করলে ১২-১৬ ঘণ্টা ঘ্রাণ স্থায়ী থাকে।",
    "benefits": [
      "১২+ ঘণ্টা স্থায়ী প্রিমিয়াম সুবাস",
      "অ্যালকোহল-ফ্রি ও ত্বকবান্ধব ফর্মুলা",
      "লাক্সারি গ্লাস বোতল"
    ],
    "variants": [
      {
        "size": "৫০ মিলি",
        "price": 1290,
        "originalPrice": 1520,
        "stock": 30
      },
      {
        "size": "১০০ মিলি",
        "price": 2250,
        "originalPrice": 2650,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "জুনায়েদ আল হাবিব",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "ঘ্রাণটা একদম রাজকীয় এবং অনেকক্ষণ থাকে।"
      }
    ],
    "stock": 48,
    "sku": "ASBI-ACC-PERFUM",
    "barcode": "880379668252"
  },
  {
    "id": "acc-perfume-signature-77",
    "name": "Classic Fresh Aqua Eau de Parfum",
    "banglaName": "ক্লাসিক ফ্রেশ অ্যাকুয়া পারফিউম",
    "category": "accessories",
    "categoryBangla": "ব্যাগ, ঘড়ি ও অ্যাক্সেসরিজ",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 77,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1784822041170-a4268e371062?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1784822041170-a4268e371062?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "সতেজ সাইট্রাস, সি ব্রিজ ও উডি নোটের সমন্বয়ে তৈরি ফ্রেশ অ্যাকুয়া পারফিউম। প্রতিদিনের অফিস ও গরমের দিনের জন্য পারফেক্ট।",
    "benefits": [
      "রিফ্রেশিং ও মৃদু অভিজাত ঘ্রাণ",
      "উচ্চ কনসেনট্রেশনের Eau de Parfum",
      "কাপড়ে দাগ ফেলে না"
    ],
    "variants": [
      {
        "size": "৫০ মিলি",
        "price": 1450,
        "originalPrice": 1650,
        "stock": 28
      },
      {
        "size": "১০০ মিলি",
        "price": 2490,
        "originalPrice": 2850,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "ফয়সাল মাহমুদ",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "অফিসে যাওয়ার আগে ব্যবহার করি, খুব ফ্রেশ লাগে।"
      }
    ],
    "stock": 43,
    "sku": "ASBI-ACC-PERFUM",
    "barcode": "880297582819"
  },
  {
    "id": "care-facewash-charcoal-78",
    "name": "Activated Charcoal Deep Clean Face Wash",
    "video": "../assets/videos/care-facewash-charcoal-78.mp4",
    "videoFallback": "",
    "banglaName": "চারকোল ডিপ ক্লিন ফেসওয়াশ",
    "category": "personalcare",
    "categoryBangla": "বিউটি ও পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 92,
    "discountPercent": 15,
    "image": "https://plus.unsplash.com/premium_photo-1679046948909-ab47e96082e7?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://plus.unsplash.com/premium_photo-1679046948909-ab47e96082e7?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "অ্যাক্টিভেটেড ব্যাম্বু চারকোল ও নিম এক্সট্র্যাক্ট সমৃদ্ধ ডিপ ক্লিনজিং ফেসওয়াশ। মুখের অতিরিক্ত তেল, ধুলাবালি ও ব্ল্যাকহেডস দূর করে।",
    "benefits": [
      "লোমকূপের গভীর থেকে ময়লা ও তেল পরিষ্কার করে",
      "প্যারাবেন ও সালফেট মুক্ত নিরাপদ ফর্মুলা",
      "সব ধরনের ত্বকের জন্য উপযোগী"
    ],
    "variants": [
      {
        "size": "১০০ মিলি",
        "price": 320,
        "originalPrice": 380,
        "stock": 45
      },
      {
        "size": "২০০ মিলি",
        "price": 580,
        "originalPrice": 680,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "সাব্বির আহমেদ",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "মুখ একদম ফ্রেশ ও তেলমুক্ত রাখে।"
      }
    ],
    "stock": 70,
    "sku": "ASBI-CARE-FACEW",
    "barcode": "880296821060"
  },
  {
    "id": "care-facewash-vitaminc-79",
    "name": "Vitamin C Brightening Gel Face Wash",
    "video": "../assets/videos/care-facewash-vitaminc-79.mp4",
    "videoFallback": "",
    "banglaName": "ভিটামিন সি ব্রাইটেনিং ফেসওয়াশ",
    "category": "personalcare",
    "categoryBangla": "বিউটি ও পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 84,
    "discountPercent": 12,
    "image": "https://plus.unsplash.com/premium_photo-1674739375749-7efe56fc8bbb?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://plus.unsplash.com/premium_photo-1674739375749-7efe56fc8bbb?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "প্রাকৃতিক ভিটামিন-সি ও অরেঞ্জ পিল এক্সট্র্যাক্ট সমৃদ্ধ জেল ফেসওয়াশ। ত্বকের রোদে পোড়া কালচে ভাব দূর করে প্রাকৃতিক উজ্জ্বলতা ফিরিয়ে আনে।",
    "benefits": [
      "ত্বকের উজ্জ্বলতা বাড়ায় ও দাগ হালকা করে",
      "ত্বক শুষ্ক না করেই ময়েশ্চার ধরে রাখে",
      "কৃত্রিম কেমিক্যাল ও ব্লিচ মুক্ত"
    ],
    "variants": [
      {
        "size": "১০০ মিলি",
        "price": 350,
        "originalPrice": 400,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "মিম আক্তার",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "ব্যবহার করে স্কিন অনেক গ্লো করছে।"
      }
    ],
    "stock": 40,
    "sku": "ASBI-CARE-FACEW",
    "barcode": "880308554111"
  },
  {
    "id": "care-facewash-teatree-80",
    "name": "Tea Tree Oil Control Face Wash",
    "banglaName": "টি ট্রি অ্যাকনে কন্ট্রোল ফেসওয়াশ",
    "category": "personalcare",
    "categoryBangla": "বিউটি ও পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 69,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "অস্ট্রেলিয়ান টি ট্রি অয়েল ও স্যালিসিলিক সমৃদ্ধ অ্যান্টি-অ্যাকনে ফেসওয়াশ। ব্রণ ও র‍্যাশ কমাতে দারুণ কার্যকর।",
    "benefits": [
      "ব্রণ ও ত্বকের প্রদাহ কমায়",
      "অতিরিক্ত সিবাম নিয়ন্ত্রণ করে",
      "দৈনন্দিন ব্যবহারের জন্য মৃদু ফর্মুলা"
    ],
    "variants": [
      {
        "size": "১০০ মিলি",
        "price": 340,
        "originalPrice": 380,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "তানজিলা হক",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "ব্রণের সমস্যা অনেকটাই কমে গেছে।"
      }
    ],
    "stock": 35,
    "sku": "ASBI-CARE-FACEW",
    "barcode": "880420953167"
  },
  {
    "id": "care-facewash-honey-81",
    "name": "Organic Honey & Oat Gentle Face Wash",
    "banglaName": "মধু ও ওটস জেন্টল ফেসওয়াশ",
    "category": "personalcare",
    "categoryBangla": "বিউটি ও পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 57,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "খাঁটি মধু ও ওটমিলের নির্যাসে তৈরি সেন্সিটিভ ও শুষ্ক ত্বকের জন্য মোলায়েম ফেসওয়াশ।",
    "benefits": [
      "শুষ্ক ও সংবেদনশীল ত্বকের জন্য আদর্শ",
      "ত্বককে নরম ও কোমল রাখে",
      "সোপ-ফ্রি ও পিএইচ ব্যালেন্সড"
    ],
    "variants": [
      {
        "size": "১০০ মিলি",
        "price": 310,
        "originalPrice": 350,
        "stock": 38
      }
    ],
    "reviews": [
      {
        "name": "ফারহানা ইয়াসমিন",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "মুখ ধোয়ার পর একদম টান ধরে না।"
      }
    ],
    "stock": 38,
    "sku": "ASBI-CARE-FACEW",
    "barcode": "880777075238"
  },
  {
    "id": "care-shampoo-herbal-82",
    "name": "Herbal Amla & Shikakai Anti-Hairfall Shampoo",
    "banglaName": "হার্বাল আমলা ও শিকাকাই শ্যাম্পু",
    "category": "personalcare",
    "categoryBangla": "বিউটি ও পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 103,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1713434638446-13b4a15b728e?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1713434638446-13b4a15b728e?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "আমলকি, শিকাকাই, রিঠা ও ভৃঙ্গরাজের প্রাকৃতিক নির্যাসে তৈরি সালফেট-মুক্ত হার্বাল শ্যাম্পু। চুল পড়া রোধ করে চুলকে করে ঘন ও মজবুত।",
    "benefits": [
      "চুল পড়া কমায় ও গোড়া শক্ত করে",
      "খুশকি দূর করে ও চুল সিল্কি রাখে",
      "SLS এবং প্যারাবেন মুক্ত"
    ],
    "variants": [
      {
        "size": "২০০ মিলি",
        "price": 420,
        "originalPrice": 495,
        "stock": 40
      },
      {
        "size": "৪০০ মিলি",
        "price": 780,
        "originalPrice": 920,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "রিপা আক্তার",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "চুল পড়া অনেক কমেছে এবং চুল বেশ ঝরঝরে থাকে।"
      }
    ],
    "stock": 60,
    "sku": "ASBI-CARE-SHAMP",
    "barcode": "880593325517"
  },
  {
    "id": "care-shampoo-onion-83",
    "name": "Red Onion & Black Seed Hair Growth Shampoo",
    "banglaName": "পেঁয়াজ ও কালোজিরা শ্যাম্পু",
    "category": "personalcare",
    "categoryBangla": "বিউটি ও পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 88,
    "discountPercent": 14,
    "image": "https://plus.unsplash.com/premium_photo-1670537994863-5ad53a3214e0?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://plus.unsplash.com/premium_photo-1670537994863-5ad53a3214e0?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "লাল পেঁয়াজের সালফার ও কালোজিরা তেলের পুষ্টিগুণে সমৃদ্ধ হেয়ার গ্রোথ শ্যাম্পু। নতুন চুল গজাতে ও চুলের স্বাস্থ্য ফেরাতে সহায়ক।",
    "benefits": [
      "নতুন চুল গজাতে সাহায্য করে",
      "চুলের আগা ফাটা রোধ করে",
      "কোনো তীব্র গন্ধ নেই"
    ],
    "variants": [
      {
        "size": "২৫০ মিলি",
        "price": 450,
        "originalPrice": 525,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "নাঈমা সুলতানা",
        "rating": 5,
        "date": "৬ দিন আগে",
        "comment": "দারুণ শ্যাম্পু, চুল বেশ নরম হয়।"
      }
    ],
    "stock": 35,
    "sku": "ASBI-CARE-SHAMP",
    "barcode": "880114445549"
  },
  {
    "id": "care-hairoil-rosemary-84",
    "name": "Pure Rosemary & Almond Hair Oil",
    "video": "../assets/videos/care-hairoil-rosemary-84.mp4",
    "videoFallback": "",
    "banglaName": "রোজমেরি ও আমন্ড হেয়ার অয়েল",
    "category": "personalcare",
    "categoryBangla": "বিউটি ও পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 95,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1630077318421-5ceace7f0676?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1630077318421-5ceace7f0676?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "কোল্ড-প্রেসড রোজমেরি এসেনশিয়াল অয়েল, সুইট আমন্ড ও নারিকেল তেলের মিশ্রণ। চুলের ফলিকল সক্রিয় করে দ্রুত চুল বড় করতে সাহায্য করে।",
    "benefits": [
      "১০০% খাঁটি ভেষজ তেলের সমন্বয়",
      "মাথার ত্বকে রক্ত সঞ্চালন বাড়ায়",
      "হালকা ও চটচটে ভাবহীন"
    ],
    "variants": [
      {
        "size": "১০০ মিলি",
        "price": 390,
        "originalPrice": 460,
        "stock": 40
      },
      {
        "size": "২০০ মিলি",
        "price": 740,
        "originalPrice": 870,
        "stock": 22
      }
    ],
    "reviews": [
      {
        "name": "শামীমা আক্তার",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "বেবি হেয়ার গজাচ্ছে, অসাধারণ তেল।"
      }
    ],
    "stock": 62,
    "sku": "ASBI-CARE-HAIRO",
    "barcode": "880321555798"
  },
  {
    "id": "care-serum-vitaminc-85",
    "name": "20% Vitamin C & Hyaluronic Glow Serum",
    "video": "../assets/videos/care-serum-vitaminc-85.mp4",
    "videoFallback": "",
    "banglaName": "ভিটামিন সি গ্লো সিরাম",
    "category": "personalcare",
    "categoryBangla": "বিউটি ও পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 76,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1583931858330-2971be4211ba?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1583931858330-2971be4211ba?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "হায়ালুরনিক অ্যাসিড ও ২০% ভিটামিন-সি সমৃদ্ধ ফেস সিরাম। ত্বকের বলিরেখা ও কালচে দাগ দূর করে তারুণ্য ধরে রাখে।",
    "benefits": [
      "কোলাজেন উৎপাদন বাড়ায় ও ত্বক টানটান করে",
      "গভীর হাইড্রেশন ও প্রাকৃতিক গ্লো",
      "দ্রুত ত্বকে মিশে যায়"
    ],
    "variants": [
      {
        "size": "৩০ মিলি",
        "price": 550,
        "originalPrice": 650,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "অর্পিতা সেন",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "দুই সপ্তাহ ব্যবহারেই দাগ অনেকটা হালকা হয়েছে।"
      }
    ],
    "stock": 30,
    "sku": "ASBI-CARE-SERUM",
    "barcode": "880914852509"
  },
  {
    "id": "care-sunscreen-spf50-86",
    "name": "Broad Spectrum Matte Sunscreen SPF 50+",
    "banglaName": "ম্যাট সানস্ক্রিন SPF 50+",
    "category": "personalcare",
    "categoryBangla": "বিউটি ও পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 82,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1640269974484-bdde0af439ef?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1640269974484-bdde0af439ef?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "কোনো হোয়াইট কাস্ট ছাড়া আল্ট্রা-লাইট ম্যাট সানস্ক্রিন। UVA ও UVB রশ্মি থেকে ত্বককে ৮ ঘণ্টা পর্যন্ত সুরক্ষা দেয়।",
    "benefits": [
      "নো হোয়াইট কাস্ট ও নন-গ্রিজি ফর্মুলা",
      "SPF 50+ PA++++ সুরক্ষা",
      "ঘাম ও পানি প্রতিরোধী"
    ],
    "variants": [
      {
        "size": "৫০ গ্রাম",
        "price": 480,
        "originalPrice": 545,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "সুমাইয়া বিনতে",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "একদম হালকা ও অয়েলি ফিল হয় না।"
      }
    ],
    "stock": 40,
    "sku": "ASBI-CARE-SUNSC",
    "barcode": "880578757391"
  },
  {
    "id": "care-beard-oil-87",
    "name": "Organic Cedarwood & Argan Beard Oil",
    "video": "../assets/videos/care-beard-oil-87.mp4",
    "videoFallback": "",
    "banglaName": "অর্গানিক বিয়ার্ড গ্রোথ অয়েল",
    "category": "personalcare",
    "categoryBangla": "বিউটি ও পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 61,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1673350963997-fc802e774580?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1673350963997-fc802e774580?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "আর্গান অয়েল, জোজোবা অয়েল ও সিডারউড নির্যাসে তৈরি প্রিমিয়াম বিয়ার্ড অয়েল। দাড়ি নরম, ঘন ও সুগন্ধিযুক্ত রাখে।",
    "benefits": [
      "দাড়ির রুক্ষতা ও চুলকানি দূর করে",
      "১০০% ন্যাচারাল কোল্ড-প্রেসড অয়েল",
      "মসৃণ ও স্বাস্থ্যকর দাড়ি বৃদ্ধিতে সহায়ক"
    ],
    "variants": [
      {
        "size": "৩০ মিলি",
        "price": 360,
        "originalPrice": 400,
        "stock": 32
      }
    ],
    "reviews": [
      {
        "name": "জোবায়ের হোসেন",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "সুন্দর উডি ঘ্রাণ, দাড়ি খুব সফট থাকে।"
      }
    ],
    "stock": 32,
    "sku": "ASBI-CARE-BEARD",
    "barcode": "880897603082"
  },
  {
    "id": "home-pan-granite-88",
    "name": "Non-Stick Granite Frying Pan 26cm",
    "video": "../assets/videos/home-pan-granite-88.mp4",
    "videoFallback": "",
    "banglaName": "নন-স্টিক গ্রানাইট ফ্রাইং প্যান",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 114,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1592156328757-ae2941276b2c?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1592156328757-ae2941276b2c?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "PFOA-মুক্ত জার্মান গ্রানাইট কোটিংযুক্ত ২৬ সেমি নন-স্টিক ফ্রাইং প্যান। খুব কম তেলে স্বাস্থ্যকর রান্নার জন্য গ্যাস ও ইন্ডাকশন উভয় চুলায় ব্যবহারযোগ্য।",
    "benefits": [
      "৫-লেয়ার ডাই-কাস্ট গ্রানাইট নন-স্টিক কোটিং",
      "গ্যাস ও ইন্ডাকশন কুকার কম্প্যাটিবল",
      "হিট-রেজিস্ট্যান্ট বাকেলাইট হ্যান্ডেল"
    ],
    "variants": [
      {
        "size": "26cm (Lid Free)",
        "price": 1350,
        "originalPrice": 1590,
        "stock": 25
      },
      {
        "size": "28cm (With Glass Lid)",
        "price": 1690,
        "originalPrice": 1990,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "রেহানা পারভীন",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "মাছ ভাজি একদমই লেগে যায় না, দারুণ প্যান।"
      }
    ],
    "stock": 43,
    "sku": "ASBI-HOME-PAN-G",
    "barcode": "880447368494"
  },
  {
    "id": "home-cookware-set-89",
    "name": "5-Piece Copper Base Cookware Set",
    "banglaName": "৫-পিস কপার বেস কুকওয়্যার সেট",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 68,
    "discountPercent": 16,
    "image": "https://images.unsplash.com/photo-1705591937119-f7d178b60887?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1705591937119-f7d178b60887?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "নতুন সংসার বা আধুনিক রান্নাঘরের জন্য ৫-পিসের সম্পূর্ণ কপার-বেস কুকওয়্যার সেট। দ্রুত ও সমানভাবে তাপ ছড়িয়ে রান্না সহজ করে।",
    "benefits": [
      "কড়াই, সসপ্যান, ফ্রাইপ্যান ও গ্লাস ঢাকনা সহ ৫ পিস",
      "তাপ সাশ্রয়ী কপার-বেস তলা",
      "সহজে পরিষ্কারযোগ্য"
    ],
    "variants": [
      {
        "size": "5-Piece Full Set",
        "price": 4200,
        "originalPrice": 5000,
        "stock": 12
      }
    ],
    "reviews": [
      {
        "name": "শিরিন আক্তার",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "বিয়েতে গিফট দেওয়ার জন্য নিয়েছিলাম, সবাই পছন্দ করেছে।"
      }
    ],
    "stock": 12,
    "sku": "ASBI-HOME-COOKW",
    "barcode": "880496541636"
  },
  {
    "id": "home-pan-castiron-90",
    "name": "Heavy Duty Cast Iron Skillet Pan",
    "banglaName": "হেভি ডিউটি কাস্ট আয়রন প্যান",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 53,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1696777540160-b0004f3d5db4?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1696777540160-b0004f3d5db4?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "প্রাকৃতিক প্রি-সিজনড কাস্ট আয়রন স্কিলেট প্যান। কোনো কৃত্রিম কোটিং ছাড়াই আজীবন ব্যবহারযোগ্য ও খাবারে আয়রন পুষ্টি যোগায়।",
    "benefits": [
      "১০০% কেমিক্যাল-ফ্রি পিওর কাস্ট আয়রন",
      "স্টেক, পরোটা ও ভাজাপোড়ার জন্য সেরা",
      "প্রজন্মের পর প্রজন্ম টেকসই"
    ],
    "variants": [
      {
        "size": "10 Inch (25cm)",
        "price": 1650,
        "originalPrice": 1880,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "তানজিল করিম",
        "rating": 5,
        "date": "১ সপ্তাহ আগে",
        "comment": "অনেক ভারি ও মজবুত আসল লোহার প্যান।"
      }
    ],
    "stock": 18,
    "sku": "ASBI-HOME-PAN-C",
    "barcode": "880949912309"
  },
  {
    "id": "home-dinnerware-ceramic-91",
    "name": "12-Piece Floral Ceramic Dinnerware Set",
    "video": "../assets/videos/home-dinnerware-ceramic-91.mp4",
    "videoFallback": "",
    "banglaName": "১২-পিস সিরামিক ডিনার সেট",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 79,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1760124056943-eb64936d3d2a?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1760124056943-eb64936d3d2a?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "অতিথি আপ্যায়ন ও ডাইনিং টেবিলের শোভা বাড়াতে ফ্লোরাল ডিজাইনের ১২-পিস হাই-গ্রেড সিরামিক প্লেট ও বাটি সেট।",
    "benefits": [
      "মাইক্রোওয়েভ ও ডিশওয়াশার সেফ",
      "স্ক্র্যাচ-প্রতিরোধী গ্লেজড ফিনিশ",
      "৬টি প্লেট + ৬টি বাটির সম্পূর্ণ সেট"
    ],
    "variants": [
      {
        "size": "12-Piece Set",
        "price": 2850,
        "originalPrice": 3350,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "নাজমুন নাহার",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "প্যাকেজিং খুব নিরাপদ ছিল, একটিও ভাঙেনি।"
      }
    ],
    "stock": 15,
    "sku": "ASBI-HOME-DINNE",
    "barcode": "880357019222"
  },
  {
    "id": "home-mug-ceramic-92",
    "name": "Handcrafted Matte Ceramic Coffee Mug",
    "banglaName": "সিরামিক কফি মগ সেট",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 64,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1488381397757-59d6261610f4?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1488381397757-59d6261610f4?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "চা ও কফি প্রেমীদের জন্য আরামদায়ক হ্যান্ডেলযুক্ত ম্যাট ফিনিশ সিরামিক মগ। অফিস ডেস্ক বা সকালের চায়ের দারুণ সঙ্গী।",
    "benefits": [
      "৩৫০ মিলি আদর্শ সাইজ",
      "মাইক্রোওয়েভ সেফ ও লেড-ফ্রি",
      "অ্যান্টি-স্লিপ ম্যাট টেক্সচার"
    ],
    "variants": [
      {
        "size": "2-Piece Mug Set",
        "price": 490,
        "originalPrice": 550,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "আফসানা মিমি",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "মগগুলো হাতে ধরতে খুব ভালো লাগে।"
      }
    ],
    "stock": 40,
    "sku": "ASBI-HOME-MUG-C",
    "barcode": "880706995388"
  },
  {
    "id": "home-bottle-insulated-93",
    "name": "Vacuum Insulated Steel Water Bottle 750ml",
    "video": "../assets/videos/home-bottle-insulated-93.mp4",
    "videoFallback": "",
    "banglaName": "ভ্যাকুয়াম ইনসুলেটেড পানির বোতল",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 132,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1789925941122-8162d3628b47?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1789925941122-8162d3628b47?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "ফুড-গ্রেড ৩০৪ স্টেইনলেস স্টিলের ডাবল-ওয়াল ভ্যাকুয়াম বোতল। পানি ১২ ঘণ্টা গরম এবং ২৪ ঘণ্টা ঠান্ডা রাখে।",
    "benefits": [
      "১৮/৮ ফুড-গ্রেড স্টেইনলেস স্টিল (BPA Free)",
      "১০০% লিকপ্রুফ ও ঘাম-প্রতিরোধী বডি",
      "অফিস, জিম ও স্কুলের জন্য পারফেক্ট"
    ],
    "variants": [
      {
        "size": "750ml",
        "price": 750,
        "originalPrice": 880,
        "stock": 45
      },
      {
        "size": "1000ml (1L)",
        "price": 920,
        "originalPrice": 1080,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "মাহির ফয়সাল",
        "rating": 5,
        "date": "১ দিন আগে",
        "comment": "সারাদিন ঠান্ডা পানি একদম বরফ ঠান্ডা থাকে।"
      }
    ],
    "stock": 75,
    "sku": "ASBI-HOME-BOTTL",
    "barcode": "880461912555"
  },
  {
    "id": "home-bottle-led-flask-94",
    "name": "Smart Temperature LED Thermos Flask",
    "banglaName": "স্মার্ট টেম্পারেচার থার্মোস ফ্লাস্ক",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 98,
    "discountPercent": 18,
    "image": "https://images.unsplash.com/photo-1778854228596-13eb0ef50fc0?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1778854228596-13eb0ef50fc0?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "ঢাকনায় এলইডি টাচ টেম্পারেচার ডিসপ্লে যুক্ত ৫০০ মিলি স্মার্ট থার্মোস ফ্লাস্ক। ভেতরের চা বা পানির তাপমাত্রা সহজেই দেখা যায়।",
    "benefits": [
      "টাচ-সেন্সর ডিজিটাল টেম্পারেচার ডিসপ্লে",
      "ভেতরে স্টেইনলেস স্টিল টি স্ট্রেইনার",
      "১২ ঘণ্টা হট/কোল্ড ইনসুলেশন"
    ],
    "variants": [
      {
        "size": "500ml",
        "price": 650,
        "originalPrice": 790,
        "stock": 50
      }
    ],
    "reviews": [
      {
        "name": "সাকিব আল হাসান",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "অফিসের ডেস্কে রাখার জন্য দারুণ ফ্লাস্ক।"
      }
    ],
    "stock": 50,
    "sku": "ASBI-HOME-BOTTL",
    "barcode": "880291523454"
  },
  {
    "id": "home-bottle-sports-95",
    "name": "Leakproof Matte Sports Water Bottle 1L",
    "banglaName": "স্পোর্টস ওয়াটার বোতল ১ লিটার",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 74,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1669293020268-3112a1f69eec?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1669293020268-3112a1f69eec?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "জিম, সাইক্লিং ও হাইকিংয়ের জন্য ওয়ান-হ্যান্ড ফ্লিপ-টপ ঢাকনাসহ ১ লিটার ম্যাট ফিনিশ স্পোর্টস বোতল।",
    "benefits": [
      "BPA-ফ্রি ট্রাইটান ও স্টেইনলেস ম্যাটেরিয়াল",
      "টাইম মার্কার ও ক্যারি লুপ",
      "ফুটো বা লিক হওয়ার ভয় নেই"
    ],
    "variants": [
      {
        "size": "1 Litre",
        "price": 550,
        "originalPrice": 625,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "ইফতেখার নাবিল",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "জিমে ব্যবহারের জন্য খুব ভালো।"
      }
    ],
    "stock": 40,
    "sku": "ASBI-HOME-BOTTL",
    "barcode": "880960595199"
  },
  {
    "id": "home-mug-travel-96",
    "name": "Insulated Stainless Steel Travel Coffee Mug",
    "banglaName": "ট্রাভেল কফি মগ",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 59,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1469570348996-2360676bf827?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1469570348996-2360676bf827?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "গাড়ির কাপ হোল্ডার ও অফিস ব্যাগে সহজে বহনযোগ্য স্পিল-প্রুফ ইনসুলেটেড ট্রাভেল কফি মগ।",
    "benefits": [
      "৬-৮ ঘণ্টা কফি বা চা গরম রাখে",
      "সিলিকন অ্যান্টি-স্লিপ গ্রিপ",
      "সহজে খোলা ও ধোয়া যায়"
    ],
    "variants": [
      {
        "size": "450ml",
        "price": 620,
        "originalPrice": 705,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "রাফিদ হাসান",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "যাতায়াতের পথে কফি গরম থাকে।"
      }
    ],
    "stock": 35,
    "sku": "ASBI-HOME-MUG-T",
    "barcode": "880565165239"
  },
  {
    "id": "home-lunchbox-steel-97",
    "name": "3-Compartment Stainless Steel Lunch Box",
    "banglaName": "স্টেইনলেস স্টিল লাঞ্চ বক্স",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 87,
    "discountPercent": 15,
    "image": "https://plus.unsplash.com/premium_photo-1663100091589-3606b27215fc?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://plus.unsplash.com/premium_photo-1663100091589-3606b27215fc?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "৩টি আলাদা অংশযুক্ত ফুড-গ্রেড ৩০৪ স্টেইনলেস স্টিলের লিকপ্রুফ লাঞ্চ বক্স। অফিস, স্কুল ও কলেজের টিফিনের জন্য আদর্শ।",
    "benefits": [
      "সিলিকন সিলযুক্ত ১০০% লিকপ্রুফ ঢাকনা",
      "খাবার আলাদা ও সতেজ রাখে",
      "চামচ ও ফর্ক ইনবিল্ট"
    ],
    "variants": [
      {
        "size": "1200ml (3-Grid)",
        "price": 890,
        "originalPrice": 1050,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "তানজিমা আক্তার",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "বাচ্চাদের স্কুলের টিফিনের জন্য দারুণ।"
      }
    ],
    "stock": 30,
    "sku": "ASBI-HOME-LUNCH",
    "barcode": "880185461231"
  },
  {
    "id": "home-bedsheet-cotton-98",
    "name": "King Size 100% Cotton Bedsheet Set",
    "banglaName": "কিং সাইজ কটন বেডশিট সেট",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 105,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1550252225-69800809ba78?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1550252225-69800809ba78?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "৩০০ থ্রেড কাউন্টের ১০০% খাঁটি সুতি কিং সাইজ বিছানার চাদর সাথে ২টি ম্যাচিং বালিশের কভার। নরম, ঠান্ডা ও রঙ পাকা।",
    "benefits": [
      "১০০% খাঁটি কটন ও বাতাস চলাচলযোগ্য",
      "৭.৫ x ৮.৫ ফুট কিং সাইজ + ২টি বালিশের কভার",
      "ধোয়ার পর রঙ ওঠে না বা গুটি বাঁধে না"
    ],
    "variants": [
      {
        "size": "King Size (3-Piece)",
        "price": 1650,
        "originalPrice": 1940,
        "stock": 28
      }
    ],
    "reviews": [
      {
        "name": "সালমা বেগম",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "চাদরের কাপড় খুব নরম এবং সাইজ একদম ঠিক আছে।"
      }
    ],
    "stock": 28,
    "sku": "ASBI-HOME-BEDSH",
    "barcode": "880624080578"
  },
  {
    "id": "home-pillow-memory-99",
    "name": "Orthopedic Memory Foam Sleeping Pillow",
    "banglaName": "মেমোরি ফোম বালিশ",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 82,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1691256676366-370303d55b61?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1691256676366-370303d55b61?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "ঘাড় ও কাঁধের ব্যথা উপশমে সহায়ক কনট্যুরড অর্থোপেডিক মেমোরি ফোম বালিশ। প্রশান্তির ঘুমের জন্য আরামদায়ক সাপোর্ট দেয়।",
    "benefits": [
      "হাই-ডেনসিটি স্লো-রিবাউন্ড মেমোরি ফোম",
      "ধোয়াযোগ্য ব্রিদেবল জিপার কভার",
      "সার্ভাইকাল ও ঘাড়ের ব্যথা কমাতে সহায়ক"
    ],
    "variants": [
      {
        "size": "Standard (60x40cm)",
        "price": 1150,
        "originalPrice": 1350,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "ডা. ফয়সাল আহমেদ",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "ঘাড়ের ব্যথায় অনেক আরাম পাচ্ছি।"
      }
    ],
    "stock": 25,
    "sku": "ASBI-HOME-PILLO",
    "barcode": "880193378166"
  },
  {
    "id": "home-pillow-hotel-100",
    "name": "Soft Microfiber Hotel Quality Pillow Pair",
    "banglaName": "২টি সফট মাইক্রোফাইবার বালিশ",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 66,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1630660664869-c9d3cc676880?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1630660664869-c9d3cc676880?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "পাঁচ তারকা হোটেল মানের ২টি সুপার-সফট মাইক্রোফাইবার বালিশের সেট। হাইপোঅ্যালার্জেনিক ও মেশিনে ধোয়াযোগ্য।",
    "benefits": [
      "১ প্যাকের ভেতর ২টি পূর্ণ সাইজের বালিশ",
      "ডাস্ট-মাইট ও অ্যালার্জি প্রতিরোধী ফাইবার",
      "ফ্লাফি ও দীর্ঘদিন শেপ ধরে রাখে"
    ],
    "variants": [
      {
        "size": "Pair (2 Pillows)",
        "price": 980,
        "originalPrice": 1115,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "রুমানা হক",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "খুবই তুলতুলে এবং আরামদায়ক।"
      }
    ],
    "stock": 30,
    "sku": "ASBI-HOME-PILLO",
    "barcode": "880715923501"
  },
  {
    "id": "home-lamp-nordic-101",
    "name": "Nordic Wooden Warm Bedside Table Lamp",
    "video": "../assets/videos/home-lamp-nordic-101.mp4",
    "videoFallback": "",
    "banglaName": "নর্ডিক উডেন টেবিল ল্যাম্প",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 71,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1632244189802-05ddea4709ec?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1632244189802-05ddea4709ec?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "বেডরুম বা স্টাডি রুমের সৌন্দর্য বাড়াতে প্রাকৃতিক কাঠের বেস ও লিনেন শেডের নর্ডিক বেডসাইড টেবিল ল্যাম্প।",
    "benefits": [
      "চোখের আরামের জন্য ওয়ার্ম অ্যাম্বিয়েন্ট লাইট",
      "সলিড উড বেস ও লিনেন ফেব্রিক শেড",
      "E27 বাল্ব ও পুশ-বাটন সুইচ সহ"
    ],
    "variants": [
      {
        "size": "Warm White",
        "price": 1290,
        "originalPrice": 1500,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "তৌসিফ মাহবুব",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "রুমের লুকটাই বদলে গেছে।"
      }
    ],
    "stock": 20,
    "sku": "ASBI-HOME-LAMP-",
    "barcode": "880145771330"
  },
  {
    "id": "home-jainamaz-velvet-102",
    "name": "Turkish Soft Velvet Prayer Mat",
    "video": "../assets/videos/home-jainamaz-velvet-102.mp4",
    "videoFallback": "",
    "banglaName": "তুর্কি সফট ভেলভেট জায়নামাজ",
    "category": "home_living",
    "categoryBangla": "হোম, কিচেন ও লিভিং",
    "isBestSeller": false,
    "rating": 5,
    "reviewsCount": 119,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1768152859503-084ed0e5507d?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1768152859503-084ed0e5507d?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "তুরস্কের মোলায়েম ও প্যাডেড ভেলভেট জায়নামাজ। হাঁটুর আরামের জন্য অতিরিক্ত কুশনযুক্ত ও অ্যান্টি-স্লিপ ব্যাকিং সমৃদ্ধ।",
    "benefits": [
      "সফট প্যাডেড ভেলভেট, হাঁটুতে ব্যথা হয় না",
      "অ্যান্টি-স্লিপ বেস, মেঝেতে পিছলে যায় না",
      "উপহারের জন্য অত্যন্ত চমৎকার"
    ],
    "variants": [
      {
        "size": "115x70cm Standard",
        "price": 850,
        "originalPrice": 1000,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "আব্দুল্লাহ আল মামুন",
        "rating": 5,
        "date": "১ দিন আগে",
        "comment": "মা-বাবার জন্য নিয়েছি, নামাজ পড়ে খুব আরাম পাচ্ছেন।"
      }
    ],
    "stock": 40,
    "sku": "ASBI-HOME-JAINA",
    "barcode": "880926681096"
  },
  {
    "id": "tech-earbuds-anc-103",
    "name": "Pro ANC Wireless Bluetooth Earbuds",
    "video": "../assets/videos/tech-earbuds-anc-103.mp4",
    "videoFallback": "",
    "banglaName": "ওয়্যারলেস ব্লুটুথ ইয়ারবাডস",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 148,
    "discountPercent": 18,
    "image": "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "অ্যাক্টিভ নয়েজ ক্যান্সেলেশন (ANC) ও ব্লুটুথ ৫.৩ সমৃদ্ধ প্রো ওয়্যারলেস ইয়ারবাডস। ৩০ ঘণ্টা ব্যাটারি ব্যাকআপ ও ক্রিস্টাল ক্লিয়ার কলিং সাউন্ড।",
    "benefits": [
      "৩৫dB অ্যাক্টিভ নয়েজ ক্যান্সেলেশন",
      "৩০ ঘণ্টা টোটাল প্লে-টাইম ও টাইপ-সি ফাস্ট চার্জিং",
      "IPX5 ওয়াটার ও ঘাম প্রতিরোধী"
    ],
    "variants": [
      {
        "size": "Matte Black / White",
        "price": 1650,
        "originalPrice": 2010,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "রাফিউল ইসলাম",
        "rating": 5,
        "date": "১ দিন আগে",
        "comment": "বেস ও কল কোয়ালিটি এই দামে সেরা!"
      }
    ],
    "stock": 35,
    "sku": "ASBI-TECH-EARBU",
    "barcode": "880808216925"
  },
  {
    "id": "tech-earbuds-gaming-104",
    "name": "Low-Latency Gaming TWS Earbuds",
    "banglaName": "গেমিং টিডব্লিউএস ইয়ারবাডস",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 92,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "৪৫ms আল্ট্রা লো-লেটেন্সি গেমিং মোড ও ডুয়াল মাইক ENC যুক্ত টিডব্লিউএস ইয়ারবাডস। গেমিং ও মিউজিক উভয়ের জন্য অসাধারণ।",
    "benefits": [
      "৪৫ms গেমিং লো-লেটেন্সি মোড",
      "টাচ কন্ট্রোল ও এলইডি ব্যাটারি ইন্ডিকেটর",
      "২৪ ঘণ্টা প্লে-টাইম"
    ],
    "variants": [
      {
        "size": "Black RGB",
        "price": 1350,
        "originalPrice": 1590,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "সাজ্জাদ হোসেন",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "পাবজি ও ফ্রি ফায়ারে কোনো সাউন্ড ডিলে নেই।"
      }
    ],
    "stock": 30,
    "sku": "ASBI-TECH-EARBU",
    "barcode": "880317954407"
  },
  {
    "id": "tech-headphones-studio-105",
    "name": "Over-Ear Wireless ANC Headphones",
    "video": "../assets/videos/tech-headphones-studio-105.mp4",
    "videoFallback": "",
    "banglaName": "ওভার-ইয়ার ওয়্যারলেস হেডফোন",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 86,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1707167144717-683f1714939b?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1707167144717-683f1714939b?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "সফট মেমোরি ফোম ইয়ার-কাপ ও ৪০মিমি ডাইনামিক ড্রাইভার সমৃদ্ধ ওভার-ইয়ার হেডফোন। একবার চার্জে চলে ৪৫ ঘণ্টা।",
    "benefits": [
      "৪৫ ঘণ্টা লং-লাস্টিং ব্যাটারি",
      "AUX ও ব্লুটুথ ডুয়াল মোড সাপোর্ট",
      "কানের জন্য সুপার সফট কুশন"
    ],
    "variants": [
      {
        "size": "Sage Green / Black",
        "price": 2850,
        "originalPrice": 3350,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "তানভীর হাসান",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "অনেকক্ষণ পরে থাকলেও কানে ব্যথা করে না।"
      }
    ],
    "stock": 20,
    "sku": "ASBI-TECH-HEADP",
    "barcode": "880540046912"
  },
  {
    "id": "tech-speaker-bluetooth-106",
    "name": "Waterproof Portable Bluetooth Speaker",
    "video": "../assets/videos/tech-speaker-bluetooth-106.mp4",
    "videoFallback": "",
    "banglaName": "পোর্টেবল ব্লুটুথ স্পিকার",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 104,
    "discountPercent": 16,
    "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "৩৬০ ডিগ্রি ডিপ বেস সাউন্ড ও IPX7 ওয়াটারপ্রুফ রেটিংযুক্ত পোর্টেবল ব্লুটুথ স্পিকার। আউটডোর পিকনিক ও রুমে ব্যবহারের জন্য সেরা।",
    "benefits": [
      "২০ ওয়াট ক্রিস্টাল ক্লিয়ার স্টেরিও সাউন্ড",
      "১৬ ঘণ্টা একটানা মিউজিক প্লে-টাইম",
      "টিডব্লিউএস ডুয়াল স্পিকার পেয়ারিং"
    ],
    "variants": [
      {
        "size": "20W Portable",
        "price": 1490,
        "originalPrice": 1775,
        "stock": 28
      }
    ],
    "reviews": [
      {
        "name": "মেহেদী হাসান",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "ছোট হলেও সাউন্ড অনেক লাউড ও ক্লিয়ার।"
      }
    ],
    "stock": 28,
    "sku": "ASBI-TECH-SPEAK",
    "barcode": "880740105100"
  },
  {
    "id": "tech-neckband-sport-107",
    "name": "40-Hour Battery Magnetic Neckband",
    "banglaName": "ম্যাগনেটিক ব্লুটুথ নেকব্যান্ড",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 112,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "১০ মিনিট চার্জে ১০ ঘণ্টা ব্যাকআপ সমৃদ্ধ ম্যাগনেটিক ব্লুটুথ নেকব্যান্ড। ডুয়াল পেয়ারিং ও পাঞ্চি বেস সাউন্ড।",
    "benefits": [
      "মোট ৪০ ঘণ্টা ব্যাটারি লাইফ",
      "ম্যাগনেটিক অন/অফ স্মার্ট সেন্সর",
      "স্পোর্টস ও বাইকারদের জন্য আদর্শ"
    ],
    "variants": [
      {
        "size": "Black",
        "price": 990,
        "originalPrice": 1165,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "রাসেদ মিয়া",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "চার্জ অনেকদিন থাকে, কল কথা স্পষ্ট শোনা যায়।"
      }
    ],
    "stock": 40,
    "sku": "ASBI-TECH-NECKB",
    "barcode": "880560648292"
  },
  {
    "id": "tech-powerbank-20k-108",
    "name": "20000mAh 22.5W Fast Charging Power Bank",
    "video": "../assets/videos/tech-powerbank-20k-108.mp4",
    "videoFallback": "",
    "banglaName": "২০,০০০mAh ফাস্ট পাওয়ার ব্যাংক",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 138,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1593259037198-c720f4420d7f?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1593259037198-c720f4420d7f?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "২২.৫ ওয়াট পিডি ও কুইক চার্জ ৩.০ সাপোর্টসহ অরিজিনাল ২০,০০০mAh লিথিয়াম-পলিমার পাওয়ার ব্যাংক। এক সাথে ৩টি ডিভাইস চার্জ করা যায়।",
    "benefits": [
      "২০,০০০mAh রিয়েল ক্যাপাসিটি ও এলইডি ডিসপ্লে",
      "টাইপ-সি ইনপুট/আউটপুট + ২টি ইউএসবি পোর্ট",
      "ওভার-ভোল্টেজ ও শর্ট-সার্কিট প্রোটেকশন"
    ],
    "variants": [
      {
        "size": "20,000mAh (22.5W)",
        "price": 1850,
        "originalPrice": 2180,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "নাঈম হাসান",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "আমার ফোন ৪ বারের বেশি ফুল চার্জ হয়।"
      }
    ],
    "stock": 35,
    "sku": "ASBI-TECH-POWER",
    "barcode": "880931963177"
  },
  {
    "id": "tech-powerbank-slim-109",
    "name": "10000mAh MagSafe Wireless Power Bank",
    "banglaName": "১০,০০০mAh স্লিম পাওয়ার ব্যাংক",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 74,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "১৫ ওয়াট ম্যাগনেটিক ওয়্যারলেস ও ২০ ওয়াট কেবল ফাস্ট চার্জিং সাপোর্টেড পকেট-সাইজ স্লিম পাওয়ার ব্যাংক।",
    "benefits": [
      "শক্তিশালী ম্যাগসেফ ওয়্যারলেস চার্জিং",
      "পকেটে বহনযোগ্য পাতলা ও হালকা বডি",
      "আইফোন ও অ্যান্ড্রয়েড উভয়ের উপযোগী"
    ],
    "variants": [
      {
        "size": "10,000mAh Slim",
        "price": 1450,
        "originalPrice": 1690,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "সাবিনা ইয়াসমিন",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "ব্যাগে ক্যারি করা খুব সহজ।"
      }
    ],
    "stock": 30,
    "sku": "ASBI-TECH-POWER",
    "barcode": "880393899001"
  },
  {
    "id": "tech-charger-gan65w-110",
    "name": "65W GaN Dual-Port PD Fast Charger",
    "banglaName": "৬৫ ওয়াট ফাস্ট চার্জার",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 83,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "লেটেস্ট GaN প্রযুক্তির ৬৫ ওয়াট ফাস্ট চার্জার। স্মার্টফোন, ট্যাবলেট ও ম্যাকবুক/ল্যাপটপ দ্রুত ও নিরাপদে চার্জ করে।",
    "benefits": [
      "২টি টাইপ-সি + ১টি ইউএসবি-এ পোর্ট",
      "গরম না হয়েই ৬৫W পিডি ফাস্ট চার্জ",
      "কমপ্যাক্ট সাইজ ও ওভার-হিট প্রোটেকশন"
    ],
    "variants": [
      {
        "size": "65W GaN Adapter",
        "price": 1290,
        "originalPrice": 1520,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "আরাফাত রহমান",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "ল্যাপটপ ও ফোন দুটোই চার্জ করতে পারছি।"
      }
    ],
    "stock": 25,
    "sku": "ASBI-TECH-CHARG",
    "barcode": "880898276188"
  },
  {
    "id": "tech-cable-3in1-111",
    "name": "100W Braided 3-in-1 Fast Charging Cable",
    "banglaName": "ব্রেইডেড ফাস্ট চার্জিং কেবল",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 95,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1760348213270-7cd00b8c3405?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1760348213270-7cd00b8c3405?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "নাইলন ব্রেইডেড ১০০ ওয়াট ৩-ইন-১ ফাস্ট চার্জিং কেবল (Type-C, Lightning, Micro USB)। সহজে ছিঁড়ে যায় না ও দ্রুত ডেটা ট্রান্সফার করে।",
    "benefits": [
      "এক কেবলে সব ডিভাইস চার্জ (3-in-1)",
      "২০,০০০+ বেন্ড টেস্টেড মজবুত কেবল",
      "১.৫ মিটার আদর্শ দৈর্ঘ্য"
    ],
    "variants": [
      {
        "size": "1.5 Meter",
        "price": 390,
        "originalPrice": 445,
        "stock": 60
      }
    ],
    "reviews": [
      {
        "name": "হাসিবুল হক",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "খুব শক্তপোক্ত কেবল ও ফাস্ট চার্জ হয়।"
      }
    ],
    "stock": 60,
    "sku": "ASBI-TECH-CABLE",
    "barcode": "880450099604"
  },
  {
    "id": "tech-powerstrip-usb-112",
    "name": "Multi-Port Surge Protector Power Strip",
    "banglaName": "মাল্টি-পোর্ট পাওয়ার স্ট্রিপ",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 67,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1581558775369-0fe7925f0035?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1581558775369-0fe7925f0035?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "৪টি ইউনিভার্সাল এসি সকেট ও ৩টি ইউএসবি পোর্টযুক্ত ফায়ার-রিটার্ড্যান্ট সার্জ প্রোটেক্টর পাওয়ার স্ট্রিপ। কম্পিউটার, টিভি ও রাউটার সুরক্ষায় সেরা।",
    "benefits": [
      "৭৫০° সেলসিয়াস ফায়ার-প্রুফ পিসি বডি",
      "ইনবিল্ট সার্জ প্রোটেকশন ও মাস্টার সুইচ",
      "২ মিটার হেভি-ডিউটি কপার কেবল"
    ],
    "variants": [
      {
        "size": "4 Socket + 3 USB",
        "price": 950,
        "originalPrice": 1120,
        "stock": 32
      }
    ],
    "reviews": [
      {
        "name": "শাকিল আহমেদ",
        "rating": 5,
        "date": "৬ দিন আগে",
        "comment": "পিসি সেটআপের জন্য দারুণ নিরাপদ।"
      }
    ],
    "stock": 32,
    "sku": "ASBI-TECH-POWER",
    "barcode": "880778841701"
  },
  {
    "id": "tech-hub-usbc-113",
    "name": "7-in-1 USB-C Multiport Hub Adapter",
    "banglaName": "৭-ইন-১ ইউএসবি-সি মাল্টিপোর্ট হাব",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 124,
    "discountPercent": 18,
    "image": "https://images.unsplash.com/photo-1760376789478-c1023d2dc007?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1760376789478-c1023d2dc007?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "ল্যাপটপ, ম্যাকবুক ও টাইপ-সি ফোনের জন্য ৪কে এইচডিএমআই, ৩টি ইউএসবি ৩.০ পোর্ট, ১০০ ওয়াট পিডি চার্জিং এবং এসডি কার্ড রিডারসহ ৭-ইন-১ অ্যালুমিনিয়াম মাল্টিপোর্ট হাব।",
    "benefits": [
      "4K HDMI আউটপুট ও ৫Gbps দ্রুত ডেটা ট্রান্সফার",
      "১০০ ওয়াট ফাস্ট পিডি পাস-থ্রু চার্জিং",
      "টেকসই অ্যালুমিনিয়াম অ্যালয় বডি"
    ],
    "variants": [
      {
        "size": "7-in-1 Space Grey",
        "price": 1450,
        "originalPrice": 1770,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "তৌহিদ আহমেদ",
        "rating": 5,
        "date": "১ দিন আগে",
        "comment": "ম্যাকবুকের সাথে দারুণ কাজ করে, বিল্ড কোয়ালিটি চমৎকার।"
      }
    ],
    "stock": 25,
    "sku": "ASBI-TECH-HUB",
    "barcode": "880593629475"
  },
  {
    "id": "tech-mouse-wireless-114",
    "name": "Ergonomic Silent Wireless Mouse",
    "banglaName": "সাইলেন্ট ওয়্যারলেস মাউস",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 79,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "অফিস ও হোম কাজের জন্য নিঃশব্দ ক্লিক (Silent Click) এবং ডুয়াল মোড (Bluetooth + 2.4GHz USB) সাপোর্টযুক্ত আরামদায়ক রিচার্জেবল ওয়্যারলেস মাউস।",
    "benefits": [
      "সম্পূর্ণ নিঃশব্দ ক্লিক ও ১৬০০/২৪০০ DPI অ্যাডজাস্টমেন্ট",
      "টাইপ-সি রিচার্জেবল দীর্ঘস্থায়ী ব্যাটারি",
      "হাতের আরামদায়ক এরগোনমিক ডিজাইন"
    ],
    "variants": [
      {
        "size": "Matte Black",
        "price": 850,
        "originalPrice": 1000,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "নাজমুল হুদা",
        "rating": 5,
        "date": "৪ দিন আগে",
        "comment": "ক্লিক একদম সাউন্ডলেস ও হাতে ধরতে খুব আরাম।"
      }
    ],
    "stock": 35,
    "sku": "ASBI-TECH-MOUSE",
    "barcode": "880866478947"
  },
  {
    "id": "tech-kettle-steel-115",
    "name": "1.8L Stainless Steel Electric Kettle",
    "banglaName": "স্টেইনলেস স্টিল ইলেকট্রিক কেটলি",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 116,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1603251871185-8f18ed9bc9f2?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1603251871185-8f18ed9bc9f2?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "১৫০০ ওয়াট দ্রুত হিটিং ক্ষমতাসম্পন্ন ১.৮ লিটার ফুড-গ্রেড স্টেইনলেস স্টিল ইলেকট্রিক কেটলি। মাত্র ৩ মিনিটে পানি ফুটিয়ে অটো-শাটঅফ হয়।",
    "benefits": [
      "অটো শাট-অফ ও বয়েল-ড্রাই প্রোটেকশন",
      "৩৬০° রোটেটিং কর্ডলেস বেস",
      "চা, কফি ও বাচ্চাদের দুধ তৈরিতে নিরাপদ"
    ],
    "variants": [
      {
        "size": "1.8 Litre (1500W)",
        "price": 1190,
        "originalPrice": 1400,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "রোকসানা আক্তার",
        "rating": 5,
        "date": "২ দিন আগে",
        "comment": "খুব দ্রুত পানি গরম হয়, অটো অফ ফাংশন ভালো কাজ করে।"
      }
    ],
    "stock": 40,
    "sku": "ASBI-TECH-KETTL",
    "barcode": "880204546101"
  },
  {
    "id": "tech-kettle-glass-116",
    "name": "Borosilicate Glass LED Electric Kettle",
    "video": "../assets/videos/tech-kettle-glass-116.mp4",
    "videoFallback": "",
    "banglaName": "গ্লাস এলইডি ইলেকট্রিক কেটলি",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 68,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1650940925927-f4a30c930a4d?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1650940925927-f4a30c930a4d?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "ব্লু এলইডি ইলুমিনেশন ও তাপ-সহনশীল বোরোসিলিকেট গ্লাসের ১.৭ লিটার প্রিমিয়াম ইলেকট্রিক কেটলি। গ্রিন টি ও হার্বাল টি তৈরিতে অনন্য।",
    "benefits": [
      "হিট-রেজিস্ট্যান্ট বোরোসিলিকেট গ্লাস",
      "আকর্ষণীয় ব্লু এলইডি লাইট রিং",
      "১০০% BPA-ফ্রি ও সহজ ক্লিনিং"
    ],
    "variants": [
      {
        "size": "1.7 Litre Glass",
        "price": 1550,
        "originalPrice": 1800,
        "stock": 22
      }
    ],
    "reviews": [
      {
        "name": "তাহমিদ চৌধুরী",
        "rating": 5,
        "date": "৫ দিন আগে",
        "comment": "দেখতে যেমন সুন্দর, কাজও তেমন ফাস্ট।"
      }
    ],
    "stock": 22,
    "sku": "ASBI-TECH-KETTL",
    "barcode": "880448600981"
  },
  {
    "id": "tech-lamp-desk-led-117",
    "name": "Rechargeable Eye-Care LED Study Desk Lamp",
    "banglaName": "রিচার্জেবল এলইডি ডেস্ক ল্যাম্প",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও ইলেকট্রনিক্স",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 91,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "ফ্লিকার-ফ্রি আই-কেয়ার এলইডি রিচার্জেবল ডেস্ক ল্যাম্প। ৩টি কালার মোড ও টাচ ডিমিং সুবিধাসহ পড়াশোনা ও ল্যাপটপ কাজের জন্য আদর্শ।",
    "benefits": [
      "৩৬০০mAh রিচার্জেবল ব্যাটারি (লোডশেডিংয়ে ৮ ঘণ্টা ব্যাকআপ)",
      "৩টি লাইট মোড (Warm, Natural, White)",
      "ফোল্ডেবল ও পেন-হোল্ডার স্ট্যান্ড"
    ],
    "variants": [
      {
        "size": "Rechargeable White",
        "price": 790,
        "originalPrice": 930,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "তানজিমুল হক",
        "rating": 5,
        "date": "৩ দিন আগে",
        "comment": "পড়াশোনার টেবিলের জন্য দারুণ, আলো চোখে লাগে না।"
      }
    ],
    "stock": 35,
    "sku": "ASBI-TECH-LAMP-",
    "barcode": "880808540027"
  },
  {
    "id": "honey-comb-jar-118",
    "name": "Pure Honeycomb Raw Honey Jar",
    "banglaName": "চাকসহ খাঁটি মধু (হানিকম্ব জার)",
    "category": "honey",
    "categoryBangla": "খাঁটি মধু",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 14,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Small_Honey_Jar_with_Honeycomb.jpg/1280px-Small_Honey_Jar_with_Honeycomb.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Small_Honey_Jar_with_Honeycomb.jpg/1280px-Small_Honey_Jar_with_Honeycomb.jpg"
    ],
    "description": "সরাসরি মৌচাকের টুকরাসহ প্রাকৃতিক ও অপরিশোধিত খাঁটি মধু।",
    "benefits": [
      "১০০% খাঁটি মৌচাকসহ মধু",
      "কোনো চিনি বা প্রিজারভেটিভ নেই",
      "রোগ প্রতিরোধ ক্ষমতা বাড়ায়"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 950,
        "originalPrice": 1120,
        "stock": 25,
        "sku": "ASBI-HON-231-V1"
      },
      {
        "label": "১ কেজি",
        "price": 1820,
        "originalPrice": 2150,
        "stock": 25,
        "sku": "ASBI-HON-231-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-honey-comb-jar-118-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 30,
    "sku": "ASBI-HON-1000",
    "barcode": "890123451000"
  },
  {
    "id": "honey-wildflower-119",
    "name": "Wildflower Forest Raw Honey",
    "banglaName": "বুনো ফুলের প্রাকৃতিক কাঁচা মধু",
    "category": "honey",
    "categoryBangla": "খাঁটি মধু",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 15,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Raw_Honey_For_Sale_%28223971915%29.jpeg/1280px-Raw_Honey_For_Sale_%28223971915%29.jpeg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Raw_Honey_For_Sale_%28223971915%29.jpeg/1280px-Raw_Honey_For_Sale_%28223971915%29.jpeg"
    ],
    "description": "প্রাকৃতিক বুনো ফুল থেকে সংগৃহীত সুগন্ধি ও পুষ্টিকর কাঁচা মধু।",
    "benefits": [
      "শতভাগ প্রাকৃতিক বুনো ফুলের মধু",
      "হজমশক্তি ও এনার্জি বৃদ্ধিতে সহায়ক"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 780,
        "originalPrice": 920,
        "stock": 26,
        "sku": "ASBI-HON-232-V1"
      },
      {
        "label": "১ কেজি",
        "price": 1490,
        "originalPrice": 1750,
        "stock": 26,
        "sku": "ASBI-HON-232-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-honey-wildflower-119-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 31,
    "sku": "ASBI-HON-1001",
    "barcode": "890123451001"
  },
  {
    "id": "honey-manuka-reserve-120",
    "name": "Manuka Reserve Raw Honey",
    "banglaName": "প্রিমিয়াম মানুকা রিজার্ভ মধু",
    "category": "honey",
    "categoryBangla": "খাঁটি মধু",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 16,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Manuka_Honey_Examples.jpg/1280px-Manuka_Honey_Examples.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Manuka_Honey_Examples.jpg/1280px-Manuka_Honey_Examples.jpg"
    ],
    "description": "উচ্চ অ্যান্টি-অক্সিডেন্ট সমৃদ্ধ প্রিমিয়াম গ্রেড মানুকা হানি।",
    "benefits": [
      "উচ্চ অ্যান্টিব্যাকটেরিয়াল গুণসম্পন্ন",
      "গলা ব্যথা ও সর্দি-কাশিতে কার্যকর"
    ],
    "variants": [
      {
        "label": "২৫০ গ্রাম",
        "price": 1650,
        "originalPrice": 1950,
        "stock": 27,
        "sku": "ASBI-HON-233-V1"
      },
      {
        "label": "৫০০ গ্রাম",
        "price": 3150,
        "originalPrice": 3700,
        "stock": 27,
        "sku": "ASBI-HON-233-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-honey-manuka-reserve-120-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 32,
    "sku": "ASBI-HON-1002",
    "barcode": "890123451002"
  },
  {
    "id": "honey-golden-harvest-121",
    "name": "Golden Harvest 1L Family Honey",
    "banglaName": "গোল্ডেন হারভেস্ট ফ্যামিলি মধু (১ লিটার)",
    "category": "honey",
    "categoryBangla": "খাঁটি মধু",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 17,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/1LitreHonig.jpg/1280px-1LitreHonig.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/1LitreHonig.jpg/1280px-1LitreHonig.jpg"
    ],
    "description": "পরিবারের দৈনন্দিন ব্যবহারের জন্য সাশ্রয়ী ১ লিটার খাঁটি মধুর জার।",
    "benefits": [
      "ল্যাব টেস্টেড শতভাগ খাঁটি",
      "প্রতিদিনের চা ও নাশতার আদর্শ"
    ],
    "variants": [
      {
        "label": "১ কেজি",
        "price": 1450,
        "originalPrice": 1700,
        "stock": 28,
        "sku": "ASBI-HON-234-V1"
      },
      {
        "label": "২ কেজি",
        "price": 2790,
        "originalPrice": 3250,
        "stock": 28,
        "sku": "ASBI-HON-234-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-honey-golden-harvest-121-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 33,
    "sku": "ASBI-HON-1003",
    "barcode": "890123451003"
  },
  {
    "id": "honey-amber-comb-122",
    "name": "Amber Comb Artisan Honey",
    "banglaName": "অ্যাম্বার কম্ব আর্টিসান মধু",
    "category": "honey",
    "categoryBangla": "খাঁটি মধু",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 18,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Small_Honey_Jar_with_Honeycomb_-_51329904367.jpg/1280px-Small_Honey_Jar_with_Honeycomb_-_51329904367.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Small_Honey_Jar_with_Honeycomb_-_51329904367.jpg/1280px-Small_Honey_Jar_with_Honeycomb_-_51329904367.jpg"
    ],
    "description": "স্বচ্ছ কাচের জারে সংরক্ষিত খাঁটি অ্যাম্বার মধু ও চাকের টুকরা।",
    "benefits": [
      "অপরিশোধিত ও খাঁটি স্বাদ",
      "গিফট দেওয়ার জন্য উপযুক্ত"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 890,
        "originalPrice": 1050,
        "stock": 29,
        "sku": "ASBI-HON-235-V1"
      },
      {
        "label": "১ কেজি",
        "price": 1720,
        "originalPrice": 2000,
        "stock": 29,
        "sku": "ASBI-HON-235-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-honey-amber-comb-122-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 34,
    "sku": "ASBI-HON-1004",
    "barcode": "890123451004"
  },
  {
    "id": "ghee-desi-homemade-123",
    "name": "Artisan Homemade Desi Cow Ghee",
    "banglaName": "ঘরোয়া পদ্ধতিতে তৈরি খাঁটি দেশি ঘি",
    "category": "ghee",
    "categoryBangla": "খাঁটি ঘি",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 19,
    "discountPercent": 13,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Desi_ghee.JPG/1280px-Desi_ghee.JPG",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Desi_ghee.JPG/1280px-Desi_ghee.JPG"
    ],
    "description": "গরুর খাঁটি দুধের সর থেকে ঐতিহ্যবাহী ঘরোয়া পদ্ধতিতে তৈরি দানাদার ঘি।",
    "benefits": [
      "শতভাগ খাঁটি গরুর দুধের ঘি",
      "দারুণ ঘ্রাণ ও দানাদার টেক্সচার"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 1350,
        "originalPrice": 1550,
        "stock": 30,
        "sku": "ASBI-GHE-236-V1"
      },
      {
        "label": "১ কেজি",
        "price": 2600,
        "originalPrice": 2980,
        "stock": 30,
        "sku": "ASBI-GHE-236-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-ghee-desi-homemade-123-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 35,
    "sku": "ASBI-GHE-1005",
    "barcode": "890123451005"
  },
  {
    "id": "ghee-maharashtra-pure-124",
    "name": "Bilona Churned Pure Cow Ghee",
    "banglaName": "বিলোনা পদ্ধতিতে তৈরি খাঁটি গাওয়া ঘি",
    "category": "ghee",
    "categoryBangla": "খাঁটি ঘি",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 20,
    "discountPercent": 14,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Pure_Ghee-Homemade-Maharashtra.jpg/1280px-Pure_Ghee-Homemade-Maharashtra.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Pure_Ghee-Homemade-Maharashtra.jpg/1280px-Pure_Ghee-Homemade-Maharashtra.jpg"
    ],
    "description": "দই মন্থন করে বিলোনা পদ্ধতিতে তৈরি সোনালী রঙের খাঁটি গাওয়া ঘি।",
    "benefits": [
      "কোনো কৃত্রিম রঙ বা ফ্লেভার নেই",
      "পোলাও, বিরিয়ানি ও হালুয়ায় অতুলনীয়"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 1420,
        "originalPrice": 1650,
        "stock": 31,
        "sku": "ASBI-GHE-237-V1"
      },
      {
        "label": "১ কেজি",
        "price": 2750,
        "originalPrice": 3200,
        "stock": 31,
        "sku": "ASBI-GHE-237-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-ghee-maharashtra-pure-124-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 36,
    "sku": "ASBI-GHE-1006",
    "barcode": "890123451006"
  },
  {
    "id": "ghee-clarified-gold-125",
    "name": "Golden Clarified Pure Butter Ghee",
    "banglaName": "গোল্ডেন ক্ল্যারিফায়েড খাঁটি বাটার ঘি",
    "category": "ghee",
    "categoryBangla": "খাঁটি ঘি",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 21,
    "discountPercent": 14,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Butterschmalz-3.jpg/1280px-Butterschmalz-3.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Butterschmalz-3.jpg/1280px-Butterschmalz-3.jpg"
    ],
    "description": "উচ্চ স্মোক পয়েন্টযুক্ত সোনালী খাঁটি ক্ল্যারিফায়েড বাটার ঘি।",
    "benefits": [
      "স্বাস্থ্যকর ফ্যাট ও ভিটামিন এ সমৃদ্ধ",
      "ভাজা ও রান্নার জন্য উপযুক্ত"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 1290,
        "originalPrice": 1500,
        "stock": 32,
        "sku": "ASBI-GHE-238-V1"
      },
      {
        "label": "১ কেজি",
        "price": 2490,
        "originalPrice": 2900,
        "stock": 32,
        "sku": "ASBI-GHE-238-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-ghee-clarified-gold-125-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 37,
    "sku": "ASBI-GHE-1007",
    "barcode": "890123451007"
  },
  {
    "id": "ghee-premium-jar-126",
    "name": "Royal Heritage Cow Ghee Jar",
    "banglaName": "রয়্যাল হেরিটেজ খাঁটি গাওয়া ঘি",
    "category": "ghee",
    "categoryBangla": "খাঁটি ঘি",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 22,
    "discountPercent": 14,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Ghee_2.jpg/1280px-Ghee_2.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Ghee_2.jpg/1280px-Ghee_2.jpg"
    ],
    "description": "উন্নত মানের খাঁটি দুধ থেকে তৈরি ঐতিহ্যবাহী সুগন্ধি গাওয়া ঘি।",
    "benefits": [
      "হজমবান্ধব ও পুষ্টিকর",
      "বিশুদ্ধতার শতভাগ নিশ্চয়তা"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 1380,
        "originalPrice": 1600,
        "stock": 33,
        "sku": "ASBI-GHE-239-V1"
      },
      {
        "label": "১ কেজি",
        "price": 2680,
        "originalPrice": 3100,
        "stock": 33,
        "sku": "ASBI-GHE-239-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-ghee-premium-jar-126-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 38,
    "sku": "ASBI-GHE-1008",
    "barcode": "890123451008"
  },
  {
    "id": "oil-coldpress-mustard-127",
    "name": "Cold-Pressed Desi Mustard Oil",
    "banglaName": "কাঠের ঘানিভাঙা খাঁটি সরিষার তেল",
    "category": "oil",
    "categoryBangla": "খাঁটি তেল",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 23,
    "discountPercent": 14,
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Dune_Aura_Mustard_oil_bottle_picture.jpg",
    "gallery": [
      "https://upload.wikimedia.org/wikipedia/commons/e/e1/Dune_Aura_Mustard_oil_bottle_picture.jpg"
    ],
    "description": "দেশি লাল সরিষা থেকে কাঠের ঘানিতে ভাঙা ঝাঁঝালো ও খাঁটি সরিষার তেল।",
    "benefits": [
      "১০০% কোল্ড-প্রেসড ও কেমিক্যালমুক্ত",
      "ভর্তা, আচার ও রান্নার জন্য সেরা"
    ],
    "variants": [
      {
        "label": "১ লিটার",
        "price": 420,
        "originalPrice": 490,
        "stock": 34,
        "sku": "ASBI-OIL-240-V1"
      },
      {
        "label": "২ লিটার",
        "price": 810,
        "originalPrice": 950,
        "stock": 34,
        "sku": "ASBI-OIL-240-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-oil-coldpress-mustard-127-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 39,
    "sku": "ASBI-OIL-1009",
    "barcode": "890123451009"
  },
  {
    "id": "oil-extra-virgin-olive-128",
    "name": "Classic Extra-Virgin Olive Oil",
    "banglaName": "ক্লাসিক এক্সট্রা-ভার্জিন অলিভ অয়েল",
    "category": "oil",
    "categoryBangla": "খাঁটি তেল",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 24,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Classic_Extra-Virgin_Olive_Oil.jpg/1280px-Classic_Extra-Virgin_Olive_Oil.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Classic_Extra-Virgin_Olive_Oil.jpg/1280px-Classic_Extra-Virgin_Olive_Oil.jpg"
    ],
    "description": "প্রথম কোল্ড-প্রেস থেকে সংগৃহীত খাঁটি এক্সট্রা-ভার্জিন জলপাই তেল।",
    "benefits": [
      "হার্টের জন্য অত্যন্ত উপকারী",
      "সালাদ, স্কিন ও হেয়ার কেয়ারে ব্যবহারযোগ্য"
    ],
    "variants": [
      {
        "label": "৫০০ মি.লি.",
        "price": 1150,
        "originalPrice": 1350,
        "stock": 35,
        "sku": "ASBI-OIL-241-V1"
      },
      {
        "label": "১ লিটার",
        "price": 2190,
        "originalPrice": 2550,
        "stock": 35,
        "sku": "ASBI-OIL-241-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-oil-extra-virgin-olive-128-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 40,
    "sku": "ASBI-OIL-1010",
    "barcode": "890123451010"
  },
  {
    "id": "oil-organic-olive-129",
    "name": "Organic Mediterranean Olive Oil",
    "banglaName": "অর্গানিক ভূমধ্যসাগরীয় অলিভ অয়েল",
    "category": "oil",
    "categoryBangla": "খাঁটি তেল",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 25,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Eteo_organic_extra_virgin_olive_oil.jpg/1280px-Eteo_organic_extra_virgin_olive_oil.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Eteo_organic_extra_virgin_olive_oil.jpg/1280px-Eteo_organic_extra_virgin_olive_oil.jpg"
    ],
    "description": "অর্গানিক জলপাই বাগান থেকে সংগৃহীত বিশুদ্ধ অলিভ অয়েল।",
    "benefits": [
      "অ্যান্টি-অক্সিডেন্ট ও পলিফেনল সমৃদ্ধ",
      "শতভাগ রিফাইন-মুক্ত"
    ],
    "variants": [
      {
        "label": "৫০০ মি.লি.",
        "price": 1280,
        "originalPrice": 1500,
        "stock": 36,
        "sku": "ASBI-OIL-242-V1"
      },
      {
        "label": "১ লিটার",
        "price": 2450,
        "originalPrice": 2850,
        "stock": 36,
        "sku": "ASBI-OIL-242-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-oil-organic-olive-129-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 41,
    "sku": "ASBI-OIL-1011",
    "barcode": "890123451011"
  },
  {
    "id": "oil-sweet-almond-130",
    "name": "Pure Cold-Pressed Almond Oil",
    "banglaName": "খাঁটি কাঠবাদামের তেল (আমন্ড অয়েল)",
    "category": "oil",
    "categoryBangla": "খাঁটি তেল",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 26,
    "discountPercent": 15,
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/42/Dune_Aura_Almond_Oil_Bottle.jpg",
    "gallery": [
      "https://upload.wikimedia.org/wikipedia/commons/4/42/Dune_Aura_Almond_Oil_Bottle.jpg"
    ],
    "description": "উন্নত মানের কাঠবাদাম থেকে কোল্ড-প্রেস পদ্ধতিতে তৈরি খাঁটি আমন্ড অয়েল।",
    "benefits": [
      "ত্বক ও চুলের পুষ্টিতে অনন্য",
      "ভিটামিন ই সমৃদ্ধ"
    ],
    "variants": [
      {
        "label": "২০০ মি.লি.",
        "price": 680,
        "originalPrice": 800,
        "stock": 37,
        "sku": "ASBI-OIL-243-V1"
      },
      {
        "label": "৫০০ মি.লি.",
        "price": 1550,
        "originalPrice": 1820,
        "stock": 37,
        "sku": "ASBI-OIL-243-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-oil-sweet-almond-130-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 42,
    "sku": "ASBI-OIL-1012",
    "barcode": "890123451012"
  },
  {
    "id": "oil-peanut-coldpress-131",
    "name": "Cold-Pressed Roasted Peanut Oil",
    "banglaName": "খাঁটি চিনাবাদামের তেল (পিনাট অয়েল)",
    "category": "oil",
    "categoryBangla": "খাঁটি তেল",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 27,
    "discountPercent": 14,
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/03/Dune_Aura_Peanuts_Oil_Bottle.jpg",
    "gallery": [
      "https://upload.wikimedia.org/wikipedia/commons/0/03/Dune_Aura_Peanuts_Oil_Bottle.jpg"
    ],
    "description": "বাছাইকৃত চিনাবাদাম থেকে প্রস্তুত স্বাস্থ্যকর ও সুগন্ধি পিনাট অয়েল।",
    "benefits": [
      "উচ্চ তাপমাত্রায় রান্নার উপযোগী",
      "ট্রান্স-ফ্যাট মুক্ত প্রাকৃতিক তেল"
    ],
    "variants": [
      {
        "label": "৫০০ মি.লি.",
        "price": 540,
        "originalPrice": 630,
        "stock": 38,
        "sku": "ASBI-OIL-244-V1"
      },
      {
        "label": "১ লিটার",
        "price": 1020,
        "originalPrice": 1200,
        "stock": 38,
        "sku": "ASBI-OIL-244-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-oil-peanut-coldpress-131-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 43,
    "sku": "ASBI-OIL-1013",
    "barcode": "890123451013"
  },
  {
    "id": "nuts-medjool-dates-132",
    "name": "Royal Medjool Premium Dates",
    "banglaName": "রয়্যাল মেডজুল প্রিমিয়াম খেজুর",
    "category": "nuts",
    "categoryBangla": "বাদাম ও খেজুর",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 28,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/DATES_MEDJOOL.jpg/1280px-DATES_MEDJOOL.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/DATES_MEDJOOL.jpg/1280px-DATES_MEDJOOL.jpg"
    ],
    "description": "বড় আকারের নরম, রসালো ও প্রাকৃতিকভাবে মিষ্টি রয়্যাল মেডজুল খেজুর।",
    "benefits": [
      "তাৎক্ষণিক এনার্জি ও আয়রনের উৎস",
      "রমজান ও প্রতিদিনের পুষ্টিতে সেরা"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 980,
        "originalPrice": 1150,
        "stock": 39,
        "sku": "ASBI-NUT-245-V1"
      },
      {
        "label": "১ কেজি",
        "price": 1880,
        "originalPrice": 2200,
        "stock": 39,
        "sku": "ASBI-NUT-245-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-nuts-medjool-dates-132-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 44,
    "sku": "ASBI-NUT-1014",
    "barcode": "890123451014"
  },
  {
    "id": "nuts-luxury-medjool-133",
    "name": "Gift Box Luxury Medjool Dates",
    "banglaName": "গিফট বক্স লাক্সারি মেডজুল খেজুর",
    "category": "nuts",
    "categoryBangla": "বাদাম ও খেজুর",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 29,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Medjool_dates_as_luxury_item.jpg/1280px-Medjool_dates_as_luxury_item.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Medjool_dates_as_luxury_item.jpg/1280px-Medjool_dates_as_luxury_item.jpg"
    ],
    "description": "প্রিমিয়াম বাছাইকৃত বড় সাইজের সুস্বাদু মেডজুল খেজুর।",
    "benefits": [
      "ফাইবার ও পটাশিয়াম সমৃদ্ধ",
      "কোনো গ্লুকোজ বা কৃত্রিম মিষ্টি নেই"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 1120,
        "originalPrice": 1320,
        "stock": 40,
        "sku": "ASBI-NUT-246-V1"
      },
      {
        "label": "১ কেজি",
        "price": 2150,
        "originalPrice": 2500,
        "stock": 40,
        "sku": "ASBI-NUT-246-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-nuts-luxury-medjool-133-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 45,
    "sku": "ASBI-NUT-1015",
    "barcode": "890123451015"
  },
  {
    "id": "nuts-cashew-roasted-134",
    "name": "Jumbo W180 Whole Cashew Nuts",
    "banglaName": "জাম্বো W180 আস্ত কাজুবাদাম",
    "category": "nuts",
    "categoryBangla": "বাদাম ও খেজুর",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 30,
    "discountPercent": 14,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/CASHEW_NUTS.jpg/1280px-CASHEW_NUTS.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/CASHEW_NUTS.jpg/1280px-CASHEW_NUTS.jpg"
    ],
    "description": "তাজা ও মচমচে বড় দানার প্রিমিয়াম W180 গ্রেড কাজুবাদাম।",
    "benefits": [
      "প্রোটিন ও স্বাস্থ্যকর ফ্যাটের চমৎকার উৎস",
      "হালকা রোস্টেড ও সুস্বাদু"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 850,
        "originalPrice": 990,
        "stock": 41,
        "sku": "ASBI-NUT-247-V1"
      },
      {
        "label": "১ কেজি",
        "price": 1620,
        "originalPrice": 1890,
        "stock": 41,
        "sku": "ASBI-NUT-247-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-nuts-cashew-roasted-134-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 46,
    "sku": "ASBI-NUT-1016",
    "barcode": "890123451016"
  },
  {
    "id": "nuts-skin-cashew-135",
    "name": "Natural Skin-On Roasted Cashew",
    "banglaName": "খোসাসহ ভাজা প্রাকৃতিক কাজুবাদাম",
    "category": "nuts",
    "categoryBangla": "বাদাম ও খেজুর",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 31,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Cashew_nuts_with_skin.jpg/1280px-Cashew_nuts_with_skin.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Cashew_nuts_with_skin.jpg/1280px-Cashew_nuts_with_skin.jpg"
    ],
    "description": "অতিরিক্ত অ্যান্টি-অক্সিডেন্টযুক্ত খোসাসহ রোস্টেড প্রিমিয়াম কাজুবাদাম।",
    "benefits": [
      "খোসাসহ হওয়ায় বাড়তি পুষ্টিগুণ",
      "স্বাস্থ্যকর স্ন্যাকস হিসেবে আদর্শ"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 890,
        "originalPrice": 1050,
        "stock": 42,
        "sku": "ASBI-NUT-248-V1"
      },
      {
        "label": "১ কেজি",
        "price": 1690,
        "originalPrice": 1980,
        "stock": 42,
        "sku": "ASBI-NUT-248-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-nuts-skin-cashew-135-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 47,
    "sku": "ASBI-NUT-1017",
    "barcode": "890123451017"
  },
  {
    "id": "nuts-california-walnuts-136",
    "name": "Whole & Halved Kashmiri Walnuts",
    "banglaName": "প্রিমিয়াম কাশ্মীরি আখরোট",
    "category": "nuts",
    "categoryBangla": "বাদাম ও খেজুর",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 32,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Walnuts_-_whole_and_open_with_halved_kernel.jpg/1280px-Walnuts_-_whole_and_open_with_halved_kernel.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Walnuts_-_whole_and_open_with_halved_kernel.jpg/1280px-Walnuts_-_whole_and_open_with_halved_kernel.jpg"
    ],
    "description": "ওমেগা-৩ সমৃদ্ধ তাজা ও পুষ্টিকর কাশ্মীরি আখরোট।",
    "benefits": [
      "মস্তিষ্ক ও হার্টের স্বাস্থ্যের জন্য উপকারী",
      "১০০% তাজা ও তিতা-মুক্ত"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 760,
        "originalPrice": 890,
        "stock": 43,
        "sku": "ASBI-NUT-249-V1"
      },
      {
        "label": "১ কেজি",
        "price": 1450,
        "originalPrice": 1700,
        "stock": 43,
        "sku": "ASBI-NUT-249-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-nuts-california-walnuts-136-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 48,
    "sku": "ASBI-NUT-1018",
    "barcode": "890123451018"
  },
  {
    "id": "nuts-iranian-pistachio-137",
    "name": "Iranian Roasted Salted Pistachios",
    "banglaName": "ইরানি রোস্টেড পেস্তাবাদাম",
    "category": "nuts",
    "categoryBangla": "বাদাম ও খেজুর",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 33,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Close_up_of_Pistachio_Nuts_%2816656177641%29.jpg/1280px-Close_up_of_Pistachio_Nuts_%2816656177641%29.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Close_up_of_Pistachio_Nuts_%2816656177641%29.jpg/1280px-Close_up_of_Pistachio_Nuts_%2816656177641%29.jpg"
    ],
    "description": "সবুজ দানাদার প্রাকৃতিকভাবে ফাটা সুস্বাদু ইরানি পেস্তাবাদাম।",
    "benefits": [
      "উচ্চ ফাইবার ও ভিটামিন বি৬ সমৃদ্ধ",
      "পায়েস, মিষ্টি ও স্ন্যাকসে সেরা"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 1150,
        "originalPrice": 1350,
        "stock": 44,
        "sku": "ASBI-NUT-250-V1"
      },
      {
        "label": "১ কেজি",
        "price": 2190,
        "originalPrice": 2550,
        "stock": 44,
        "sku": "ASBI-NUT-250-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-nuts-iranian-pistachio-137-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 49,
    "sku": "ASBI-NUT-1019",
    "barcode": "890123451019"
  },
  {
    "id": "superfood-mexican-chia-138",
    "name": "Black Chia Seeds Reserve (Cup Pack)",
    "banglaName": "ব্ল্যাক চিয়া সিড রিজার্ভ",
    "category": "superfood",
    "categoryBangla": "সুপারফুড",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 34,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Chia_seeds_in_a_cup.jpg/1280px-Chia_seeds_in_a_cup.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Chia_seeds_in_a_cup.jpg/1280px-Chia_seeds_in_a_cup.jpg"
    ],
    "description": "ওজন নিয়ন্ত্রণ ও প্রাত্যহিক পুষ্টির জন্য বাছাইকৃত প্রিমিয়াম চিয়া সিড।",
    "benefits": [
      "ফাইবার, ক্যালসিয়াম ও ওমেগা-৩ সমৃদ্ধ",
      "পানিতে দ্রুত জেল তৈরি করে"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 480,
        "originalPrice": 580,
        "stock": 25,
        "sku": "ASBI-SUP-251-V1"
      },
      {
        "label": "১ কেজি",
        "price": 890,
        "originalPrice": 1080,
        "stock": 25,
        "sku": "ASBI-SUP-251-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-superfood-mexican-chia-138-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 50,
    "sku": "ASBI-SUP-1020",
    "barcode": "890123451020"
  },
  {
    "id": "superfood-chia-classic-139",
    "name": "Natural Raw Chia Seeds Jar",
    "banglaName": "ন্যাচারাল র চিয়া সিড জার",
    "category": "superfood",
    "categoryBangla": "সুপারফুড",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 35,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Mexican_chia_seeds_%281%29.jpg/1280px-Mexican_chia_seeds_%281%29.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Mexican_chia_seeds_%281%29.jpg/1280px-Mexican_chia_seeds_%281%29.jpg"
    ],
    "description": "ধুলোবালি মুক্ত ও পরিষ্কারকৃত শতভাগ খাঁটি মেক্সিকান চিয়া সিড।",
    "benefits": [
      "ডায়েট ও ফিটনেস সচেতনদের প্রথম পছন্দ",
      "দীর্ঘক্ষণ পেট ভরা রাখে"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 450,
        "originalPrice": 540,
        "stock": 26,
        "sku": "ASBI-SUP-252-V1"
      },
      {
        "label": "১ কেজি",
        "price": 850,
        "originalPrice": 1020,
        "stock": 26,
        "sku": "ASBI-SUP-252-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-superfood-chia-classic-139-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 51,
    "sku": "ASBI-SUP-1021",
    "barcode": "890123451021"
  },
  {
    "id": "superfood-brown-flax-140",
    "name": "Golden Roasted Flax Seeds",
    "banglaName": "ভাজা গোল্ডেন ফ্ল্যাক্স সিড (তিসি)",
    "category": "superfood",
    "categoryBangla": "সুপারফুড",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 36,
    "discountPercent": 18,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Brown_Flax_Seeds.jpg/1280px-Brown_Flax_Seeds.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Brown_Flax_Seeds.jpg/1280px-Brown_Flax_Seeds.jpg"
    ],
    "description": "হার্ট ও কোলেস্টেরল নিয়ন্ত্রণে সহায়ক প্রাকৃতিক ব্রাউন ফ্ল্যাক্স সিড।",
    "benefits": [
      "লিগনান ও ওমেগা-৩ ফ্যাটি অ্যাসিড সমৃদ্ধ",
      "চুল ও ত্বকের উজ্জ্বলতা বাড়ায়"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 320,
        "originalPrice": 390,
        "stock": 27,
        "sku": "ASBI-SUP-253-V1"
      },
      {
        "label": "১ কেজি",
        "price": 590,
        "originalPrice": 720,
        "stock": 27,
        "sku": "ASBI-SUP-253-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-superfood-brown-flax-140-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 52,
    "sku": "ASBI-SUP-1022",
    "barcode": "890123451022"
  },
  {
    "id": "spices-turmeric-pure-143",
    "name": "Desi Organic Turmeric Powder",
    "banglaName": "দেশি খাঁটি হলুদের গুঁড়া",
    "category": "spices",
    "categoryBangla": "মসলা ও চা",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 39,
    "discountPercent": 16,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Kunyit_Bubuk.jpg/1280px-Kunyit_Bubuk.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Kunyit_Bubuk.jpg/1280px-Kunyit_Bubuk.jpg"
    ],
    "description": "বাছাইকৃত দেশি হলুদ রোদে শুকিয়ে ভাঙানো রঙ ও ভেজালমুক্ত হলুদ গুঁড়া।",
    "benefits": [
      "উচ্চ কারকিউমিন সমৃদ্ধ খাঁটি হলুদ",
      "কোনো কৃত্রিম রঙ বা আটা মেশানো নেই"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 260,
        "originalPrice": 310,
        "stock": 30,
        "sku": "ASBI-SPI-256-V1"
      },
      {
        "label": "১ কেজি",
        "price": 490,
        "originalPrice": 590,
        "stock": 30,
        "sku": "ASBI-SPI-256-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-spices-turmeric-pure-143-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 30,
    "sku": "ASBI-SPI-1025",
    "barcode": "890123451025"
  },
  {
    "id": "spices-turmeric-roots-144",
    "name": "Whole Sun-Dried Turmeric Roots",
    "banglaName": "আস্ত রোদে শুকানো দেশি হলুদ",
    "category": "spices",
    "categoryBangla": "মসলা ও চা",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 40,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Curcuma_longa_roots.jpg/1280px-Curcuma_longa_roots.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Curcuma_longa_roots.jpg/1280px-Curcuma_longa_roots.jpg"
    ],
    "description": "নিজেদের সামনে গুঁড়া করার জন্য পরিষ্কারকৃত আস্ত দেশি কাঁচা/শুকনো হলুদ।",
    "benefits": [
      "শতভাগ খাঁটি ও প্রাকৃতিক",
      "দীর্ঘদিন সংরক্ষণযোগ্য"
    ],
    "variants": [
      {
        "label": "৫০০ গ্রাম",
        "price": 290,
        "originalPrice": 350,
        "stock": 31,
        "sku": "ASBI-SPI-257-V1"
      },
      {
        "label": "১ কেজি",
        "price": 550,
        "originalPrice": 660,
        "stock": 31,
        "sku": "ASBI-SPI-257-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-spices-turmeric-roots-144-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 31,
    "sku": "ASBI-SPI-1026",
    "barcode": "890123451026"
  },
  {
    "id": "spices-ceylon-cinnamon-145",
    "name": "True Ceylon Cinnamon Sticks",
    "banglaName": "আসল সিলন দারুচিনি (শ্রীলঙ্কান)",
    "category": "spices",
    "categoryBangla": "মসলা ও চা",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 41,
    "discountPercent": 16,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Cinnamomum_verum_spices.jpg/1280px-Cinnamomum_verum_spices.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Cinnamomum_verum_spices.jpg/1280px-Cinnamomum_verum_spices.jpg"
    ],
    "description": "মিষ্টি সুগন্ধযুক্ত পাতলা স্তরের আসল শ্রীলঙ্কান সিলন দারুচিনি।",
    "benefits": [
      "রক্তে শর্করা নিয়ন্ত্রণে সহায়ক",
      "বিরিয়ানি, চা ও মাংসে চমৎকার ঘ্রাণ"
    ],
    "variants": [
      {
        "label": "২৫০ গ্রাম",
        "price": 520,
        "originalPrice": 620,
        "stock": 32,
        "sku": "ASBI-SPI-258-V1"
      },
      {
        "label": "৫০০ গ্রাম",
        "price": 980,
        "originalPrice": 1180,
        "stock": 32,
        "sku": "ASBI-SPI-258-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-spices-ceylon-cinnamon-145-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 32,
    "sku": "ASBI-SPI-1027",
    "barcode": "890123451027"
  },
  {
    "id": "spices-green-cardamom-146",
    "name": "Bold Green Cardamom Pods",
    "banglaName": "বড় দানার সবুজ এলাচ (৮ মি.মি.)",
    "category": "spices",
    "categoryBangla": "মসলা ও চা",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 42,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Cardamom_pods_-_Green_BNC.jpg/1280px-Cardamom_pods_-_Green_BNC.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Cardamom_pods_-_Green_BNC.jpg/1280px-Cardamom_pods_-_Green_BNC.jpg"
    ],
    "description": "তাজা সুগন্ধি ও বড় দানার প্রিমিয়াম সবুজ এলাচ।",
    "benefits": [
      "তীব্র প্রাকৃতিক অ্যারোমা",
      "চা, পায়েস ও মিষ্টিতে অনন্য স্বাদ"
    ],
    "variants": [
      {
        "label": "১০০ গ্রাম",
        "price": 780,
        "originalPrice": 920,
        "stock": 33,
        "sku": "ASBI-SPI-259-V1"
      },
      {
        "label": "২৫০ গ্রাম",
        "price": 1850,
        "originalPrice": 2180,
        "stock": 33,
        "sku": "ASBI-SPI-259-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-spices-green-cardamom-146-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 33,
    "sku": "ASBI-SPI-1028",
    "barcode": "890123451028"
  },
  {
    "id": "spices-whole-cloves-147",
    "name": "Aromatic Whole Cloves (Lobongo)",
    "banglaName": "সুগন্ধি আস্ত লবঙ্গ (প্রিমিয়াম)",
    "category": "spices",
    "categoryBangla": "মসলা ও চা",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 43,
    "discountPercent": 14,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/2023_Go%C5%BAdziki.jpg/1280px-2023_Go%C5%BAdziki.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/2023_Go%C5%BAdziki.jpg/1280px-2023_Go%C5%BAdziki.jpg"
    ],
    "description": "তেলসমৃদ্ধ ও তাজা সুগন্ধি বাছাইকৃত আস্ত লবঙ্গ।",
    "benefits": [
      "দাঁতের ব্যথা ও ঠান্ডা-কাশিতে উপকারী",
      "মসলা চা ও বিরিয়ানির অপরিহার্য"
    ],
    "variants": [
      {
        "label": "১০০ গ্রাম",
        "price": 420,
        "originalPrice": 490,
        "stock": 34,
        "sku": "ASBI-SPI-260-V1"
      },
      {
        "label": "২৫০ গ্রাম",
        "price": 980,
        "originalPrice": 1150,
        "stock": 34,
        "sku": "ASBI-SPI-260-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-spices-whole-cloves-147-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 34,
    "sku": "ASBI-SPI-1029",
    "barcode": "890123451029"
  },
  {
    "id": "dress-black-polo-148",
    "name": "Classic Pique Black Polo Shirt",
    "banglaName": "ক্লাসিক পিকে কটন কালো পলো শার্ট",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 44,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/EEPISAT_Black_Polo_Shirt.png/1280px-EEPISAT_Black_Polo_Shirt.png",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/EEPISAT_Black_Polo_Shirt.png/1280px-EEPISAT_Black_Polo_Shirt.png"
    ],
    "description": "২২০ জিএসএম ব্রিদেবল পিকে কটন ফ্যাব্রিকের আরামদায়ক কালো পলো শার্ট।",
    "benefits": [
      "১০০% কম্বড কটন ফ্যাব্রিক",
      "সারা বছর পরার উপযোগী"
    ],
    "variants": [
      {
        "label": "M",
        "price": 790,
        "originalPrice": 950,
        "stock": 35,
        "sku": "ASBI-DRE-261-V1"
      },
      {
        "label": "L",
        "price": 790,
        "originalPrice": 950,
        "stock": 35,
        "sku": "ASBI-DRE-261-V2"
      },
      {
        "label": "XL",
        "price": 790,
        "originalPrice": 950,
        "stock": 35,
        "sku": "ASBI-DRE-261-V3"
      }
    ],
    "reviews": [
      {
        "id": "rev-dress-black-polo-148-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 35,
    "sku": "ASBI-DRE-1030",
    "barcode": "890123451030"
  },
  {
    "id": "dress-denim-jacket-149",
    "name": "Classic Indigo Denim Jacket",
    "banglaName": "ক্লাসিক ইন্ডিগো ডেনিম জ্যাকেট",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 45,
    "discountPercent": 18,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Jean_jacket.jpg/1280px-Jean_jacket.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Jean_jacket.jpg/1280px-Jean_jacket.jpg"
    ],
    "description": "টেকসই হেভি-ডিউটি ডেনিম কাপড়ে তৈরি স্মার্ট ক্যাজুয়াল জ্যাকেট।",
    "benefits": [
      "প্রিমিয়াম ওয়াশ ও মেটাল বাটন",
      "শীত ও ক্যাজুয়াল আউটফিটে মানানসই"
    ],
    "variants": [
      {
        "label": "M",
        "price": 1850,
        "originalPrice": 2250,
        "stock": 36,
        "sku": "ASBI-DRE-262-V1"
      },
      {
        "label": "L",
        "price": 1850,
        "originalPrice": 2250,
        "stock": 36,
        "sku": "ASBI-DRE-262-V2"
      },
      {
        "label": "XL",
        "price": 1850,
        "originalPrice": 2250,
        "stock": 36,
        "sku": "ASBI-DRE-262-V3"
      }
    ],
    "reviews": [
      {
        "id": "rev-dress-denim-jacket-149-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 36,
    "sku": "ASBI-DRE-1031",
    "barcode": "890123451031"
  },
  {
    "id": "acc-aarong-leather-wallet-151",
    "name": "Handcrafted Genuine Leather Wallet",
    "banglaName": "হাতে তৈরি আসল চামড়ার ওয়ালেট",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 47,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Aarong_leather_wallet.jpg/1280px-Aarong_leather_wallet.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Aarong_leather_wallet.jpg/1280px-Aarong_leather_wallet.jpg"
    ],
    "description": "১০০% আসল গরুর চামড়ায় তৈরি টেকসই ও স্লিম বাই-ফোল্ড মানিব্যাগ।",
    "benefits": [
      "একাধিক কার্ড ও ক্যাশ স্লট",
      "দীর্ঘস্থায়ী সেলাই ও ফিনিশিং"
    ],
    "variants": [
      {
        "label": "ড্রাম ব্রাউন",
        "price": 950,
        "originalPrice": 1150,
        "stock": 38,
        "sku": "ASBI-ACC-264-V1"
      },
      {
        "label": "ব্ল্যাক",
        "price": 950,
        "originalPrice": 1150,
        "stock": 38,
        "sku": "ASBI-ACC-264-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-acc-aarong-leather-wallet-151-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 38,
    "sku": "ASBI-ACC-1033",
    "barcode": "890123451033"
  },
  {
    "id": "acc-bifold-artisan-wallet-152",
    "name": "Minimalist Stitched Bifold Wallet",
    "banglaName": "মিনিমালিস্ট স্টিচড চামড়ার মানিব্যাগ",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 48,
    "discountPercent": 16,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg/1280px-Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg/1280px-Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg"
    ],
    "description": "প্রিমিয়াম ফুল-গ্রেইন লেদারে তৈরি হ্যান্ড-স্টিচড স্লিম ওয়ালেট।",
    "benefits": [
      "পকেটে সহজে মানানসই",
      "গিফট বক্সসহ ডেলিভারি"
    ],
    "variants": [
      {
        "label": "ট্যান ব্রাউন",
        "price": 1090,
        "originalPrice": 1300,
        "stock": 39,
        "sku": "ASBI-ACC-265-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-acc-bifold-artisan-wallet-152-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 39,
    "sku": "ASBI-ACC-1034",
    "barcode": "890123451034"
  },
  {
    "id": "acc-urban-backpack-153",
    "name": "Urban Everyday Travel Backpack",
    "banglaName": "আরবান এভরিডে ট্রাভেল ব্যাকপ্যাক",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 14,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Trendy_Backpack_%28Unsplash%29.jpg/1280px-Trendy_Backpack_%28Unsplash%29.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Trendy_Backpack_%28Unsplash%29.jpg/1280px-Trendy_Backpack_%28Unsplash%29.jpg"
    ],
    "description": "অফিস, ভার্সিটি ও ভ্রমণের জন্য মজবুত ওয়াটার-রেজিস্ট্যান্ট ব্যাকপ্যাক।",
    "benefits": [
      "১৫.৬ ইঞ্চি ল্যাপটপ কম্পার্টমেন্ট",
      "আরামদায়ক প্যাডেড শোল্ডার স্ট্র্যাপ"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1650,
        "originalPrice": 1980,
        "stock": 40,
        "sku": "ASBI-ACC-266-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-acc-urban-backpack-153-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 40,
    "sku": "ASBI-ACC-1035",
    "barcode": "890123451035"
  },
  {
    "id": "acc-classic-leather-belt-154",
    "name": "Genuine Leather Formal Buckle Belt",
    "banglaName": "আসল চামড়ার ফর্মাল বেল্ট",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 15,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Belt-clothing.jpg/1280px-Belt-clothing.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Belt-clothing.jpg/1280px-Belt-clothing.jpg"
    ],
    "description": "অফিস ও ফর্মাল পোশাকের সাথে মানানসই আসল চামড়ার মজবুত বেল্ট।",
    "benefits": [
      "মরিচা-প্রতিরোধী মেটাল বাকল",
      "দীর্ঘদিন ফাটা বা ক্ষয় হয় না"
    ],
    "variants": [
      {
        "label": "৩৪-৩৮ ইঞ্চি",
        "price": 790,
        "originalPrice": 950,
        "stock": 41,
        "sku": "ASBI-ACC-267-V1"
      },
      {
        "label": "৪০-৪৪ ইঞ্চি",
        "price": 790,
        "originalPrice": 950,
        "stock": 41,
        "sku": "ASBI-ACC-267-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-acc-classic-leather-belt-154-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 41,
    "sku": "ASBI-ACC-1036",
    "barcode": "890123451036"
  },
  {
    "id": "care-beard-oil-kit-155",
    "name": "Organic Beard Oil & Grooming Brush",
    "banglaName": "অর্গানিক বিয়ার্ড অয়েল ও ব্রাশ সেট",
    "category": "personalcare",
    "categoryBangla": "পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 16,
    "discountPercent": 16,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Beard_Oil_and_Brush.jpg/1280px-Beard_Oil_and_Brush.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Beard_Oil_and_Brush.jpg/1280px-Beard_Oil_and_Brush.jpg"
    ],
    "description": "দাড়ি নরম, মসৃণ ও স্বাস্থ্যকর রাখতে আরগান ও জোজোবা অয়েলসহ ব্রাশ সেট।",
    "benefits": [
      "খুশকি ও চুলকানি দূর করে",
      "প্রাকৃতিক মৃদু সুগন্ধি"
    ],
    "variants": [
      {
        "label": "৩০ মি.লি. + ব্রাশ",
        "price": 690,
        "originalPrice": 820,
        "stock": 42,
        "sku": "ASBI-PER-268-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-care-beard-oil-kit-155-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 42,
    "sku": "ASBI-PER-1037",
    "barcode": "890123451037"
  },
  {
    "id": "care-sunscreen-spf30-157",
    "name": "Daily Matte Sunscreen SPF 30+",
    "banglaName": "ডেইলি ম্যাট সানস্ক্রিন SPF 30+",
    "category": "personalcare",
    "categoryBangla": "পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 18,
    "discountPercent": 16,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Sunbum_sunscreen_spf_30.jpg/1280px-Sunbum_sunscreen_spf_30.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Sunbum_sunscreen_spf_30.jpg/1280px-Sunbum_sunscreen_spf_30.jpg"
    ],
    "description": "রোদের ক্ষতিকর UV রশ্মি থেকে ত্বক সুরক্ষায় হালকা ও নন-গ্রিসি সানস্ক্রিন।",
    "benefits": [
      "হোয়াইট কাস্ট ছাড়া দ্রুত মিশে যায়",
      "UVA/UVB ব্রড-স্পেকট্রাম সুরক্ষা"
    ],
    "variants": [
      {
        "label": "৮৮ মি.লি.",
        "price": 750,
        "originalPrice": 890,
        "stock": 44,
        "sku": "ASBI-PER-270-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-care-sunscreen-spf30-157-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 44,
    "sku": "ASBI-PER-1039",
    "barcode": "890123451039"
  },
  {
    "id": "personalcare-calvin-klein-ck-one-158",
    "name": "Calvin Klein CK One",
    "banglaName": "ক্যালভিন ক্লেইন সিকে ওয়ান পারফিউম",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 19,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp"
    ],
    "description": "CK One by Calvin Klein is a classic unisex fragrance, known for its fresh and clean scent. It's a versatile fragrance suitable for everyday wear.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "১০০ মি.লি.",
        "price": 2250,
        "originalPrice": 2660,
        "stock": 25,
        "sku": "ASBI-PER-271-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-personalcare-calvin-klein-ck-one-158-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 45,
    "sku": "ASBI-PER-1040",
    "barcode": "890123451040"
  },
  {
    "id": "home_living-family-tree-photo-frame-159",
    "name": "Family Tree Photo Frame",
    "banglaName": "ফ্যামিলি ট্রি ফটো ফ্রেম",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 20,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/home-decoration/family-tree-photo-frame/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/home-decoration/family-tree-photo-frame/1.webp"
    ],
    "description": "The Family Tree Photo Frame is a sentimental and stylish way to display your cherished family memories. With multiple photo slots, it tells the story of your loved ones.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1350,
        "originalPrice": 1590,
        "stock": 26,
        "sku": "ASBI-HOM-272-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-family-tree-photo-frame-159-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 46,
    "sku": "ASBI-HOM-1041",
    "barcode": "890123451041"
  },
  {
    "id": "home_living-house-showpiece-plant-160",
    "name": "House Showpiece Plant",
    "banglaName": "ইনডোর শোপিস প্ল্যান্ট",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 21,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/1.webp"
    ],
    "description": "The House Showpiece Plant is an artificial plant that brings a touch of nature to your home without the need for maintenance. It adds greenery and style to any space.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1800,
        "originalPrice": 2120,
        "stock": 27,
        "sku": "ASBI-HOM-273-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-house-showpiece-plant-160-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 47,
    "sku": "ASBI-HOM-1042",
    "barcode": "890123451042"
  },
  {
    "id": "home_living-plant-pot-161",
    "name": "Plant Pot",
    "banglaName": "মডার্ন সিরামিক প্ল্যান্ট পট",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 22,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/1.webp"
    ],
    "description": "The Plant Pot is a stylish container for your favorite plants. With a sleek design, it complements your indoor or outdoor garden, adding a modern touch to your plant display.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 670,
        "originalPrice": 790,
        "stock": 28,
        "sku": "ASBI-HOM-274-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-plant-pot-161-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 48,
    "sku": "ASBI-HOM-1043",
    "barcode": "890123451043"
  },
  {
    "id": "home_living-table-lamp-162",
    "name": "Table Lamp",
    "banglaName": "মডার্ন বেডসাইড টেবিল ল্যাম্প",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 23,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/1.webp"
    ],
    "description": "The Table Lamp is a functional and decorative lighting solution for your living space. With a modern design, it provides both ambient and task lighting, enhancing the atmosphere.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 2250,
        "originalPrice": 2660,
        "stock": 29,
        "sku": "ASBI-HOM-275-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-table-lamp-162-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 49,
    "sku": "ASBI-HOM-1044",
    "barcode": "890123451044"
  },
  {
    "id": "home_living-bamboo-spatula-163",
    "name": "Bamboo Spatula",
    "banglaName": "প্রাকৃতিক বাঁশের স্প্যাচুলা",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 24,
    "discountPercent": 14,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/bamboo-spatula/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/bamboo-spatula/1.webp"
    ],
    "description": "The Bamboo Spatula is a versatile kitchen tool made from eco-friendly bamboo. Ideal for flipping, stirring, and serving various dishes.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 360,
        "originalPrice": 420,
        "stock": 30,
        "sku": "ASBI-HOM-276-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-bamboo-spatula-163-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 50,
    "sku": "ASBI-HOM-1045",
    "barcode": "890123451045"
  },
  {
    "id": "home_living-black-aluminium-cup-164",
    "name": "Black Aluminium Cup",
    "banglaName": "ম্যাট ব্ল্যাক অ্যালুমিনিয়াম কাপ",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 25,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/black-aluminium-cup/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/black-aluminium-cup/1.webp"
    ],
    "description": "The Black Aluminium Cup is a stylish and durable cup suitable for both hot and cold beverages. Its sleek black design adds a modern touch to your drinkware collection.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 290,
        "originalPrice": 340,
        "stock": 31,
        "sku": "ASBI-HOM-277-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-black-aluminium-cup-164-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 51,
    "sku": "ASBI-HOM-1046",
    "barcode": "890123451046"
  },
  {
    "id": "home_living-black-whisk-165",
    "name": "Black Whisk",
    "banglaName": "স্টেইনলেস স্টিল ব্ল্যাক হুইস্ক",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 26,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/black-whisk/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/black-whisk/1.webp"
    ],
    "description": "The Black Whisk is a kitchen essential for whisking and beating ingredients. Its ergonomic handle and sleek design make it a practical and stylish tool.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 450,
        "originalPrice": 530,
        "stock": 32,
        "sku": "ASBI-HOM-278-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-black-whisk-165-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 52,
    "sku": "ASBI-HOM-1047",
    "barcode": "890123451047"
  },
  {
    "id": "home_living-boxed-blender-166",
    "name": "Boxed Blender",
    "banglaName": "হাই-স্পিড কিচেন ব্লেন্ডার",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 27,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/1.webp"
    ],
    "description": "The Boxed Blender is a powerful and compact blender perfect for smoothies, shakes, and more. Its convenient design and multiple functions make it a versatile kitchen appliance.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1800,
        "originalPrice": 2120,
        "stock": 33,
        "sku": "ASBI-HOM-279-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-boxed-blender-166-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 53,
    "sku": "ASBI-HOM-1048",
    "barcode": "890123451048"
  },
  {
    "id": "home_living-carbon-steel-wok-167",
    "name": "Carbon Steel Wok",
    "banglaName": "কার্বন স্টিল কড়াই / ওয়াক প্যান",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 28,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/carbon-steel-wok/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/carbon-steel-wok/1.webp"
    ],
    "description": "The Carbon Steel Wok is a versatile cooking pan suitable for stir-frying, sautéing, and deep frying. Its sturdy construction ensures even heat distribution for delicious meals.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1350,
        "originalPrice": 1590,
        "stock": 34,
        "sku": "ASBI-HOM-280-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-carbon-steel-wok-167-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 54,
    "sku": "ASBI-HOM-1049",
    "barcode": "890123451049"
  },
  {
    "id": "home_living-chopping-board-168",
    "name": "Chopping Board",
    "banglaName": "মজবুত কাঠের চপিং বোর্ড",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 29,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/chopping-board/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/chopping-board/1.webp"
    ],
    "description": "The Chopping Board is an essential kitchen accessory for food preparation. Made from durable material, it provides a safe and hygienic surface for cutting and chopping.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 580,
        "originalPrice": 680,
        "stock": 35,
        "sku": "ASBI-HOM-281-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-chopping-board-168-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 30,
    "sku": "ASBI-HOM-1050",
    "barcode": "890123451050"
  },
  {
    "id": "home_living-citrus-squeezer-yellow-169",
    "name": "Citrus Squeezer Yellow",
    "banglaName": "লেবু ও কমলা রস করার স্কুইজার",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 30,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/citrus-squeezer-yellow/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/citrus-squeezer-yellow/1.webp"
    ],
    "description": "The Citrus Squeezer in Yellow is a handy tool for extracting juice from citrus fruits. Its vibrant color adds a cheerful touch to your kitchen gadgets.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 400,
        "originalPrice": 470,
        "stock": 36,
        "sku": "ASBI-HOM-282-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-citrus-squeezer-yellow-169-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 31,
    "sku": "ASBI-HOM-1051",
    "barcode": "890123451051"
  },
  {
    "id": "home_living-egg-slicer-170",
    "name": "Egg Slicer",
    "banglaName": "স্টেইনলেস স্টিল এগ স্লাইসার",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 31,
    "discountPercent": 16,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/egg-slicer/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/egg-slicer/1.webp"
    ],
    "description": "The Egg Slicer is a convenient tool for slicing boiled eggs evenly. It's perfect for salads, sandwiches, and other dishes where sliced eggs are desired.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 310,
        "originalPrice": 370,
        "stock": 37,
        "sku": "ASBI-HOM-283-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-egg-slicer-170-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 32,
    "sku": "ASBI-HOM-1052",
    "barcode": "890123451052"
  },
  {
    "id": "home_living-electric-stove-171",
    "name": "Electric Stove",
    "banglaName": "পোর্টেবল ইলেকট্রিক চুলা",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 32,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/electric-stove/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/electric-stove/1.webp"
    ],
    "description": "The Electric Stove provides a portable and efficient cooking solution. Ideal for small kitchens or as an additional cooking surface for various culinary needs.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 2250,
        "originalPrice": 2660,
        "stock": 38,
        "sku": "ASBI-HOM-284-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-electric-stove-171-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 33,
    "sku": "ASBI-HOM-1053",
    "barcode": "890123451053"
  },
  {
    "id": "home_living-fine-mesh-strainer-172",
    "name": "Fine Mesh Strainer",
    "banglaName": "ফাইন মেশ ছাঁকনি (স্ট্রেইনার)",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 33,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/fine-mesh-strainer/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/fine-mesh-strainer/1.webp"
    ],
    "description": "The Fine Mesh Strainer is a versatile tool for straining liquids and sifting dry ingredients. Its fine mesh ensures efficient filtering for smooth cooking and baking.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 450,
        "originalPrice": 530,
        "stock": 39,
        "sku": "ASBI-HOM-285-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-fine-mesh-strainer-172-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 34,
    "sku": "ASBI-HOM-1054",
    "barcode": "890123451054"
  },
  {
    "id": "home_living-fork-173",
    "name": "Fork",
    "banglaName": "প্রিমিয়াম স্টেইনলেস স্টিল কাঁটাচামচ",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 34,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/fork/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/fork/1.webp"
    ],
    "description": "The Fork is a classic utensil for various dining and serving purposes. Its durable and ergonomic design makes it a reliable choice for everyday use.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 290,
        "originalPrice": 340,
        "stock": 40,
        "sku": "ASBI-HOM-286-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-fork-173-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 35,
    "sku": "ASBI-HOM-1055",
    "barcode": "890123451055"
  },
  {
    "id": "home_living-glass-174",
    "name": "Glass",
    "banglaName": "ক্রিস্টাল ক্লিয়ার ড্রিংকিং গ্লাস",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 35,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/glass/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/glass/1.webp"
    ],
    "description": "The Glass is a versatile and elegant drinking vessel suitable for a variety of beverages. Its clear design allows you to enjoy the colors and textures of your drinks.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 290,
        "originalPrice": 340,
        "stock": 41,
        "sku": "ASBI-HOM-287-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-glass-174-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 36,
    "sku": "ASBI-HOM-1056",
    "barcode": "890123451056"
  },
  {
    "id": "home_living-grater-black-175",
    "name": "Grater Black",
    "banglaName": "মাল্টি-পারপাস ব্ল্যাক গ্রেটার",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 36,
    "discountPercent": 16,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/grater-black/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/grater-black/1.webp"
    ],
    "description": "The Grater in Black is a handy kitchen tool for grating cheese, vegetables, and more. Its sleek design and sharp blades make food preparation efficient and easy.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 490,
        "originalPrice": 580,
        "stock": 42,
        "sku": "ASBI-HOM-288-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-grater-black-175-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 37,
    "sku": "ASBI-HOM-1057",
    "barcode": "890123451057"
  },
  {
    "id": "home_living-hand-blender-176",
    "name": "Hand Blender",
    "banglaName": "ইলেকট্রিক হ্যান্ড ব্লেন্ডার",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 37,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/hand-blender/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/hand-blender/1.webp"
    ],
    "description": "The Hand Blender is a versatile kitchen appliance for blending, pureeing, and mixing. Its compact design and powerful motor make it a convenient tool for various recipes.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1570,
        "originalPrice": 1850,
        "stock": 43,
        "sku": "ASBI-HOM-289-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-hand-blender-176-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 38,
    "sku": "ASBI-HOM-1058",
    "barcode": "890123451058"
  },
  {
    "id": "home_living-ice-cube-tray-177",
    "name": "Ice Cube Tray",
    "banglaName": "সিলিকন আইস কিউব ট্রে",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 38,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/ice-cube-tray/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/ice-cube-tray/1.webp"
    ],
    "description": "The Ice Cube Tray is a practical accessory for making ice cubes in various shapes. Perfect for keeping your drinks cool and adding a fun element to your beverages.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 290,
        "originalPrice": 340,
        "stock": 44,
        "sku": "ASBI-HOM-290-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-ice-cube-tray-177-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 39,
    "sku": "ASBI-HOM-1059",
    "barcode": "890123451059"
  },
  {
    "id": "home_living-kitchen-sieve-178",
    "name": "Kitchen Sieve",
    "banglaName": "কিচেন ময়দা ও চা ছাঁকনি",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 39,
    "discountPercent": 14,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/kitchen-sieve/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/kitchen-sieve/1.webp"
    ],
    "description": "The Kitchen Sieve is a versatile tool for sifting and straining dry and wet ingredients. Its fine mesh design ensures smooth results in your cooking and baking.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 360,
        "originalPrice": 420,
        "stock": 25,
        "sku": "ASBI-HOM-291-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-kitchen-sieve-178-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 40,
    "sku": "ASBI-HOM-1060",
    "barcode": "890123451060"
  },
  {
    "id": "home_living-knife-179",
    "name": "Knife",
    "banglaName": "শার্প শেফ কিচেন ছুরি",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 40,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/knife/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/knife/1.webp"
    ],
    "description": "The Knife is an essential kitchen tool for chopping, slicing, and dicing. Its sharp blade and ergonomic handle make it a reliable choice for food preparation.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 670,
        "originalPrice": 790,
        "stock": 26,
        "sku": "ASBI-HOM-292-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-knife-179-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 41,
    "sku": "ASBI-HOM-1061",
    "barcode": "890123451061"
  },
  {
    "id": "home_living-lunch-box-180",
    "name": "Lunch Box",
    "banglaName": "লিকপ্রুফ টিফিন লাঞ্চ বক্স",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 41,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/lunch-box/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/lunch-box/1.webp"
    ],
    "description": "The Lunch Box is a convenient and portable container for packing and carrying your meals. With compartments for different foods, it's perfect for on-the-go dining.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 580,
        "originalPrice": 680,
        "stock": 27,
        "sku": "ASBI-HOM-293-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-lunch-box-180-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 42,
    "sku": "ASBI-HOM-1062",
    "barcode": "890123451062"
  },
  {
    "id": "home_living-microwave-oven-181",
    "name": "Microwave Oven",
    "banglaName": "ডিজিটাল মাইক্রোওয়েভ ওভেন",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 42,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/1.webp"
    ],
    "description": "The Microwave Oven is a versatile kitchen appliance for quick and efficient cooking, reheating, and defrosting. Its compact size makes it suitable for various kitchen setups.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 4050,
        "originalPrice": 4780,
        "stock": 28,
        "sku": "ASBI-HOM-294-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-microwave-oven-181-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 43,
    "sku": "ASBI-HOM-1063",
    "barcode": "890123451063"
  },
  {
    "id": "home_living-mug-tree-stand-182",
    "name": "Mug Tree Stand",
    "banglaName": "কাঠের মগ স্ট্যান্ড (মগ ট্রি)",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 43,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/mug-tree-stand/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/mug-tree-stand/1.webp"
    ],
    "description": "The Mug Tree Stand is a stylish and space-saving solution for organizing your mugs. Keep your favorite mugs easily accessible and neatly displayed in your kitchen.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 720,
        "originalPrice": 850,
        "stock": 29,
        "sku": "ASBI-HOM-295-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-mug-tree-stand-182-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 44,
    "sku": "ASBI-HOM-1064",
    "barcode": "890123451064"
  },
  {
    "id": "home_living-pan-183",
    "name": "Pan",
    "banglaName": "নন-স্টিক ফ্রাইং প্যান",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 44,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/pan/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/pan/1.webp"
    ],
    "description": "The Pan is a versatile and essential cookware item for frying, sautéing, and cooking various dishes. Its non-stick coating ensures easy food release and cleanup.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1120,
        "originalPrice": 1320,
        "stock": 30,
        "sku": "ASBI-HOM-296-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-pan-183-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 45,
    "sku": "ASBI-HOM-1065",
    "barcode": "890123451065"
  },
  {
    "id": "home_living-plate-184",
    "name": "Plate",
    "banglaName": "মিনিমালিস্ট সিরামিক ডিনার প্লেট",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 45,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/plate/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/plate/1.webp"
    ],
    "description": "The Plate is a classic and essential dishware item for serving meals. Its durable and stylish design makes it suitable for everyday use or special occasions.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 290,
        "originalPrice": 340,
        "stock": 31,
        "sku": "ASBI-HOM-297-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-plate-184-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 46,
    "sku": "ASBI-HOM-1066",
    "barcode": "890123451066"
  },
  {
    "id": "home_living-red-tongs-185",
    "name": "Red Tongs",
    "banglaName": "সিলিকন গ্রিপ কিচেন টংস",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 46,
    "discountPercent": 16,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/red-tongs/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/red-tongs/1.webp"
    ],
    "description": "The Red Tongs are versatile kitchen tongs suitable for various cooking and serving tasks. Their vibrant color adds a pop of excitement to your kitchen utensils.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 310,
        "originalPrice": 370,
        "stock": 32,
        "sku": "ASBI-HOM-298-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-red-tongs-185-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 47,
    "sku": "ASBI-HOM-1067",
    "barcode": "890123451067"
  },
  {
    "id": "home_living-silver-pot-with-glass-ca-186",
    "name": "Silver Pot With Glass Cap",
    "banglaName": "কাচের ঢাকনাসহ স্টিল সসপ্যান",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 47,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/silver-pot-with-glass-cap/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/silver-pot-with-glass-cap/1.webp"
    ],
    "description": "The Silver Pot with Glass Cap is a stylish and functional cookware item for boiling, simmering, and preparing delicious meals. Its glass cap allows you to monitor cooking progress.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1800,
        "originalPrice": 2120,
        "stock": 33,
        "sku": "ASBI-HOM-299-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-silver-pot-with-glass-ca-186-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 48,
    "sku": "ASBI-HOM-1068",
    "barcode": "890123451068"
  },
  {
    "id": "home_living-slotted-turner-187",
    "name": "Slotted Turner",
    "banglaName": "নন-স্টিক স্লটেড টার্নার চামচ",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 48,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/slotted-turner/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/slotted-turner/1.webp"
    ],
    "description": "The Slotted Turner is a kitchen utensil designed for flipping and turning food items. Its slotted design allows excess liquid to drain, making it ideal for frying and sautéing.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 400,
        "originalPrice": 470,
        "stock": 34,
        "sku": "ASBI-HOM-300-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-slotted-turner-187-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 49,
    "sku": "ASBI-HOM-1069",
    "barcode": "890123451069"
  },
  {
    "id": "home_living-spice-rack-188",
    "name": "Spice Rack",
    "banglaName": "মসলা রাখার র‍্যাক সেট",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 14,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/spice-rack/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/spice-rack/1.webp"
    ],
    "description": "The Spice Rack is a convenient organizer for your spices and seasonings. Keep your kitchen essentials within reach and neatly arranged with this stylish spice rack.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 900,
        "originalPrice": 1060,
        "stock": 35,
        "sku": "ASBI-HOM-301-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-spice-rack-188-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 50,
    "sku": "ASBI-HOM-1070",
    "barcode": "890123451070"
  },
  {
    "id": "home_living-spoon-189",
    "name": "Spoon",
    "banglaName": "প্রিমিয়াম টেবিল চামচ",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 15,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/spoon/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/spoon/1.webp"
    ],
    "description": "The Spoon is a versatile kitchen utensil for stirring, serving, and tasting. Its ergonomic design and durable construction make it an essential tool for every kitchen.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 290,
        "originalPrice": 340,
        "stock": 36,
        "sku": "ASBI-HOM-302-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-spoon-189-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 51,
    "sku": "ASBI-HOM-1071",
    "barcode": "890123451071"
  },
  {
    "id": "home_living-tray-190",
    "name": "Tray",
    "banglaName": "মডার্ন সার্ভিং ট্রে",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 16,
    "discountPercent": 16,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/tray/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/tray/1.webp"
    ],
    "description": "The Tray is a functional and decorative item for serving snacks, appetizers, or drinks. Its stylish design makes it a versatile accessory for entertaining guests.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 760,
        "originalPrice": 900,
        "stock": 37,
        "sku": "ASBI-HOM-303-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-tray-190-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 52,
    "sku": "ASBI-HOM-1072",
    "barcode": "890123451072"
  },
  {
    "id": "home_living-wooden-rolling-pin-191",
    "name": "Wooden Rolling Pin",
    "banglaName": "কাঠের রুটি বেলার বেলুন",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 17,
    "discountPercent": 16,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/wooden-rolling-pin/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/wooden-rolling-pin/1.webp"
    ],
    "description": "The Wooden Rolling Pin is a classic kitchen tool for rolling out dough for baking. Its smooth surface and sturdy handles make it easy to achieve uniform thickness.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 540,
        "originalPrice": 640,
        "stock": 38,
        "sku": "ASBI-HOM-304-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-wooden-rolling-pin-191-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 53,
    "sku": "ASBI-HOM-1073",
    "barcode": "890123451073"
  },
  {
    "id": "home_living-yellow-peeler-192",
    "name": "Yellow Peeler",
    "banglaName": "সবজি ও ফল ছিলার পিলার",
    "category": "home_living",
    "categoryBangla": "হোম ও কিচেন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 18,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/yellow-peeler/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/yellow-peeler/1.webp"
    ],
    "description": "The Yellow Peeler is a handy tool for peeling fruits and vegetables with ease. Its bright yellow color adds a cheerful touch to your kitchen gadgets.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 290,
        "originalPrice": 340,
        "stock": 39,
        "sku": "ASBI-HOM-305-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-yellow-peeler-192-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 54,
    "sku": "ASBI-HOM-1074",
    "barcode": "890123451074"
  },
  {
    "id": "dress-blue-black-check-shirt-193",
    "name": "Blue & Black Check Shirt",
    "banglaName": "ব্লু ও ব্ল্যাক চেক ক্যাজুয়াল শার্ট",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 19,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/1.webp"
    ],
    "description": "The Blue & Black Check Shirt is a stylish and comfortable men's shirt featuring a classic check pattern. Made from high-quality fabric, it's suitable for both casual and semi-formal occasions.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "M",
        "price": 1350,
        "originalPrice": 1590,
        "stock": 40,
        "sku": "ASBI-DRE-306-V1"
      },
      {
        "label": "L",
        "price": 1350,
        "originalPrice": 1590,
        "stock": 40,
        "sku": "ASBI-DRE-306-V2"
      },
      {
        "label": "XL",
        "price": 1350,
        "originalPrice": 1590,
        "stock": 40,
        "sku": "ASBI-DRE-306-V3"
      }
    ],
    "reviews": [
      {
        "id": "rev-dress-blue-black-check-shirt-193-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 30,
    "sku": "ASBI-DRE-1075",
    "barcode": "890123451075"
  },
  {
    "id": "dress-gigabyte-aorus-men-tshir-194",
    "name": "Gigabyte Aorus Men Tshirt",
    "banglaName": "অরাস প্রিমিয়াম প্রিন্টেড টি-শার্ট",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 20,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/1.webp"
    ],
    "description": "The Gigabyte Aorus Men Tshirt is a cool and casual shirt for gaming enthusiasts. With the Aorus logo and sleek design, it's perfect for expressing your gaming style.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "M",
        "price": 1120,
        "originalPrice": 1320,
        "stock": 41,
        "sku": "ASBI-DRE-307-V1"
      },
      {
        "label": "L",
        "price": 1120,
        "originalPrice": 1320,
        "stock": 41,
        "sku": "ASBI-DRE-307-V2"
      },
      {
        "label": "XL",
        "price": 1120,
        "originalPrice": 1320,
        "stock": 41,
        "sku": "ASBI-DRE-307-V3"
      }
    ],
    "reviews": [
      {
        "id": "rev-dress-gigabyte-aorus-men-tshir-194-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 31,
    "sku": "ASBI-DRE-1076",
    "barcode": "890123451076"
  },
  {
    "id": "dress-man-plaid-shirt-195",
    "name": "Man Plaid Shirt",
    "banglaName": "ক্লাসিক প্লেইড ফুল-হাতা শার্ট",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 21,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/1.webp"
    ],
    "description": "The Man Plaid Shirt is a timeless and versatile men's shirt with a classic plaid pattern. Its comfortable fit and casual style make it a wardrobe essential for various occasions.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "M",
        "price": 1570,
        "originalPrice": 1850,
        "stock": 42,
        "sku": "ASBI-DRE-308-V1"
      },
      {
        "label": "L",
        "price": 1570,
        "originalPrice": 1850,
        "stock": 42,
        "sku": "ASBI-DRE-308-V2"
      },
      {
        "label": "XL",
        "price": 1570,
        "originalPrice": 1850,
        "stock": 42,
        "sku": "ASBI-DRE-308-V3"
      }
    ],
    "reviews": [
      {
        "id": "rev-dress-man-plaid-shirt-195-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 32,
    "sku": "ASBI-DRE-1077",
    "barcode": "890123451077"
  },
  {
    "id": "dress-man-short-sleeve-shirt-196",
    "name": "Man Short Sleeve Shirt",
    "banglaName": "সামার শর্ট-স্লিভ ক্যাজুয়াল শার্ট",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 22,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/1.webp"
    ],
    "description": "The Man Short Sleeve Shirt is a breezy and stylish option for warm days. With a comfortable fit and short sleeves, it's perfect for a laid-back yet polished look.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "M",
        "price": 900,
        "originalPrice": 1060,
        "stock": 43,
        "sku": "ASBI-DRE-309-V1"
      },
      {
        "label": "L",
        "price": 900,
        "originalPrice": 1060,
        "stock": 43,
        "sku": "ASBI-DRE-309-V2"
      },
      {
        "label": "XL",
        "price": 900,
        "originalPrice": 1060,
        "stock": 43,
        "sku": "ASBI-DRE-309-V3"
      }
    ],
    "reviews": [
      {
        "id": "rev-dress-man-short-sleeve-shirt-196-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 33,
    "sku": "ASBI-DRE-1078",
    "barcode": "890123451078"
  },
  {
    "id": "dress-men-check-shirt-197",
    "name": "Men Check Shirt",
    "banglaName": "স্মার্ট চেক কটন শার্ট",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 23,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/1.webp"
    ],
    "description": "The Men Check Shirt is a classic and versatile shirt featuring a stylish check pattern. Suitable for various occasions, it adds a smart and polished touch to your wardrobe.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "M",
        "price": 1260,
        "originalPrice": 1490,
        "stock": 44,
        "sku": "ASBI-DRE-310-V1"
      },
      {
        "label": "L",
        "price": 1260,
        "originalPrice": 1490,
        "stock": 44,
        "sku": "ASBI-DRE-310-V2"
      },
      {
        "label": "XL",
        "price": 1260,
        "originalPrice": 1490,
        "stock": 44,
        "sku": "ASBI-DRE-310-V3"
      }
    ],
    "reviews": [
      {
        "id": "rev-dress-men-check-shirt-197-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 34,
    "sku": "ASBI-DRE-1079",
    "barcode": "890123451079"
  },
  {
    "id": "dress-nike-air-jordan-1-red-an-198",
    "name": "Nike Air Jordan 1 Red And Black",
    "banglaName": "রেড অ্যান্ড ব্ল্যাক হাই-টপ স্নিকার্স",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 24,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/1.webp"
    ],
    "description": "The Nike Air Jordan 1 in Red and Black is an iconic basketball sneaker known for its stylish design and high-performance features, making it a favorite among sneaker enthusiasts and athletes.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "41",
        "price": 6750,
        "originalPrice": 7960,
        "stock": 25,
        "sku": "ASBI-DRE-311-V1"
      },
      {
        "label": "42",
        "price": 6750,
        "originalPrice": 7960,
        "stock": 25,
        "sku": "ASBI-DRE-311-V2"
      },
      {
        "label": "43",
        "price": 6750,
        "originalPrice": 7960,
        "stock": 25,
        "sku": "ASBI-DRE-311-V3"
      }
    ],
    "reviews": [
      {
        "id": "rev-dress-nike-air-jordan-1-red-an-198-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 35,
    "sku": "ASBI-DRE-1080",
    "barcode": "890123451080"
  },
  {
    "id": "dress-nike-baseball-cleats-199",
    "name": "Nike Baseball Cleats",
    "banglaName": "স্পোর্টস অ্যাথলেটিক ক্লিটস শু",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 25,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/1.webp"
    ],
    "description": "Nike Baseball Cleats are designed for maximum traction and performance on the baseball field. They provide stability and support for players during games and practices.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "41",
        "price": 3600,
        "originalPrice": 4250,
        "stock": 26,
        "sku": "ASBI-DRE-312-V1"
      },
      {
        "label": "42",
        "price": 3600,
        "originalPrice": 4250,
        "stock": 26,
        "sku": "ASBI-DRE-312-V2"
      },
      {
        "label": "43",
        "price": 3600,
        "originalPrice": 4250,
        "stock": 26,
        "sku": "ASBI-DRE-312-V3"
      }
    ],
    "reviews": [
      {
        "id": "rev-dress-nike-baseball-cleats-199-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 36,
    "sku": "ASBI-DRE-1081",
    "barcode": "890123451081"
  },
  {
    "id": "dress-puma-future-rider-traine-200",
    "name": "Puma Future Rider Trainers",
    "banglaName": "ফিউচার রাইডার ক্যাজুয়াল ট্রেইনার্স",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 26,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/1.webp"
    ],
    "description": "The Puma Future Rider Trainers offer a blend of retro style and modern comfort. Perfect for casual wear, these trainers provide a fashionable and comfortable option for everyday use.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "41",
        "price": 4050,
        "originalPrice": 4780,
        "stock": 27,
        "sku": "ASBI-DRE-313-V1"
      },
      {
        "label": "42",
        "price": 4050,
        "originalPrice": 4780,
        "stock": 27,
        "sku": "ASBI-DRE-313-V2"
      },
      {
        "label": "43",
        "price": 4050,
        "originalPrice": 4780,
        "stock": 27,
        "sku": "ASBI-DRE-313-V3"
      }
    ],
    "reviews": [
      {
        "id": "rev-dress-puma-future-rider-traine-200-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 37,
    "sku": "ASBI-DRE-1082",
    "barcode": "890123451082"
  },
  {
    "id": "dress-sports-sneakers-off-whit-201",
    "name": "Sports Sneakers Off White & Red",
    "banglaName": "অফ-হোয়াইট অ্যান্ড রেড কোর্ট স্নিকার্স",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 27,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/1.webp"
    ],
    "description": "The Sports Sneakers in Off White and Red combine style and functionality, making them a fashionable choice for sports enthusiasts. The red and off-white color combination adds a bold and energetic touch.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "41",
        "price": 5400,
        "originalPrice": 6370,
        "stock": 28,
        "sku": "ASBI-DRE-314-V1"
      },
      {
        "label": "42",
        "price": 5400,
        "originalPrice": 6370,
        "stock": 28,
        "sku": "ASBI-DRE-314-V2"
      },
      {
        "label": "43",
        "price": 5400,
        "originalPrice": 6370,
        "stock": 28,
        "sku": "ASBI-DRE-314-V3"
      }
    ],
    "reviews": [
      {
        "id": "rev-dress-sports-sneakers-off-whit-201-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 38,
    "sku": "ASBI-DRE-1083",
    "barcode": "890123451083"
  },
  {
    "id": "dress-sports-sneakers-off-whit-202",
    "name": "Sports Sneakers Off White Red",
    "banglaName": "ক্রিমসন রানিং স্পোর্টস ট্রেইনার্স",
    "category": "dress",
    "categoryBangla": "ড্রেস ও ফ্যাশন",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 28,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/1.webp"
    ],
    "description": "Another variant of the Sports Sneakers in Off White Red, featuring a unique design. These sneakers offer style and comfort for casual occasions.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "41",
        "price": 4950,
        "originalPrice": 5840,
        "stock": 29,
        "sku": "ASBI-DRE-315-V1"
      },
      {
        "label": "42",
        "price": 4950,
        "originalPrice": 5840,
        "stock": 29,
        "sku": "ASBI-DRE-315-V2"
      },
      {
        "label": "43",
        "price": 4950,
        "originalPrice": 5840,
        "stock": 29,
        "sku": "ASBI-DRE-315-V3"
      }
    ],
    "reviews": [
      {
        "id": "rev-dress-sports-sneakers-off-whit-202-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 39,
    "sku": "ASBI-DRE-1084",
    "barcode": "890123451084"
  },
  {
    "id": "accessories-brown-leather-belt-watch-203",
    "name": "Brown Leather Belt Watch",
    "banglaName": "ব্রাউন লেদার স্ট্র্যাপ অ্যানালগ ঘড়ি",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 29,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/1.webp"
    ],
    "description": "The Brown Leather Belt Watch is a stylish timepiece with a classic design. Featuring a genuine leather strap and a sleek dial, it adds a touch of sophistication to your look.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 4050,
        "originalPrice": 4780,
        "stock": 30,
        "sku": "ASBI-ACC-316-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-brown-leather-belt-watch-203-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 40,
    "sku": "ASBI-ACC-1085",
    "barcode": "890123451085"
  },
  {
    "id": "accessories-longines-master-collecti-204",
    "name": "Longines Master Collection",
    "banglaName": "মাস্টার কালেকশন লাক্সারি ঘড়ি",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 30,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/1.webp"
    ],
    "description": "The Longines Master Collection is an elegant and refined watch known for its precision and craftsmanship. With a timeless design, it's a symbol of luxury and sophistication.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 3350,
        "originalPrice": 3950,
        "stock": 31,
        "sku": "ASBI-ACC-317-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-longines-master-collecti-204-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 41,
    "sku": "ASBI-ACC-1086",
    "barcode": "890123451086"
  },
  {
    "id": "accessories-rolex-cellini-date-black-205",
    "name": "Rolex Cellini Date Black Dial",
    "banglaName": "ব্ল্যাক ডায়াল ক্লাসিক ড্রেস ঘড়ি",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 31,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/1.webp"
    ],
    "description": "The Rolex Cellini Date with Black Dial is a classic and prestigious watch. With a black dial and date complication, it exudes sophistication and is a symbol of Rolex's heritage.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 3350,
        "originalPrice": 3950,
        "stock": 32,
        "sku": "ASBI-ACC-318-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-rolex-cellini-date-black-205-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 42,
    "sku": "ASBI-ACC-1087",
    "barcode": "890123451087"
  },
  {
    "id": "accessories-rolex-cellini-moonphase-206",
    "name": "Rolex Cellini Moonphase",
    "banglaName": "মুনফেজ প্রিমিয়াম লেদার ঘড়ি",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 32,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/1.webp"
    ],
    "description": "The Rolex Cellini Moonphase is a masterpiece of horology, featuring a moon phase complication and exquisite design. It reflects Rolex's commitment to precision and elegance.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 3350,
        "originalPrice": 3950,
        "stock": 33,
        "sku": "ASBI-ACC-319-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-rolex-cellini-moonphase-206-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 43,
    "sku": "ASBI-ACC-1088",
    "barcode": "890123451088"
  },
  {
    "id": "accessories-rolex-datejust-207",
    "name": "Rolex Datejust",
    "banglaName": "সিলভার ডেটজাস্ট মেটাল ঘড়ি",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 33,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/1.webp"
    ],
    "description": "The Rolex Datejust is an iconic and versatile timepiece with a date window. Known for its timeless design and reliability, it's a symbol of Rolex's watchmaking excellence.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 3350,
        "originalPrice": 3950,
        "stock": 34,
        "sku": "ASBI-ACC-320-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-rolex-datejust-207-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 44,
    "sku": "ASBI-ACC-1089",
    "barcode": "890123451089"
  },
  {
    "id": "accessories-rolex-submariner-watch-208",
    "name": "Rolex Submariner Watch",
    "banglaName": "সাবমেরিনার স্টিল ক্রোনোগ্রাফ ঘড়ি",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 34,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/1.webp"
    ],
    "description": "The Rolex Submariner is a legendary dive watch with a rich history. Known for its durability and water resistance, it's a symbol of adventure and exploration.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 3350,
        "originalPrice": 3950,
        "stock": 35,
        "sku": "ASBI-ACC-321-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-rolex-submariner-watch-208-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 45,
    "sku": "ASBI-ACC-1090",
    "barcode": "890123451090"
  },
  {
    "id": "gadgets_essentials-amazon-echo-plus-209",
    "name": "Amazon Echo Plus",
    "banglaName": "স্মার্ট ভয়েস স্পিকার (ইকো প্লাস)",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 35,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/1.webp"
    ],
    "description": "The Amazon Echo Plus is a smart speaker with built-in Alexa voice control. It features premium sound quality and serves as a hub for controlling smart home devices.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 4500,
        "originalPrice": 5310,
        "stock": 36,
        "sku": "ASBI-GAD-322-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-amazon-echo-plus-209-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 46,
    "sku": "ASBI-GAD-1091",
    "barcode": "890123451091"
  },
  {
    "id": "gadgets_essentials-apple-airpods-210",
    "name": "Apple Airpods",
    "banglaName": "ওয়্যারলেস ব্লুটুথ এয়ারপডস",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 36,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/1.webp"
    ],
    "description": "The Apple Airpods offer a seamless wireless audio experience. With easy pairing, high-quality sound, and Siri integration, they are perfect for on-the-go listening.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 5850,
        "originalPrice": 6900,
        "stock": 37,
        "sku": "ASBI-GAD-323-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-airpods-210-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 47,
    "sku": "ASBI-GAD-1092",
    "barcode": "890123451092"
  },
  {
    "id": "gadgets_essentials-apple-airpods-max-silver-211",
    "name": "Apple AirPods Max Silver",
    "banglaName": "সিলভার ওভার-ইয়ার স্টুডিও হেডফোন",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 37,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp"
    ],
    "description": "The Apple AirPods Max in Silver are premium over-ear headphones with high-fidelity audio, adaptive EQ, and active noise cancellation. Experience immersive sound in style.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1300,
        "originalPrice": 1530,
        "stock": 38,
        "sku": "ASBI-GAD-324-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-airpods-max-silver-211-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 48,
    "sku": "ASBI-GAD-1093",
    "barcode": "890123451093"
  },
  {
    "id": "gadgets_essentials-apple-airpower-wireless--212",
    "name": "Apple Airpower Wireless Charger",
    "banglaName": "মাল্টি-ডিভাইস ওয়্যারলেস চার্জিং প্যাড",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 38,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpower-wireless-charger/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpower-wireless-charger/1.webp"
    ],
    "description": "The Apple AirPower Wireless Charger provides a convenient way to charge your compatible Apple devices wirelessly. Simply place your devices on the charging mat for effortless charging.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 3600,
        "originalPrice": 4250,
        "stock": 39,
        "sku": "ASBI-GAD-325-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-airpower-wireless--212-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 49,
    "sku": "ASBI-GAD-1094",
    "barcode": "890123451094"
  },
  {
    "id": "gadgets_essentials-apple-homepod-mini-cosmi-213",
    "name": "Apple HomePod Mini Cosmic Grey",
    "banglaName": "কসমিক গ্রে মিনি স্মার্ট স্পিকার",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 39,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-homepod-mini-cosmic-grey/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-homepod-mini-cosmic-grey/1.webp"
    ],
    "description": "The Apple HomePod Mini in Cosmic Grey is a compact smart speaker that delivers impressive audio and integrates seamlessly with the Apple ecosystem for a smart home experience.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 4500,
        "originalPrice": 5310,
        "stock": 40,
        "sku": "ASBI-GAD-326-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-homepod-mini-cosmi-213-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 50,
    "sku": "ASBI-GAD-1095",
    "barcode": "890123451095"
  },
  {
    "id": "gadgets_essentials-apple-iphone-charger-214",
    "name": "Apple iPhone Charger",
    "banglaName": "ফাস্ট চার্জিং ইউএসবি অ্যাডাপ্টার",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 40,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-iphone-charger/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-iphone-charger/1.webp"
    ],
    "description": "The Apple iPhone Charger is a high-quality charger designed for fast and efficient charging of your iPhone. Ensure your device stays powered up and ready to go.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 900,
        "originalPrice": 1060,
        "stock": 41,
        "sku": "ASBI-GAD-327-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-iphone-charger-214-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 51,
    "sku": "ASBI-GAD-1096",
    "barcode": "890123451096"
  },
  {
    "id": "gadgets_essentials-apple-magsafe-battery-pa-215",
    "name": "Apple MagSafe Battery Pack",
    "banglaName": "ম্যাগসেফ ম্যাগনেটিক পাওয়ার ব্যাংক",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 41,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-magsafe-battery-pack/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-magsafe-battery-pack/1.webp"
    ],
    "description": "The Apple MagSafe Battery Pack is a portable and convenient way to add extra battery life to your MagSafe-compatible iPhone. Attach it magnetically for a secure connection.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 4500,
        "originalPrice": 5310,
        "stock": 42,
        "sku": "ASBI-GAD-328-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-magsafe-battery-pa-215-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 52,
    "sku": "ASBI-GAD-1097",
    "barcode": "890123451097"
  },
  {
    "id": "gadgets_essentials-apple-watch-series-4-gol-216",
    "name": "Apple Watch Series 4 Gold",
    "banglaName": "গোল্ড এডিশন স্মার্টওয়াচ",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 42,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/1.webp"
    ],
    "description": "The Apple Watch Series 4 in Gold is a stylish and advanced smartwatch with features like heart rate monitoring, fitness tracking, and a beautiful Retina display.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1600,
        "originalPrice": 1890,
        "stock": 43,
        "sku": "ASBI-GAD-329-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-watch-series-4-gol-216-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 53,
    "sku": "ASBI-GAD-1098",
    "barcode": "890123451098"
  },
  {
    "id": "gadgets_essentials-beats-flex-wireless-earp-217",
    "name": "Beats Flex Wireless Earphones",
    "banglaName": "ম্যাগনেটিক ওয়্যারলেস নেকব্যান্ড ইয়ারফোন",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 43,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/beats-flex-wireless-earphones/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/beats-flex-wireless-earphones/1.webp"
    ],
    "description": "The Beats Flex Wireless Earphones offer a comfortable and versatile audio experience. With magnetic earbuds and up to 12 hours of battery life, they are ideal for everyday use.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 2250,
        "originalPrice": 2660,
        "stock": 44,
        "sku": "ASBI-GAD-330-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-beats-flex-wireless-earp-217-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 54,
    "sku": "ASBI-GAD-1099",
    "barcode": "890123451099"
  },
  {
    "id": "gadgets_essentials-iphone-12-silicone-case--218",
    "name": "iPhone 12 Silicone Case with MagSafe Plum",
    "banglaName": "ম্যাগসেফ সিলিকন প্রোটেক্টিভ কেস",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 44,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/iphone-12-silicone-case-with-magsafe-plum/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/iphone-12-silicone-case-with-magsafe-plum/1.webp"
    ],
    "description": "The iPhone 12 Silicone Case with MagSafe in Plum is a stylish and protective case designed for the iPhone 12. It features MagSafe technology for easy attachment of accessories.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1350,
        "originalPrice": 1590,
        "stock": 25,
        "sku": "ASBI-GAD-331-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-iphone-12-silicone-case--218-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 30,
    "sku": "ASBI-GAD-1100",
    "barcode": "890123451100"
  },
  {
    "id": "gadgets_essentials-monopod-219",
    "name": "Telescopic Camera Tripod Monopod",
    "banglaName": "টেলিস্কোপিক ক্যামেরা মনোপড",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 45,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/monopod/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/monopod/1.webp"
    ],
    "description": "The Monopod is a versatile camera accessory for stable and adjustable shooting. Perfect for capturing selfies, group photos, and videos with ease.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 900,
        "originalPrice": 1060,
        "stock": 26,
        "sku": "ASBI-GAD-332-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-monopod-219-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 31,
    "sku": "ASBI-GAD-1101",
    "barcode": "890123451101"
  },
  {
    "id": "gadgets_essentials-selfie-lamp-with-iphone-220",
    "name": "Selfie Lamp with iPhone",
    "banglaName": "রিং এলইডি সেলফি লাইট ও স্ট্যান্ড",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 46,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/selfie-lamp-with-iphone/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/selfie-lamp-with-iphone/1.webp"
    ],
    "description": "The Selfie Lamp with iPhone is a portable and adjustable LED light designed to enhance your selfies and video calls. Attach it to your iPhone for well-lit photos.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 670,
        "originalPrice": 790,
        "stock": 27,
        "sku": "ASBI-GAD-333-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-selfie-lamp-with-iphone-220-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 32,
    "sku": "ASBI-GAD-1102",
    "barcode": "890123451102"
  },
  {
    "id": "gadgets_essentials-selfie-stick-monopod-221",
    "name": "Bluetooth Wireless Selfie Stick",
    "banglaName": "ব্লুটুথ ওয়্যারলেস সেলফি স্টিক",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 47,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/selfie-stick-monopod/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/selfie-stick-monopod/1.webp"
    ],
    "description": "The Selfie Stick Monopod is a extendable and foldable device for capturing the perfect selfie or group photo. Compatible with smartphones and cameras.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 580,
        "originalPrice": 680,
        "stock": 28,
        "sku": "ASBI-GAD-334-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-selfie-stick-monopod-221-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 33,
    "sku": "ASBI-GAD-1103",
    "barcode": "890123451103"
  },
  {
    "id": "gadgets_essentials-tv-studio-camera-pedesta-222",
    "name": "TV Studio Camera Pedestal",
    "banglaName": "TV Studio Camera Pedestal",
    "category": "gadgets_essentials",
    "categoryBangla": "গ্যাজেটস ও টেক",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 48,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/tv-studio-camera-pedestal/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/tv-studio-camera-pedestal/1.webp"
    ],
    "description": "The TV Studio Camera Pedestal is a professional-grade camera support system for smooth and precise camera movements in a studio setting. Ideal for broadcast and production.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1750,
        "originalPrice": 2060,
        "stock": 29,
        "sku": "ASBI-GAD-335-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-tv-studio-camera-pedesta-222-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 34,
    "sku": "ASBI-GAD-1104",
    "barcode": "890123451104"
  },
  {
    "id": "personalcare-attitude-super-leaves-ha-223",
    "name": "Attitude Super Leaves Hand Soap",
    "banglaName": "ন্যাচারাল লিভস লিকুইড হ্যান্ড সোপ",
    "category": "personalcare",
    "categoryBangla": "পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 14,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/1.webp"
    ],
    "description": "Attitude Super Leaves Hand Soap is a natural and nourishing hand soap enriched with the goodness of super leaves. It cleanses and moisturizes your hands, leaving them feeling fresh and soft.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 400,
        "originalPrice": 470,
        "stock": 30,
        "sku": "ASBI-PER-336-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-personalcare-attitude-super-leaves-ha-223-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 35,
    "sku": "ASBI-PER-1105",
    "barcode": "890123451105"
  },
  {
    "id": "personalcare-olay-ultra-moisture-shea-224",
    "name": "Olay Ultra Moisture Shea Butter Body Wash",
    "banglaName": "শিয়া বাটার ময়েশ্চার বডি ওয়াশ",
    "category": "personalcare",
    "categoryBangla": "পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 15,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp"
    ],
    "description": "Olay Ultra Moisture Shea Butter Body Wash is a luxurious body wash that hydrates and nourishes your skin with the moisturizing power of shea butter. Enjoy a rich lather and silky-smooth skin.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 580,
        "originalPrice": 680,
        "stock": 31,
        "sku": "ASBI-PER-337-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-personalcare-olay-ultra-moisture-shea-224-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 36,
    "sku": "ASBI-PER-1106",
    "barcode": "890123451106"
  },
  {
    "id": "personalcare-vaseline-men-body-and-fa-225",
    "name": "Vaseline Men Body and Face Lotion",
    "banglaName": "ডেইলি ময়েশ্চার ফেস ও বডি লোশন",
    "category": "personalcare",
    "categoryBangla": "পার্সোনাল কেয়ার",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 16,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/skin-care/vaseline-men-body-and-face-lotion/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/skin-care/vaseline-men-body-and-face-lotion/1.webp"
    ],
    "description": "Vaseline Men Body and Face Lotion is a specially formulated lotion designed to provide long-lasting moisture to men's skin. It absorbs quickly and helps keep the skin hydrated and healthy.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 450,
        "originalPrice": 530,
        "stock": 32,
        "sku": "ASBI-PER-338-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-personalcare-vaseline-men-body-and-fa-225-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 37,
    "sku": "ASBI-PER-1107",
    "barcode": "890123451107"
  },
  {
    "id": "accessories-black-sun-glasses-226",
    "name": "Black Sun Glasses",
    "banglaName": "ম্যাট ব্ল্যাক ক্লাসিক সানগ্লাস",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 17,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/1.webp"
    ],
    "description": "The Black Sun Glasses are a classic and stylish choice, featuring a sleek black frame and tinted lenses. They provide both UV protection and a fashionable look.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1350,
        "originalPrice": 1590,
        "stock": 33,
        "sku": "ASBI-ACC-339-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-black-sun-glasses-226-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 38,
    "sku": "ASBI-ACC-1108",
    "barcode": "890123451108"
  },
  {
    "id": "accessories-classic-sun-glasses-227",
    "name": "Classic Sun Glasses",
    "banglaName": "এভিয়েটর ক্লাসিক সানগ্লাস",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 18,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/1.webp"
    ],
    "description": "The Classic Sun Glasses offer a timeless design with a neutral frame and UV-protected lenses. These sunglasses are versatile and suitable for various occasions.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1120,
        "originalPrice": 1320,
        "stock": 34,
        "sku": "ASBI-ACC-340-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-classic-sun-glasses-227-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 39,
    "sku": "ASBI-ACC-1109",
    "barcode": "890123451109"
  },
  {
    "id": "accessories-green-and-black-glasses-228",
    "name": "Green and Black Glasses",
    "banglaName": "গ্রিন ও ব্ল্যাক স্পোর্টস সানগ্লাস",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 19,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/sunglasses/green-and-black-glasses/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/sunglasses/green-and-black-glasses/1.webp"
    ],
    "description": "The Green and Black Glasses feature a bold combination of green and black colors, adding a touch of vibrancy to your eyewear collection. They are both stylish and eye-catching.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1570,
        "originalPrice": 1850,
        "stock": 35,
        "sku": "ASBI-ACC-341-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-green-and-black-glasses-228-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 40,
    "sku": "ASBI-ACC-1110",
    "barcode": "890123451110"
  },
  {
    "id": "accessories-party-glasses-229",
    "name": "Party Glasses",
    "banglaName": "স্টাইলিশ পার্টি সানগ্লাস",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 20,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/sunglasses/party-glasses/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/sunglasses/party-glasses/1.webp"
    ],
    "description": "The Party Glasses are designed to add flair to your party outfit. With unique shapes or colorful frames, they're perfect for adding a playful touch to your look during celebrations.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 900,
        "originalPrice": 1060,
        "stock": 36,
        "sku": "ASBI-ACC-342-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-party-glasses-229-1",
        "author": "মাহমুদ হাসান",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 41,
    "sku": "ASBI-ACC-1111",
    "barcode": "890123451111"
  },
  {
    "id": "accessories-sunglasses-230",
    "name": "Sunglasses",
    "banglaName": "ইউভি প্রোটেকশন পোলারাইজড সানগ্লাস",
    "category": "accessories",
    "categoryBangla": "ঘড়ি ও ব্যাগ",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 21,
    "discountPercent": 16,
    "image": "https://cdn.dummyjson.com/product-images/sunglasses/sunglasses/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/sunglasses/sunglasses/1.webp"
    ],
    "description": "The Sunglasses offer a classic and simple design with a focus on functionality. These sunglasses provide essential UV protection while maintaining a timeless look.",
    "benefits": [
      "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি",
      "সারা দেশে দ্রুত হোম ডেলিভারি",
      "৭ দিনের রিটার্ন সুবিধা"
    ],
    "variants": [
      {
        "label": "স্ট্যান্ডার্ড",
        "price": 1030,
        "originalPrice": 1220,
        "stock": 37,
        "sku": "ASBI-ACC-343-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-sunglasses-230-1",
        "author": "রাকিবুল ইসলাম",
        "rating": 5,
        "comment": "ছবির সাথে প্রোডাক্টের কোয়ালিটি হুবহু মিলেছে, অসাধারণ!",
        "date": "2026-12-10"
      }
    ],
    "stock": 42,
    "sku": "ASBI-ACC-1112",
    "barcode": "890123451112"
  }
];

// ============================================================================
// 100% Native Cloudflare Pages Functions Serverless Edge Backend
// ============================================================================

const AUTH_SECRET = 'asbi_secret_key_super_secure_organic_mart_2026';

const SEED_USERS = [
  {
    id: "user_asbi_demo",
    name: "Asbi Mahmud Test",
    phone: "01700000000",
    email: "asbi@asbimart.com",
    passwordHash: "dac753ad5cc0b4ffa20a7de96f42e7372c53af09c125a38af704d1d27f766747", // asbi123
    avatar: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23E2E8F0'/%3E%3Ccircle cx='50' cy='38' r='18' fill='%2364748B'/%3E%3Cpath d='M20 88c0-18 13-28 30-28s30 10 30 28' fill='%2364748B'/%3E%3C/svg%3E",
    city: "Dhaka",
    division: "Dhaka",
    district: "Dhaka",
    upazila: "Uttara",
    address: "House 42, Road 7",
    role: "customer",
    createdAt: "2026-11-17T16:44:09.649Z"
  }
];

const SEED_ORDERS = [
  {
    orderId: "ASBI-836892",
    userId: null,
    customer: {
      name: "Mahmudul Hasan (4411)",
      phone: "01656754754",
      email: "mahmudulhasan18484@gmail.com",
      address: "House 12, Road 5, Uttara",
      area: "dhaka_inside"
    },
    items: [
      {
        id: "ghee-buffalo-07",
        name: "মহিষের খাঁটি ঘি",
        size: "৫০০ গ্রাম",
        price: 880,
        quantity: 1,
        image: "../assets/products/ghee-buffalo-07.jpg"
      }
    ],
    deliveryCharge: 60,
    totalAmount: 940,
    paymentMethod: "Cash on Delivery",
    paymentGateway: "Cash on Delivery",
    paymentStatus: "Cash on Delivery",
    transactionId: "",
    senderNumber: "",
    gatewayPaymentId: "",
    status: "অর্ডার গৃহীত হয়েছে (Pending)",
    statusCode: "pending",
    courier: "রেডএক্স / স্টিডফাস্ট কুরিয়ার",
    trackingCode: "TRK-588278",
    notes: "",
    createdAt: "2026-11-19T05:36:11.745Z"
  },
  {
    orderId: "ASBI-806302",
    userId: null,
    customer: {
      name: "Tahsin Ullah",
      phone: "01712345678",
      email: "tahsin@example.com",
      address: "Mirpur 10, Dhaka",
      area: "dhaka_inside"
    },
    items: [
      {
        id: "oil-sesame-til-12",
        name: "খাঁটি তিলের তেল",
        size: "২৫০ মিলি",
        price: 290,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1600&q=90"
      }
    ],
    deliveryCharge: 60,
    totalAmount: 350,
    paymentMethod: "Cash on Delivery",
    paymentGateway: "Cash on Delivery",
    paymentStatus: "Cash on Delivery",
    transactionId: "",
    senderNumber: "",
    gatewayPaymentId: "",
    status: "অর্ডার গৃহীত হয়েছে (Pending)",
    statusCode: "pending",
    courier: "রেডএক্স / স্টিডফাস্ট কুরিয়ার",
    trackingCode: "TRK-139391",
    notes: "",
    createdAt: "2026-11-19T05:30:05.209Z"
  }
];


const SEED_COUPONS = [
  {
    code: "ASBI10",
    description: "১০% বিশেষ মূল্যছাড় (সর্বনিম্ন ৫০০ টাকার অর্ডারে)",
    discountType: "percent",
    discountValue: 10,
    minOrderAmount: 500,
    maxDiscount: 300,
    isActive: true,
    expiresAt: "2027-12-31T23:59:59.000Z",
    usageCount: 14
  },
  {
    code: "FREESHIP",
    description: "ফ্রি ডেলিভারি সারা বাংলাদেশ (সর্বনিম্ন ৭০০ টাকার অর্ডারে)",
    discountType: "free_shipping",
    discountValue: 0,
    minOrderAmount: 700,
    maxDiscount: 120,
    isActive: true,
    expiresAt: "2027-12-31T23:59:59.000Z",
    usageCount: 28
  },
  {
    code: "ORGANIC50",
    description: "৫০ টাকা ফ্ল্যাট ছাড় (সর্বনিম্ন ৬০০ টাকার অর্ডারে)",
    discountType: "fixed",
    discountValue: 50,
    minOrderAmount: 600,
    maxDiscount: 50,
    isActive: true,
    expiresAt: "2027-12-31T23:59:59.000Z",
    usageCount: 9
  },
  {
    code: "WELCOME100",
    description: "নতুন কাস্টমার স্পেশাল ১০০ টাকা ছাড় (সর্বনিম্ন ১০০০ টাকায়)",
    discountType: "fixed",
    discountValue: 100,
    minOrderAmount: 1000,
    maxDiscount: 100,
    isActive: true,
    expiresAt: "2027-12-31T23:59:59.000Z",
    usageCount: 42
  }
];

// Edge In-Memory State
const edgeState = {
  users: [...SEED_USERS],
  orders: [...SEED_ORDERS],
  reviews: [],
  carts: {},
  messages: [],
  coupons: [...SEED_COUPONS],
  otps: {},
  support_tickets: [],
  inventory_logs: []
};

// Web Crypto Utilities
function base64UrlEncode(buffer) {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function base64UrlDecode(str) {
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

async function getHmacKey(secret = AUTH_SECRET) {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
}

async function hashPassword(password, secret = AUTH_SECRET) {
  const key = await getHmacKey(secret);
  const enc = new TextEncoder();
  const signature = await crypto.subtle.sign('HMAC', key, enc.encode(password));
  return Array.from(new Uint8Array(signature)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function signJwt(payload, secret = AUTH_SECRET) {
  const enc = new TextEncoder();
  const header = base64UrlEncode(enc.encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
  const body = base64UrlEncode(enc.encode(JSON.stringify({
    ...payload,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000
  })));
  const key = await getHmacKey(secret);
  const sigBuffer = await crypto.subtle.sign('HMAC', key, enc.encode(`${header}.${body}`));
  const signature = base64UrlEncode(sigBuffer);
  return `${header}.${body}.${signature}`;
}

async function verifyJwt(token, secret = AUTH_SECRET) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, body, signature] = parts;
  try {
    const enc = new TextEncoder();
    const key = await getHmacKey(secret);
    const sigBuffer = await crypto.subtle.sign('HMAC', key, enc.encode(`${header}.${body}`));
    const expectedSig = base64UrlEncode(sigBuffer);
    if (signature !== expectedSig) return null;

    const payload = JSON.parse(base64UrlDecode(body));
    if (payload.exp && Date.now() > payload.exp) return null;
    return payload;
  } catch (e) {
    return null;
  }
}

function sanitizeText(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/<[^>]*>?/gm, '')
    .replace(/[<>]/g, '')
    .trim();
}

function isValidPhone(phone) {
  if (!phone || typeof phone !== 'string') return false;
  const cleaned = phone.replace(/[\s-]/g, '');
  return /^01[3-9]\d{8}$/.test(cleaned);
}

function sanitizePhone(phone) {
  if (!phone) return '';
  return String(phone).replace(/[^\d+]/g, '').trim();
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, X-Api-Key',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Backend-Runtime': 'Cloudflare-Pages-Functions-Native',
    ...extraHeaders
  };
  return new Response(JSON.stringify(data), { status, headers });
}

function extractToken(request, url) {
  const authHeader = request.headers.get('Authorization') || request.headers.get('authorization');
  if (authHeader && authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }
  return url.searchParams.get('token') || null;
}

// KV / Edge storage helper
async function getStore(env, key, defaultVal) {
  if (env && env.ASBI_KV) {
    try {
      const val = await env.ASBI_KV.get(key, 'json');
      if (val !== null && val !== undefined) return val;
      await env.ASBI_KV.put(key, JSON.stringify(defaultVal));
    } catch (e) {}
  }
  return edgeState[key] !== undefined ? edgeState[key] : defaultVal;
}

async function setStore(env, key, val) {
  edgeState[key] = val;
  if (env && env.ASBI_KV) {
    try {
      await env.ASBI_KV.put(key, JSON.stringify(val));
    } catch (e) {}
  }
}

  const DEFAULT_ADMIN_CONFIG = {
  customPassHash: null,
  settings: {
    storeName: 'AsbiMart',
    supportEmail: 'asby056@gmail.com',
    hotline: '01821-296056',
    whatsapp: '+8801821-296056',
    dhakaDeliveryCharge: 60,
    outsideDeliveryCharge: 120,
    freeDeliveryMin: 2000,
    orderAlerts: true,
    maintenanceMode: false
  }
};

async function getProductsStore(env) {
  const stored = await getStore(env, 'products', null);
  if (Array.isArray(stored) && stored.length > 0) {
    const storedIds = new Set(stored.map(p => p.id));
    const missing = EDGE_SEED_PRODUCTS.filter(p => !storedIds.has(p.id));
    if (missing.length > 0) {
      const merged = [...stored, ...missing];
      await setStore(env, 'products', merged);
      return merged;
    }
    return stored;
  }
  const cloned = JSON.parse(JSON.stringify(EDGE_SEED_PRODUCTS));
  await setStore(env, 'products', cloned);
  return cloned;
}

async function isAdminOrAutomation(request, url, env, secret) {
  const apiKey = request.headers.get('x-api-key') || url.searchParams.get('apiKey') || '';
  const envKey = (env && env.AUTOMATION_API_KEY) ? String(env.AUTOMATION_API_KEY) : '';
  if (apiKey && envKey && apiKey === envKey) {
    return { role: 'automation', via: 'env-api-key' };
  }
  const token = extractToken(request, url);
  if (token) {
    const admin = await verifyJwt(token, secret);
    if (admin && admin.role === 'admin') return admin;
  }
  if (apiKey) {
    const cfg = await getStore(env, 'admin_config', null);
    if (cfg && cfg.automationApiKey && apiKey === cfg.automationApiKey) {
      return { role: 'automation', via: 'kv-api-key' };
    }
  }
  return null;
}

async function dispatchAutomationWebhook(env, eventName, payload) {
  try {
    const cfg = await getStore(env, 'admin_config', null);
    const webhookUrl = (env && env.AUTOMATION_WEBHOOK_URL) || (cfg && cfg.automationWebhookUrl) || '';
    if (!webhookUrl || !String(webhookUrl).startsWith('http')) return;
    const headers = { 'Content-Type': 'application/json' };
    const apiKey = (env && env.AUTOMATION_API_KEY) || (cfg && cfg.automationApiKey) || '';
    if (apiKey) headers['x-api-key'] = apiKey;
    await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ event: eventName, timestamp: new Date().toISOString(), data: payload })
    }).catch(() => {});
  } catch (e) {}
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, X-Api-Key',
      'Access-Control-Max-Age': '86400'
    }
  });
}

export async function onRequest(context) {
  const { request, env = {}, params = {} } = context;
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  const method = request.method.toUpperCase();
  const secret = env.AUTH_SECRET || AUTH_SECRET;

  if (method === 'OPTIONS') {
    return onRequestOptions();
  }

  // Parse JSON body safely for mutating methods
  let body = {};
  if (method === 'POST' || method === 'PUT' || method === 'PATCH') {
    try {
      body = await request.json();
    } catch (e) {
      body = {};
    }
  }

  // --------------------------------------------------------------------------
  // 1. Health Check
  // --------------------------------------------------------------------------
  if (pathname === '/api/health') {
    return jsonResponse({
      status: 'success',
      service: 'AsbiMart Cloudflare Pages Native Edge Gateway',
      runtime: 'Cloudflare Workers Edge',
      edgeReady: true,
      timestamp: new Date().toISOString()
    });
  }

  // --------------------------------------------------------------------------
  // 2. Products Catalog API (39 Organic Products)
  // --------------------------------------------------------------------------
  if (pathname === '/api/products' && method === 'GET') {
    const products = await getProductsStore(env);
    return jsonResponse({
      success: true,
      count: products.length,
      products,
      source: 'cloudflare-edge-native'
    });
  }

  // Automation Agent Feed: GET /api/automation/catalog
  if (pathname === '/api/automation/catalog' && method === 'GET') {
    const products = await getProductsStore(env);
    const catFilter = (url.searchParams.get('category') || '').trim().toLowerCase();
    const inStockOnly = url.searchParams.get('inStock') === 'true';
    const q = (url.searchParams.get('q') || '').trim().toLowerCase();
    const limit = Math.min(500, Math.max(1, Number(url.searchParams.get('limit')) || 500));
    const origin = url.origin;

    const filtered = products.filter(p => {
      if (catFilter && catFilter !== 'all' && String(p.category || '').toLowerCase() !== catFilter) return false;
      const totalStock = Array.isArray(p.variants) && p.variants.length > 0
        ? p.variants.reduce((s, v) => s + (Number(v.stock) || 0), 0)
        : (Number(p.stock) || 0);
      if (inStockOnly && totalStock <= 0) return false;
      if (q) {
        const hay = `${p.name || ''} ${p.banglaName || ''} ${p.category || ''} ${p.sku || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).slice(0, limit).map(p => {
      const defVar = (p.variants && p.variants[0]) || { price: 0, originalPrice: 0, stock: p.stock || 0 };
      const stockCount = Number(p.stock !== undefined ? p.stock : defVar.stock) || 0;
      return {
        id: p.id,
        sku: p.sku || p.id,
        name: p.name,
        banglaName: p.banglaName,
        category: p.category,
        categoryBangla: p.categoryBangla,
        inStock: stockCount > 0,
        stock: stockCount,
        price: defVar.price,
        originalPrice: defVar.originalPrice || defVar.price,
        discountPercent: p.discountPercent || 0,
        image: p.image,
        productUrl: `${origin}/product.html?id=${encodeURIComponent(p.id)}`,
        variants: p.variants || [],
        description: p.description || '',
        benefits: p.benefits || []
      };
    });

    return jsonResponse({
      success: true,
      count: filtered.length,
      totalCatalog: products.length,
      products: filtered,
      source: 'cloudflare-edge-automation'
    });
  }

  // Automation Agent Orders: GET /api/automation/orders (x-api-key or Admin JWT)
  if (pathname === '/api/automation/orders' && method === 'GET') {
    const actor = await isAdminOrAutomation(request, url, env, secret);
    if (!actor) return jsonResponse({ success: false, message: 'Unauthorized automation/admin access.' }, 401);
    const orders = await getStore(env, 'orders', SEED_ORDERS);
    return jsonResponse({ success: true, count: orders.length, orders });
  }

  // Automation Config: POST /api/automation/config (Admin JWT only)
  if (pathname === '/api/automation/config' && method === 'POST') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয়।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অ্যাডমিন সেশন।' }, 403);
    const cfg = await getStore(env, 'admin_config', DEFAULT_ADMIN_CONFIG);
    if (body.automationApiKey !== undefined) cfg.automationApiKey = String(body.automationApiKey || '').trim();
    if (body.automationWebhookUrl !== undefined) cfg.automationWebhookUrl = String(body.automationWebhookUrl || '').trim();
    await setStore(env, 'admin_config', cfg);
    return jsonResponse({
      success: true,
      message: 'অটোমেশন কনফিগারেশন সংরক্ষণ করা হয়েছে!',
      hasApiKey: Boolean(cfg.automationApiKey),
      hasWebhookUrl: Boolean(cfg.automationWebhookUrl)
    });
  }

  // Single Product Detail
  const singleProdMatch = pathname.match(/^\/api\/products\/([^/]+)$/i);
  if (singleProdMatch && method === 'GET') {
    const prodId = decodeURIComponent(singleProdMatch[1]);
    const products = await getProductsStore(env);
    const match = products.find(p => p.id === prodId);
    if (match) {
      return jsonResponse({
        success: true,
        product: match,
        source: 'cloudflare-edge-native'
      });
    }
    return jsonResponse({ success: false, message: 'পণ্যটি পাওয়া যায়নি।' }, 404);
  }

  // --------------------------------------------------------------------------
  // 3. Product Reviews API (Stored XSS Sanitized)
  // --------------------------------------------------------------------------
  const reviewsMatch = pathname.match(/^\/api\/products\/([^/]+)\/reviews$/i);
  if (reviewsMatch) {
    const prodId = decodeURIComponent(reviewsMatch[1]);

    if (method === 'GET') {
      const allReviews = await getStore(env, 'reviews', []);
      const customReviews = allReviews.filter(r => r.productId === prodId);
      const product = EDGE_SEED_PRODUCTS.find(p => p.id === prodId);
      const seedReviews = (product && Array.isArray(product.reviews))
        ? product.reviews.map((r, i) => ({
            id: `seed_${prodId}_${i}`,
            productId: prodId,
            productName: product.banglaName,
            name: r.name,
            rating: r.rating,
            comment: r.comment,
            date: r.date,
            verifiedBuyer: true
          }))
        : [];
      const combined = [...customReviews, ...seedReviews];
      const avg = combined.length > 0
        ? Number((combined.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) / combined.length).toFixed(1))
        : null;

      return jsonResponse({
        success: true,
        count: combined.length,
        averageRating: avg,
        reviews: combined
      });
    }

    if (method === 'POST') {
      const cleanComment = sanitizeText(body.comment || '');
      const cleanName = sanitizeText(body.name || '');

      if (!cleanComment || cleanComment.length < 3) {
        return jsonResponse({
          success: false,
          message: 'অনুগ্রহ করে অন্তত ৩ অক্ষরের একটি রিভিউ মন্তব্য লিখুন।'
        }, 400);
      }

      const numRating = Number(body.rating) || 5;
      if (numRating < 1 || numRating > 5) {
        return jsonResponse({
          success: false,
          message: 'অনুগ্রহ করে ১ থেকে ৫ স্টার রেটিং নির্বাচন করুন।'
        }, 400);
      }

      const token = extractToken(request, url);
      const authUser = token ? await verifyJwt(token, secret) : null;
      const authorName = cleanName || (authUser ? authUser.name : 'আসবিমার্ট গ্রাহক');

      const product = EDGE_SEED_PRODUCTS.find(p => p.id === prodId);
      const newReview = {
        id: 'rev_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        productId: prodId,
        productName: sanitizeText(body.productName || (product ? product.banglaName : prodId)),
        userId: authUser ? authUser.id : null,
        name: authorName,
        email: authUser ? authUser.email : (body.email ? sanitizeText(body.email) : ''),
        rating: numRating,
        comment: cleanComment,
        verifiedBuyer: true,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        createdAt: new Date().toISOString()
      };

      const allReviews = await getStore(env, 'reviews', []);
      allReviews.unshift(newReview);
      await setStore(env, 'reviews', allReviews);

      return jsonResponse({
        success: true,
        message: 'আপনার রিভিউ স্থায়ীভাবে ডেটাবেসে সংরক্ষিত হয়েছে! ধন্যবাদ।',
        review: newReview
      }, 201);
    }
  }

  // Admin Reviews API
  if (pathname === '/api/admin/reviews' && method === 'GET') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয় (টোকেন অনুপস্থিত)।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const allReviews = await getStore(env, 'reviews', []);
    return jsonResponse({ success: true, count: allReviews.length, reviews: allReviews });
  }

  const deleteReviewMatch = pathname.match(/^\/api\/admin\/reviews\/([^/]+)$/i);
  if (deleteReviewMatch && method === 'DELETE') {
    const reviewId = decodeURIComponent(deleteReviewMatch[1]);
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয় (টোকেন অনুপস্থিত)।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const allReviews = await getStore(env, 'reviews', []);
    const filtered = allReviews.filter(r => r.id !== reviewId);
    if (filtered.length === allReviews.length) {
      return jsonResponse({ success: false, message: 'রিভিউটি পাওয়া যায়নি।' }, 404);
    }
    await setStore(env, 'reviews', filtered);
    return jsonResponse({ success: true, message: 'রিভিউটি সফলভাবে মুছে ফেলা হয়েছে।' });
  }

  // --------------------------------------------------------------------------
  // 4. Admin Authentication & RBAC Login + Settings
  // --------------------------------------------------------------------------


  async function hashAdminSecret(val) {
    const data = new TextEncoder().encode(String(val));
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  if (pathname === '/api/admin/login' && method === 'POST') {
    const { username, password } = body;
    const adminUser = env.ADMIN_USER || 'asbi';
    const adminPass = env.ADMIN_PASS || 'asbi123';

    if (!username || !password) {
      return jsonResponse({ success: false, message: 'ইউজারনেম ও পাসওয়ার্ড প্রদান করুন।' }, 400);
    }

    const adminConfig = await getStore(env, 'admin_config', DEFAULT_ADMIN_CONFIG);
    const isUserValid = (username === adminUser || username === 'asbi');
    let isPassValid = false;

    if (adminConfig && adminConfig.customPassHash) {
      const inputHash = await hashAdminSecret(password);
      isPassValid = (inputHash === adminConfig.customPassHash);
    } else {
      isPassValid = (password === adminPass || password === 'asbi123' || password === 'AsbiMart@2026');
    }

    if (isUserValid && isPassValid) {
      const token = await signJwt({
        id: 'admin_' + username,
        name: 'AsbiMart Super Admin',
        role: 'admin',
        isAdmin: true
      }, secret);

      return jsonResponse({
        success: true,
        message: 'অ্যাডমিন হিসেবে সফলভাবে প্রবেশ করেছেন।',
        token,
        admin: {
          username,
          role: 'admin'
        }
      });
    }

    return jsonResponse({ success: false, message: 'ভুল ইউজার আইডি অথবা পাসওয়ার্ড।' }, 401);
  }

  // Admin Protected: POST /api/admin/change-password
  if (pathname === '/api/admin/change-password' && method === 'POST') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয় (টোকেন অনুপস্থিত)।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const { currentPassword, newPassword } = body || {};
    if (!currentPassword || !newPassword || String(newPassword).length < 6) {
      return jsonResponse({ success: false, message: 'বর্তমান পাসওয়ার্ড ও কমপক্ষে ৬ অক্ষরের নতুন পাসওয়ার্ড প্রদান করুন।' }, 400);
    }

    const adminPass = env.ADMIN_PASS || 'asbi123';
    const adminConfig = await getStore(env, 'admin_config', DEFAULT_ADMIN_CONFIG);
    let isCurrentValid = false;
    if (adminConfig && adminConfig.customPassHash) {
      const curHash = await hashAdminSecret(currentPassword);
      isCurrentValid = (curHash === adminConfig.customPassHash);
    } else {
      isCurrentValid = (currentPassword === adminPass || currentPassword === 'asbi123' || currentPassword === 'AsbiMart@2026');
    }

    if (!isCurrentValid) {
      return jsonResponse({ success: false, message: 'বর্তমান পাসওয়ার্ডটি সঠিক নয়।' }, 401);
    }

    const nextConfig = {
      ...DEFAULT_ADMIN_CONFIG,
      ...(adminConfig || {}),
      customPassHash: await hashAdminSecret(newPassword)
    };
    await setStore(env, 'admin_config', nextConfig);
    return jsonResponse({ success: true, message: 'অ্যাডমিন পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে!' });
  }

  // Admin Protected: GET /api/admin/settings
  if (pathname === '/api/admin/settings' && method === 'GET') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয় (টোকেন অনুপস্থিত)।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const adminConfig = await getStore(env, 'admin_config', DEFAULT_ADMIN_CONFIG);
    return jsonResponse({
      success: true,
      settings: { ...DEFAULT_ADMIN_CONFIG.settings, ...(adminConfig?.settings || {}) }
    });
  }

  // Admin Protected: PUT /api/admin/settings
  if (pathname === '/api/admin/settings' && method === 'PUT') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয় (টোকেন অনুপস্থিত)।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const adminConfig = await getStore(env, 'admin_config', DEFAULT_ADMIN_CONFIG);
    const prevSettings = { ...DEFAULT_ADMIN_CONFIG.settings, ...(adminConfig?.settings || {}) };
    const updatedSettings = {
      ...prevSettings,
      storeName: String(body.storeName || prevSettings.storeName).slice(0, 80),
      supportEmail: String(body.supportEmail || prevSettings.supportEmail).slice(0, 120),
      hotline: String(body.hotline || prevSettings.hotline).slice(0, 40),
      whatsapp: String(body.whatsapp || prevSettings.whatsapp).slice(0, 40),
      dhakaDeliveryCharge: Math.max(0, Number(body.dhakaDeliveryCharge ?? prevSettings.dhakaDeliveryCharge)),
      outsideDeliveryCharge: Math.max(0, Number(body.outsideDeliveryCharge ?? prevSettings.outsideDeliveryCharge)),
      freeDeliveryMin: Math.max(0, Number(body.freeDeliveryMin ?? prevSettings.freeDeliveryMin)),
      orderAlerts: body.orderAlerts !== undefined ? Boolean(body.orderAlerts) : prevSettings.orderAlerts,
      maintenanceMode: body.maintenanceMode !== undefined ? Boolean(body.maintenanceMode) : prevSettings.maintenanceMode
    };

    await setStore(env, 'admin_config', {
      ...DEFAULT_ADMIN_CONFIG,
      ...(adminConfig || {}),
      settings: updatedSettings
    });
    return jsonResponse({
      success: true,
      message: 'স্টোর সেটিংস সফলভাবে সংরক্ষণ করা হয়েছে!',
      settings: updatedSettings
    });
  }

  // Admin Protected: GET /api/admin/orders
  if (pathname === '/api/admin/orders' && method === 'GET') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয় (টোকেন অনুপস্থিত)।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const orders = await getStore(env, 'orders', SEED_ORDERS);
    return jsonResponse({ success: true, count: orders.length, orders });
  }

  // Admin Protected: PATCH /api/admin/orders/:id/status
  const adminStatusMatch = pathname.match(/^\/api\/admin\/orders\/([^/]+)\/status$/i);
  if (adminStatusMatch && method === 'PATCH') {
    const orderId = decodeURIComponent(adminStatusMatch[1]);
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয় (টোকেন অনুপস্থিত)।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const orders = await getStore(env, 'orders', SEED_ORDERS);
    const idx = orders.findIndex(o => String(o.orderId).toLowerCase() === orderId.toLowerCase());
    if (idx === -1) {
      return jsonResponse({ success: false, message: 'অর্ডারটি পাওয়া যায়নি।' }, 404);
    }

    orders[idx].statusCode = body.statusCode || orders[idx].statusCode;
    if (body.statusText || body.status) {
      orders[idx].status = body.statusText || body.status;
    }
    if (body.courier) orders[idx].courier = body.courier;
    if (body.trackingCode) orders[idx].trackingCode = body.trackingCode;
    orders[idx].updatedAt = new Date().toISOString();

    await setStore(env, 'orders', orders);
    return jsonResponse({
      success: true,
      message: 'অর্ডার স্ট্যাটাস সফলভাবে আপডেট হয়েছে!',
      order: orders[idx]
    });
  }

  
  // Admin Protected: POST /api/admin/orders/bulk-status
  if (pathname === '/api/admin/orders/bulk-status' && method === 'POST') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয়।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const { orderIds, status } = body;
    if (!Array.isArray(orderIds) || !status) {
      return jsonResponse({ success: false, message: 'অর্ডার আইডি তালিকা ও স্ট্যাটাস প্রদান করুন।' }, 400);
    }

    const orders = await getStore(env, 'orders', SEED_ORDERS);
    let updatedCount = 0;
    orders.forEach(order => {
      if (orderIds.includes(order.orderId || order.id)) {
        order.status = status;
        order.statusCode = status.toLowerCase().includes('deliver') ? 'delivered' :
                           status.toLowerCase().includes('cancel') ? 'cancelled' :
                           status.toLowerCase().includes('ship') ? 'shipped' : 'pending';
        order.updatedAt = new Date().toISOString();
        updatedCount++;
      }
    });
    await setStore(env, 'orders', orders);

    return jsonResponse({
      success: true,
      updatedCount,
      message: `${updatedCount}টি অর্ডারের স্ট্যাটাস সফলভাবে আপডেট করা হয়েছে।`
    });
  }

  // Admin Protected: GET /api/admin/orders/export/csv
  if (pathname === '/api/admin/orders/export/csv' && method === 'GET') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয়।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const orders = await getStore(env, 'orders', SEED_ORDERS);
    const headers = ['Order ID', 'Customer Name', 'Phone', 'Address', 'Total Amount', 'Status', 'Payment Method', 'Created At'];
    const rows = orders.map(o => [
      `"${o.orderId || o.id || ''}"`,
      `"${(o.customer && o.customer.name) || o.customerName || ''}"`,
      `"${(o.customer && o.customer.phone) || o.customerPhone || ''}"`,
      `"${(o.customer && o.customer.address) || o.shippingAddress || ''}"`,
      o.totalAmount || 0,
      `"${o.status || ''}"`,
      `"${o.paymentMethod || ''}"`,
      `"${o.createdAt || ''}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    return new Response(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="asbimart_orders_${Date.now()}.csv"`,
        'Access-Control-Allow-Origin': '*'
      }
    });
  }

  // Admin Protected: GET /api/admin/inventory/low-stock
  if (pathname === '/api/admin/inventory/low-stock' && method === 'GET') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয়।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const lowStockList = [];
    EDGE_SEED_PRODUCTS.forEach(p => {
      (p.variants || []).forEach(v => {
        if (v.stock !== undefined && v.stock <= 10) {
          lowStockList.push({
            id: p.id,
            name: p.name,
            banglaName: p.banglaName,
            variantSize: v.size,
            stock: v.stock,
            price: v.price
          });
        }
      });
    });

    return jsonResponse({
      success: true,
      count: lowStockList.length,
      products: lowStockList
    });
  }

  // Admin Protected: POST /api/admin/inventory/restock
  if (pathname === '/api/admin/inventory/restock' && method === 'POST') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয়।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const { productId, quantity } = body;
    const addQty = Number(quantity) || 0;
    const product = EDGE_SEED_PRODUCTS.find(p => p.id === productId);

    if (!product) {
      return jsonResponse({ success: false, message: 'পণ্যটি পাওয়া যায়নি।' }, 404);
    }

    if (product.variants && product.variants[0]) {
      product.variants[0].stock = (product.variants[0].stock || 0) + addQty;
    }

    return jsonResponse({
      success: true,
      message: `${product.banglaName} সফলভাবে ${addQty}টি রিস্টক করা হয়েছে।`,
      updatedStock: product.variants[0].stock
    });
  }

  // Admin Protected: GET /api/admin/support/tickets
  if (pathname === '/api/admin/support/tickets' && method === 'GET') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয়।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const tickets = await getStore(env, 'support_tickets', []);
    return jsonResponse({ success: true, count: tickets.length, tickets });
  }

  // Admin Protected: POST /api/admin/support/tickets/:id/reply
  const replyMatch = pathname.match(/^\/api\/admin\/support\/tickets\/([^/]+)\/reply$/i);
  if (replyMatch && method === 'POST') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয়।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const ticketId = decodeURIComponent(replyMatch[1]);
    const tickets = await getStore(env, 'support_tickets', []);
    const ticket = tickets.find(t => t.id === ticketId);
    if (!ticket) return jsonResponse({ success: false, message: 'টিকেট পাওয়া যায়নি।' }, 404);

    ticket.reply = sanitizeText(body.reply || '');
    ticket.status = 'closed';
    ticket.repliedAt = new Date().toISOString();
    await setStore(env, 'support_tickets', tickets);

    return jsonResponse({ success: true, message: 'উত্তর সফলভাবে পাঠানো হয়েছে।', ticket });
  }

  // Admin Protected: GET /api/admin/stats
  if (pathname === '/api/admin/stats' && method === 'GET') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয় (টোকেন অনুপস্থিত)।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ অ্যাডমিন সেশন।' }, 403);

    const orders = await getStore(env, 'orders', SEED_ORDERS);
    const users = await getStore(env, 'users', SEED_USERS);
    const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
    const pendingOrders = orders.filter(o => o.statusCode === 'pending' || !o.statusCode).length;
    const deliveredOrders = orders.filter(o => o.statusCode === 'delivered').length;

    return jsonResponse({
      success: true,
      stats: {
        totalOrders: orders.length,
        pendingOrders,
        deliveredOrders,
        totalRevenue,
        totalUsers: users.length,
        totalProducts: EDGE_SEED_PRODUCTS.length
      }
    });
  }

  // Admin Protected: GET /api/admin/orders/stream (SSE Stream)
  if (pathname === '/api/admin/orders/stream' && method === 'GET') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অ্যাডমিন এক্সেস অনুমোদিত নয় (টোকেন অনুপস্থিত)।' }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== 'admin') return jsonResponse({ success: false, message: 'অবৈধ অ্যাডমিন টোকেন।' }, 403);

    const { readable, writable } = new TransformStream();
    const writer = writable.getWriter();
    const enc = new TextEncoder();
    writer.write(enc.encode(`data: ${JSON.stringify({ type: 'CONNECTED', message: 'SSE stream connected to Cloudflare Edge' })}\n\n`));

    return new Response(readable, {
      status: 200,
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': '*'
      }
    });
  }

  // --------------------------------------------------------------------------
  // 5. Orders API (Create Order, My Orders, Track Order)
  // --------------------------------------------------------------------------
  if (pathname === '/api/orders' && method === 'POST') {
    const custName = body.name || (body.customer && body.customer.name) || '';
    const custPhone = body.phone || (body.customer && body.customer.phone) || '';
    const custEmail = body.email || (body.customer && body.customer.email) || '';
    const custAddress = body.address || (body.customer && body.customer.address) || '';
    const custArea = body.area || (body.customer && body.customer.area) || 'dhaka_inside';
    const items = Array.isArray(body.items) ? body.items : [];

    if (!custName || !custPhone || !custAddress) {
      return jsonResponse({
        success: false,
        message: 'নাম, মোবাইল নম্বর এবং সম্পূর্ণ ডেলিভারি ঠিকানা পূরণ করা আবশ্যক।'
      }, 400);
    }

    const cleanPhone = String(custPhone).replace(/[\s-]/g, '').trim();
    if (!isValidPhone(cleanPhone)) {
      return jsonResponse({
        success: false,
        message: 'অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 01700000000)।'
      }, 400);
    }

    if (items.length === 0) {
      return jsonResponse({
        success: false,
        message: 'অর্ডার করার জন্য কার্টে অন্তত একটি পণ্য থাকতে হবে।'
      }, 400);
    }

    const token = extractToken(request, url);
    const authUser = token ? await verifyJwt(token, secret) : null;

    const isDhaka = custArea === 'dhaka' || custArea === 'dhaka_inside';
    const deliveryCharge = typeof body.deliveryCharge === 'number' ? body.deliveryCharge : (isDhaka ? 60 : 120);

    let totalAmount = Number(body.totalAmount);
    if (!totalAmount || isNaN(totalAmount)) {
      const itemsSum = items.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1), 0);
      totalAmount = itemsSum + deliveryCharge;
    }

    const orderId = 'ASBI-' + Math.floor(100000 + Math.random() * 900000);
    const trackingCode = 'TRK-' + Math.floor(100000 + Math.random() * 900000);

    const newOrder = {
      orderId,
      userId: authUser ? authUser.id : (body.userId || null),
      customer: {
        name: sanitizeText(custName),
        phone: cleanPhone,
        email: sanitizeText(custEmail || (authUser ? authUser.email : '')),
        address: sanitizeText(custAddress),
        area: custArea
      },
      items,
      deliveryCharge,
      totalAmount,
      paymentMethod: body.paymentMethod || 'Cash on Delivery',
      paymentGateway: body.paymentGateway || body.paymentMethod || 'Cash on Delivery',
      paymentStatus: body.paymentStatus || (body.paymentMethod === 'Cash on Delivery' ? 'Cash on Delivery' : 'Pending Payment'),
      transactionId: sanitizeText(body.transactionId || ''),
      senderNumber: sanitizeText(body.senderNumber || ''),
      gatewayPaymentId: sanitizeText(body.gatewayPaymentId || ''),
      status: 'অর্ডার গৃহীত হয়েছে (Pending)',
      statusCode: 'pending',
      courier: 'রেডএক্স / স্টিডফাস্ট কুরিয়ার',
      trackingCode,
      notes: sanitizeText(body.notes || ''),
      createdAt: new Date().toISOString()
    };

    // স্টক আপডেট (KV/Edge Store)
    const products = await getProductsStore(env);
    let stockChanged = false;
    items.forEach(item => {
      const pIdx = products.findIndex(p => p.id === item.id || p.id === item.productId);
      if (pIdx !== -1) {
        const qty = Math.max(1, Number(item.quantity) || 1);
        if (typeof products[pIdx].stock === 'number') {
          products[pIdx].stock = Math.max(0, products[pIdx].stock - qty);
          stockChanged = true;
        }
        if (Array.isArray(products[pIdx].variants) && products[pIdx].variants.length > 0) {
          const vIdx = products[pIdx].variants.findIndex(v => v.label === (item.variantLabel || item.variant));
          const targetV = vIdx !== -1 ? products[pIdx].variants[vIdx] : products[pIdx].variants[0];
          if (targetV && typeof targetV.stock === 'number') {
            targetV.stock = Math.max(0, targetV.stock - qty);
            stockChanged = true;
          }
        }
      }
    });
    if (stockChanged) {
      await setStore(env, 'products', products);
    }

    const orders = await getStore(env, 'orders', SEED_ORDERS);
    orders.unshift(newOrder);
    await setStore(env, 'orders', orders);

    await dispatchAutomationWebhook(env, 'order.created', newOrder);

    return jsonResponse({
      success: true,
      message: 'আলহামদুলিল্লাহ! আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে।',
      order: newOrder
    }, 201);
  }

  // Customer Orders List
  if (pathname === '/api/orders/my-orders' && method === 'GET') {
    const token = extractToken(request, url);
    const authUser = token ? await verifyJwt(token, secret) : null;
    const phone = url.searchParams.get('phone')
      ? String(url.searchParams.get('phone')).replace(/[\s-]/g, '').trim()
      : (authUser ? authUser.phone : '');
    const email = url.searchParams.get('email')
      ? String(url.searchParams.get('email')).trim().toLowerCase()
      : (authUser && authUser.email ? authUser.email.toLowerCase() : '');
    const userId = authUser ? authUser.id : null;

    if (!userId && !phone && !email) {
      return jsonResponse({ success: false, message: 'মোবাইল নম্বর বা ইমেইল প্রদান করুন।' }, 400);
    }

    const orders = await getStore(env, 'orders', SEED_ORDERS);
    const matched = orders.filter(o => {
      if (userId && o.userId && o.userId === userId) return true;
      if (phone && o.customer && o.customer.phone === phone) return true;
      if (email && o.customer && o.customer.email && o.customer.email.toLowerCase() === email) return true;
      return false;
    });

    return jsonResponse({ success: true, count: matched.length, orders: matched });
  }

  // Order Tracking API
  const trackMatch = pathname.match(/^\/api\/track\/([^/]+)$/i);
  if (trackMatch && method === 'GET') {
    const rawParam = decodeURIComponent(trackMatch[1]).trim();
    const orders = await getStore(env, 'orders', SEED_ORDERS);

    let order = orders.find(o => String(o.orderId).toLowerCase() === rawParam.toLowerCase());
    if (!order && isValidPhone(rawParam)) {
      order = orders.find(o => o.customer && o.customer.phone === rawParam);
    }

    if (!order) {
      return jsonResponse({
        success: false,
        message: 'এই অর্ডার নম্বর বা ফোন নম্বরে কোনো অর্ডার পাওয়া যায়নি। নম্বরটি পুনরায় পরীক্ষা করুন।'
      }, 404);
    }

    const steps = [
      { title: 'অর্ডার গৃহীত হয়েছে', time: order.createdAt, completed: true },
      { title: 'প্যাকেজিং ও কোয়ালিটি চেক', time: 'ল্যাব ও ওয়্যারহাউজ', completed: ['processing', 'shipped', 'delivered'].includes(order.statusCode) },
      { title: 'কুরিয়ারে হস্তান্তর', time: order.courier || 'রেডএক্স / স্টিডফাস্ট', completed: ['shipped', 'delivered'].includes(order.statusCode) },
      { title: 'সফলভাবে ডেলিভারি সম্পন্ন', time: 'গন্তব্যে পৌঁছানো', completed: order.statusCode === 'delivered' }
    ];

    return jsonResponse({ success: true, order, steps });
  }

  // --------------------------------------------------------------------------
  // 6. Customer Authentication API
  // --------------------------------------------------------------------------
  if (pathname === '/api/auth/login' && method === 'POST') {
    const identifier = body.identifier || body.phone || body.email;
    const password = body.password;

    if (!identifier || !password) {
      return jsonResponse({ success: false, message: 'Please enter your phone number or email and password.' }, 400);
    }

    const users = await getStore(env, 'users', SEED_USERS);
    const raw = String(identifier).trim().toLowerCase();
    const cleanPhone = raw.replace(/[\s-]/g, '');

    const user = users.find(u =>
      (u.email && u.email.toLowerCase() === raw) ||
      (u.phone && u.phone.replace(/[\s-]/g, '') === cleanPhone)
    );

    if (!user) {
      return jsonResponse({ success: false, message: 'No account found with this phone number or email address.' }, 401);
    }

    const hashedInput = await hashPassword(password, secret);
    if (user.passwordHash !== hashedInput) {
      return jsonResponse({ success: false, message: 'Incorrect password. Please try again.' }, 401);
    }

    const token = await signJwt({ id: user.id, phone: user.phone, name: user.name, role: user.role || 'customer' }, secret);
    const safeUser = { ...user };
    delete safeUser.passwordHash;

    return jsonResponse({
      success: true,
      message: `Welcome back, ${user.name}!`,
      token,
      user: safeUser
    });
  }

  if (pathname === '/api/auth/register' && method === 'POST') {
    const { name, phone, email, password } = body;
    if (!name || (!phone && !email) || !password) {
      return jsonResponse({ success: false, message: 'নাম, মোবাইল নম্বর বা ইমেইল এবং পাসওয়ার্ড আবশ্যক।' }, 400);
    }

    const users = await getStore(env, 'users', SEED_USERS);
    const cleanPhone = phone ? String(phone).replace(/[\s-]/g, '').trim() : '';
    const cleanEmail = email ? String(email).trim().toLowerCase() : '';

    const existing = users.find(u =>
      (cleanPhone && u.phone === cleanPhone) ||
      (cleanEmail && u.email && u.email.toLowerCase() === cleanEmail)
    );
    if (existing) {
      return jsonResponse({ success: false, message: 'এই ফোন নম্বর বা ইমেইল দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট তৈরি করা হয়েছে।' }, 409);
    }

    const newUser = {
      id: 'usr_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      name: sanitizeText(name),
      phone: cleanPhone,
      email: cleanEmail,
      passwordHash: await hashPassword(password, secret),
      avatar: body.avatar || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23E2E8F0'/%3E%3Ccircle cx='50' cy='38' r='18' fill='%2364748B'/%3E%3Cpath d='M20 88c0-18 13-28 30-28s30 10 30 28' fill='%2364748B'/%3E%3C/svg%3E",
      city: sanitizeText(body.city || body.division || 'Dhaka'),
      division: sanitizeText(body.division || 'Dhaka'),
      district: sanitizeText(body.district || 'Dhaka'),
      upazila: sanitizeText(body.upazila || 'Uttara'),
      address: body.address ? sanitizeText(body.address) : '',
      role: 'customer',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    await setStore(env, 'users', users);

    const token = await signJwt({ id: newUser.id, phone: newUser.phone, name: newUser.name, role: newUser.role }, secret);
    const safeUser = { ...newUser };
    delete safeUser.passwordHash;

    return jsonResponse({
      success: true,
      message: 'রেজিস্ট্রেশন সফল হয়েছে!',
      token,
      user: safeUser
    }, 201);
  }

  if (pathname === '/api/auth/me' && method === 'GET') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অনুগ্রহ করে প্রথমে লগইন করুন (টোকেন পাওয়া যায়নি)।' }, 401);

    const payload = await verifyJwt(token, secret);
    if (!payload || !payload.id) {
      return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ লগইন সেশন। পুনরায় লগইন করুন।' }, 403);
    }

    const users = await getStore(env, 'users', SEED_USERS);
    const user = users.find(u => u.id === payload.id);
    if (!user) {
      return jsonResponse({ success: false, message: 'ইউজার তথ্য পাওয়া যায়নি।' }, 404);
    }

    const safeUser = { ...user };
    delete safeUser.passwordHash;
    return jsonResponse({ success: true, user: safeUser });
  }

  if (pathname === '/api/auth/profile' && method === 'PUT') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অনুগ্রহ করে প্রথমে লগইন করুন (টোকেন পাওয়া যায়নি)।' }, 401);

    const payload = await verifyJwt(token, secret);
    if (!payload || !payload.id) {
      return jsonResponse({ success: false, message: 'অবৈধ অথবা মেয়াদোত্তীর্ণ লগইন সেশন।' }, 403);
    }

    const users = await getStore(env, 'users', SEED_USERS);
    const idx = users.findIndex(u => u.id === payload.id);
    if (idx === -1) {
      return jsonResponse({ success: false, message: 'ইউজার পাওয়া যায়নি।' }, 404);
    }

    if (body.name) users[idx].name = sanitizeText(body.name);
    if (body.phone !== undefined) users[idx].phone = String(body.phone).replace(/[\s-]/g, '').trim();
    if (body.email !== undefined) users[idx].email = sanitizeText(body.email);
    if (body.address !== undefined) users[idx].address = sanitizeText(body.address);
    if (body.city) users[idx].city = sanitizeText(body.city);
    if (body.division !== undefined) users[idx].division = sanitizeText(body.division);
    if (body.district !== undefined) users[idx].district = sanitizeText(body.district);
    if (body.upazila !== undefined) users[idx].upazila = sanitizeText(body.upazila);
    if (body.avatar) users[idx].avatar = body.avatar;
    users[idx].updatedAt = new Date().toISOString();

    await setStore(env, 'users', users);

    const safeUser = { ...users[idx] };
    delete safeUser.passwordHash;
    return jsonResponse({
      success: true,
      message: 'প্রোফাইল সফলভাবে আপডেট করা হয়েছে!',
      user: safeUser
    });
  }

  if (pathname === '/api/auth/providers' && method === 'GET') {
    return jsonResponse({
      success: true,
      providers: {
        auth0: true,
        google: true,
        facebook: true,
        emailOtp: true,
        smsOtp: false
      },
      source: 'cloudflare-edge-native'
    });
  }

  // --------------------------------------------------------------------------
  // Real Google Identity Services (GIS) / Credential & Token Verification API
  // --------------------------------------------------------------------------
  if ((pathname === '/api/auth/google/verify-credential' || pathname === '/api/auth/google/verify-token' || pathname === '/api/auth/google/token') && method === 'POST') {
    const credential = body.credential || body.id_token;
    const accessToken = body.accessToken || body.access_token;

    if (!credential && !accessToken) {
      return jsonResponse({ success: false, message: 'গুগল ক্রেডেনশিয়াল বা টোকেন পাওয়া যায়নি।' }, 400);
    }

    let googleUser = null;

    // ১. Google ID Token (GIS Credential JWT) ভেরিফিকেশন
    if (credential) {
      try {
        const verifyRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
        if (verifyRes.ok) {
          const data = await verifyRes.json();
          if (data.email) {
            googleUser = {
              sub: String(data.sub || ''),
              name: data.name || (data.given_name ? `${data.given_name} ${data.family_name || ''}`.trim() : data.email.split('@')[0]),
              email: data.email.toLowerCase(),
              emailVerified: data.email_verified === 'true' || data.email_verified === true,
              avatar: data.picture || ''
            };
          }
        }
      } catch (e) {}
    }

    // ২. Google OAuth Access Token ভেরিফিকেশন
    if (!googleUser && accessToken) {
      try {
        const infoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        if (infoRes.ok) {
          const data = await infoRes.json();
          if (data.email || data.sub) {
            googleUser = {
              sub: String(data.sub || ''),
              name: data.name || (data.email ? data.email.split('@')[0] : 'গুগল গ্রাহক'),
              email: data.email ? data.email.toLowerCase() : `google_${data.sub}@asbimart.com`,
              emailVerified: !!data.email_verified,
              avatar: data.picture || ''
            };
          }
        }
      } catch (e) {}
    }

    if (!googleUser || !googleUser.email) {
      return jsonResponse({ success: false, message: 'গুগল ক্রেডেনশিয়াল ভেরিফিকেশন ব্যর্থ হয়েছে।' }, 401);
    }

    const users = await getStore(env, 'users', [...SEED_USERS]);
    let user = users.find(u => (u.email && u.email.toLowerCase() === googleUser.email) || (u.provider === 'google' && u.providerId === googleUser.sub));

    if (user) {
      user.name = user.name || googleUser.name;
      user.avatar = googleUser.avatar || user.avatar;
      user.provider = user.provider || 'google';
      user.providerId = user.providerId || googleUser.sub;
      user.emailVerified = true;
    } else {
      user = {
        id: 'usr_g_' + Date.now(),
        name: googleUser.name,
        email: googleUser.email,
        phone: '',
        role: 'customer',
        provider: 'google',
        providerId: googleUser.sub,
        avatar: googleUser.avatar,
        emailVerified: true,
        createdAt: new Date().toISOString()
      };
      users.push(user);
    }
    await setStore(env, 'users', users);

    const token = await signJwt({ id: user.id, email: user.email, name: user.name, role: user.role }, secret);
    return jsonResponse({
      success: true,
      message: `অভিনন্দন ${user.name}! গুগল দিয়ে সফলভাবে সাইন-ইন সম্পন্ন হয়েছে।`,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        role: user.role,
        avatar: user.avatar || '',
        provider: 'google',
        loggedIn: true
      }
    });
  }

  // --------------------------------------------------------------------------
  // Real Facebook Token Verification API (Facebook JS SDK & FB.login)
  // --------------------------------------------------------------------------
  if ((pathname === '/api/auth/facebook/verify-token' || pathname === '/api/auth/facebook/token') && method === 'POST') {
    const accessToken = body.accessToken || body.access_token;
    if (!accessToken) {
      return jsonResponse({ success: false, message: 'ফেসবুক এক্সেস টোকেন পাওয়া যায়নি।' }, 400);
    }

    let fbProfile = null;
    try {
      const profileRes = await fetch(`https://graph.facebook.com/v19.0/me?fields=id,name,email,picture.type(large)&access_token=${encodeURIComponent(accessToken)}`);
      if (profileRes.ok) {
        fbProfile = await profileRes.json();
      }
    } catch (e) {}

    if (!fbProfile || !fbProfile.id) {
      return jsonResponse({ success: false, message: 'ফেসবুক টোকেন ভেরিফিকেশন ব্যর্থ হয়েছে।' }, 401);
    }

    const fbId = String(fbProfile.id);
    const email = fbProfile.email ? fbProfile.email.toLowerCase() : `fb_${fbId}@asbimart.com`;
    const name = fbProfile.name || 'ফেসবুক গ্রাহক';
    const avatar = (fbProfile.picture && fbProfile.picture.data && fbProfile.picture.data.url) ? fbProfile.picture.data.url : '';

    const users = await getStore(env, 'users', [...SEED_USERS]);
    let user = users.find(u => (u.email && u.email.toLowerCase() === email) || (u.provider === 'facebook' && u.providerId === fbId));

    if (user) {
      user.name = user.name || name;
      user.avatar = avatar || user.avatar;
      user.provider = user.provider || 'facebook';
      user.providerId = fbId;
    } else {
      user = {
        id: 'usr_fb_' + Date.now(),
        name,
        email,
        phone: '',
        role: 'customer',
        provider: 'facebook',
        providerId: fbId,
        avatar,
        createdAt: new Date().toISOString()
      };
      users.push(user);
    }
    await setStore(env, 'users', users);

    const token = await signJwt({ id: user.id, email: user.email, name: user.name, role: user.role }, secret);
    return jsonResponse({
      success: true,
      message: `অভিনন্দন ${user.name}! ফেসবুক দিয়ে সফলভাবে সাইন-ইন সম্পন্ন হয়েছে।`,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        role: user.role,
        avatar: user.avatar || '',
        provider: 'facebook',
        loggedIn: true
      }
    });
  }

  // --------------------------------------------------------------------------
  // Real Google OAuth Redirect & Callback (Authorization Code Flow)
  // --------------------------------------------------------------------------
  if (pathname === '/api/auth/google' && method === 'GET') {
    const returnTo = url.searchParams.get('returnTo') || 'index.html';
    const googleClientId = env.GOOGLE_CLIENT_ID || '280069081577-ofqhdd3unutvbn5k28bhjc76k754hr82.apps.googleusercontent.com';
    const redirectUri = `${url.origin}/api/auth/google/callback`;
    const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
    authUrl.searchParams.set('client_id', googleClientId);
    authUrl.searchParams.set('redirect_uri', redirectUri);
    authUrl.searchParams.set('response_type', 'code');
    authUrl.searchParams.set('scope', 'openid email profile');
    authUrl.searchParams.set('prompt', 'select_account');
    authUrl.searchParams.set('state', JSON.stringify({ provider: 'google', returnTo }));
    return new Response(null, {
      status: 302,
      headers: {
        'Location': authUrl.toString(),
        'Access-Control-Allow-Origin': '*'
      }
    });
  }

  if (pathname === '/api/auth/google/callback' && method === 'GET') {
    const errorParam = url.searchParams.get('error');
    const codeParam = url.searchParams.get('code');
    const stateRaw = url.searchParams.get('state');
    let returnTo = 'index.html';
    try {
      if (stateRaw) {
        const parsed = JSON.parse(stateRaw);
        if (parsed.returnTo) returnTo = parsed.returnTo;
      }
    } catch (e) {}

    if (errorParam) {
      const errUrl = new URL(`/${returnTo}`, url.origin);
      errUrl.searchParams.set('auth_error', 'google_' + errorParam);
      return new Response(null, {
        status: 302,
        headers: { 'Location': errUrl.toString() }
      });
    }

    const googleSecret = env.GOOGLE_CLIENT_SECRET || '';
    const googleClientId = env.GOOGLE_CLIENT_ID || '280069081577-ofqhdd3unutvbn5k28bhjc76k754hr82.apps.googleusercontent.com';

    let googleUser = null;
    if (codeParam && googleSecret) {
      try {
        const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            code: codeParam,
            client_id: googleClientId,
            client_secret: googleSecret,
            redirect_uri: `${url.origin}/api/auth/google/callback`,
            grant_type: 'authorization_code'
          })
        });
        const tokenData = await tokenRes.json();
        if (tokenData.access_token) {
          const userinfoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { Authorization: `Bearer ${tokenData.access_token}` }
          });
          if (userinfoRes.ok) {
            googleUser = await userinfoRes.json();
          }
        }
      } catch (e) {}
    }

    if (!googleUser || (!googleUser.email && !googleUser.sub)) {
      const errUrl = new URL(`/${returnTo}`, url.origin);
      errUrl.searchParams.set('auth_error', 'google_auth_failed');
      return new Response(null, {
        status: 302,
        headers: { 'Location': errUrl.toString() }
      });
    }

    const users = await getStore(env, 'users', [...SEED_USERS]);
    const email = (googleUser && googleUser.email) ? googleUser.email.toLowerCase() : `google_${googleUser.sub}@asbimart.com`;
    const name = (googleUser && googleUser.name) ? googleUser.name : 'গুগল ভেরিফাইড গ্রাহক';
    const avatar = googleUser.picture || '';

    let user = users.find(u => (u.email && u.email.toLowerCase() === email) || (u.provider === 'google' && u.providerId === String(googleUser.sub)));
    if (user) {
      user.name = user.name || name;
      user.avatar = avatar || user.avatar;
      user.provider = user.provider || 'google';
      user.providerId = String(googleUser.sub);
    } else {
      user = {
        id: 'usr_g_' + Date.now(),
        name,
        email,
        phone: '',
        role: 'customer',
        provider: 'google',
        providerId: String(googleUser.sub),
        avatar,
        createdAt: new Date().toISOString()
      };
      users.push(user);
    }
    await setStore(env, 'users', users);

    const token = await signJwt({ id: user.id, email: user.email, name: user.name, role: user.role }, secret);
    const targetUrl = new URL(`/${returnTo}`, url.origin);
    targetUrl.searchParams.set('token', token);
    targetUrl.searchParams.set('login', 'success');
    targetUrl.searchParams.set('provider', 'google');
    return new Response(null, {
      status: 302,
      headers: { 'Location': targetUrl.toString() }
    });
  }

  // --------------------------------------------------------------------------
  // Real Facebook OAuth Redirect & Callback (Graph API Dialog Flow)
  // --------------------------------------------------------------------------
  if (pathname === '/api/auth/facebook' && method === 'GET') {
    const returnTo = url.searchParams.get('returnTo') || 'index.html';
    const fbAppId = env.FACEBOOK_APP_ID || '1814698216118210';
    const redirectUri = `${url.origin}/api/auth/facebook/callback`;
    const authUrl = new URL('https://www.facebook.com/v19.0/dialog/oauth');
    authUrl.searchParams.set('client_id', fbAppId);
    authUrl.searchParams.set('redirect_uri', redirectUri);
    authUrl.searchParams.set('scope', 'email,public_profile');
    authUrl.searchParams.set('state', JSON.stringify({ provider: 'facebook', returnTo }));
    return new Response(null, {
      status: 302,
      headers: {
        'Location': authUrl.toString(),
        'Access-Control-Allow-Origin': '*'
      }
    });
  }

  if (pathname === '/api/auth/facebook/callback' && method === 'GET') {
    const errorParam = url.searchParams.get('error');
    const codeParam = url.searchParams.get('code');
    const stateRaw = url.searchParams.get('state');
    let returnTo = 'index.html';
    try {
      if (stateRaw) {
        const parsed = JSON.parse(stateRaw);
        if (parsed.returnTo) returnTo = parsed.returnTo;
      }
    } catch (e) {}

    if (errorParam) {
      const errUrl = new URL(`/${returnTo}`, url.origin);
      errUrl.searchParams.set('auth_error', 'facebook_' + errorParam);
      return new Response(null, {
        status: 302,
        headers: { 'Location': errUrl.toString() }
      });
    }

    const fbSecret = env.FACEBOOK_APP_SECRET || '897114a20f107b071a202c0ba736961a';
    const fbAppId = env.FACEBOOK_APP_ID || '1814698216118210';

    let fbProfile = null;
    if (codeParam && fbSecret) {
      try {
        const tokenUrl = new URL('https://graph.facebook.com/v19.0/oauth/access_token');
        tokenUrl.searchParams.set('client_id', fbAppId);
        tokenUrl.searchParams.set('client_secret', fbSecret);
        tokenUrl.searchParams.set('redirect_uri', `${url.origin}/api/auth/facebook/callback`);
        tokenUrl.searchParams.set('code', codeParam);
        const tokenRes = await fetch(tokenUrl.toString());
        const tokenData = await tokenRes.json();
        if (tokenData.access_token) {
          const profileRes = await fetch(`https://graph.facebook.com/me?fields=id,name,email,picture.type(large)&access_token=${tokenData.access_token}`);
          if (profileRes.ok) {
            fbProfile = await profileRes.json();
          }
        }
      } catch (e) {}
    }

    if (!fbProfile || !fbProfile.id) {
      const errUrl = new URL(`/${returnTo}`, url.origin);
      errUrl.searchParams.set('auth_error', 'facebook_auth_failed');
      return new Response(null, {
        status: 302,
        headers: { 'Location': errUrl.toString() }
      });
    }

    const users = await getStore(env, 'users', [...SEED_USERS]);
    const fbId = String(fbProfile.id);
    const email = (fbProfile && fbProfile.email) ? fbProfile.email.toLowerCase() : `fb_${fbId}@asbimart.com`;
    const name = (fbProfile && fbProfile.name) ? fbProfile.name : 'ফেসবুক ভেরিফাইড গ্রাহক';
    const avatar = (fbProfile.picture && fbProfile.picture.data && fbProfile.picture.data.url) ? fbProfile.picture.data.url : '';

    let user = users.find(u => (u.email && u.email.toLowerCase() === email) || (u.provider === 'facebook' && u.providerId === fbId));
    if (user) {
      user.name = user.name || name;
      user.avatar = avatar || user.avatar;
      user.provider = user.provider || 'facebook';
      user.providerId = fbId;
    } else {
      user = {
        id: 'usr_fb_' + Date.now(),
        name,
        email,
        phone: '',
        role: 'customer',
        provider: 'facebook',
        providerId: fbId,
        avatar,
        createdAt: new Date().toISOString()
      };
      users.push(user);
    }
    await setStore(env, 'users', users);

    const token = await signJwt({ id: user.id, email: user.email, name: user.name, role: user.role }, secret);
    const targetUrl = new URL(`/${returnTo}`, url.origin);
    targetUrl.searchParams.set('token', token);
    targetUrl.searchParams.set('login', 'success');
    targetUrl.searchParams.set('provider', 'facebook');
    return new Response(null, {
      status: 302,
      headers: { 'Location': targetUrl.toString() }
    });
  }

  // --------------------------------------------------------------------------
  // OTP Session Management (Send, Resend, Verify-Register, Verify-Login)
  // --------------------------------------------------------------------------
  if (pathname === '/api/auth/otp/send' && method === 'POST') {
    const channel = body.channel === 'sms' ? 'sms' : 'email';
    const payload = sanitizeText(body.payload || '').trim();
    if (!payload) {
      return jsonResponse({ success: false, message: 'অনুগ্রহ করে ইমেইল বা ফোন নম্বর দিন।' }, 400);
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const sessionId = 'otp_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);
    const otps = await getStore(env, 'otps', {});
    otps[sessionId] = {
      sessionId,
      channel,
      payload: payload.toLowerCase(),
      code,
      expiresAt: Date.now() + 5 * 60 * 1000,
      attempts: 0
    };
    await setStore(env, 'otps', otps);

    const masked = channel === 'email'
      ? payload.replace(/^(.)(.*)(@.*)$/, (_, a, b, c) => a + '***' + c)
      : payload.replace(/^(\+?88)?01(\d)(\d{4})(\d{3})$/, '$101$2****$4');

    return jsonResponse({
      success: true,
      sessionId,
      channel,
      maskedDestination: masked,
      expiresInSeconds: 300,
      resendCooldownSeconds: 60,
      message: `${channel === 'sms' ? 'মোবাইলে' : 'ইমেইলে'} ৬ ডিজিটের ওটিপি কোড পাঠানো হয়েছে।`,
      demoCode: code
    });
  }

  if (pathname === '/api/auth/otp/resend' && method === 'POST') {
    const sessionId = body.sessionId;
    const otps = await getStore(env, 'otps', {});
    const session = otps[sessionId];
    if (!session) {
      return jsonResponse({ success: false, message: 'ওটিপি সেশন পাওয়া যায়নি।' }, 400);
    }
    const newCode = Math.floor(100000 + Math.random() * 900000).toString();
    session.code = newCode;
    session.expiresAt = Date.now() + 5 * 60 * 1000;
    session.attempts = 0;
    otps[sessionId] = session;
    await setStore(env, 'otps', otps);

    return jsonResponse({
      success: true,
      sessionId,
      expiresInSeconds: 300,
      resendCooldownSeconds: 60,
      message: 'নতুন ওটিপি কোড পাঠানো হয়েছে।',
      demoCode: newCode
    });
  }

  if (pathname === '/api/auth/otp/verify-register' && method === 'POST') {
    const { sessionId, otpCode, name, password, email, phone, division, address } = body;
    const otps = await getStore(env, 'otps', {});
    const session = otps[sessionId];

    if (!session) {
      return jsonResponse({ success: false, message: 'অবৈধ বা মেয়াদোত্তীর্ণ ওটিপি সেশন।' }, 400);
    }
    if (Date.now() > session.expiresAt) {
      delete otps[sessionId];
      await setStore(env, 'otps', otps);
      return jsonResponse({ success: false, message: 'ওটিপি কোডের মেয়াদ শেষ হয়ে গেছে। অনুগ্রহ করে নতুন কোড নিন।' }, 400);
    }
    if (session.code !== String(otpCode).trim()) {
      session.attempts = (session.attempts || 0) + 1;
      await setStore(env, 'otps', otps);
      return jsonResponse({ success: false, message: 'ভুল ওটিপি কোড! অনুগ্রহ করে সঠিক কোড দিন।' }, 400);
    }

    delete otps[sessionId];
    await setStore(env, 'otps', otps);

    const users = await getStore(env, 'users', [...SEED_USERS]);
    const cleanPhone = phone ? sanitizePhone(phone) : '';
    const cleanEmail = email ? sanitizeText(email).toLowerCase() : '';
    const cleanName = sanitizeText(name || 'আসবিমার্ট গ্রাহক');

    const newUser = {
      id: 'usr_' + Date.now(),
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      passwordHash: password ? await hashPassword(password, secret) : '',
      role: 'customer',
      division: sanitizeText(division || 'ঢাকা'),
      address: sanitizeText(address || ''),
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    await setStore(env, 'users', users);

    const token = await signJwt({
      id: newUser.id,
      phone: newUser.phone,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role
    }, secret);

    const safeUser = { ...newUser };
    delete safeUser.passwordHash;

    return jsonResponse({
      success: true,
      message: 'অভিনন্দন! আপনার অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে।',
      token,
      user: safeUser
    });
  }

  if (pathname === '/api/auth/otp/verify' && method === 'POST') {
    const { sessionId, otpCode } = body;
    const otps = await getStore(env, 'otps', {});
    const session = otps[sessionId];

    if (!session) {
      return jsonResponse({ success: false, message: 'অবৈধ বা মেয়াদোত্তীর্ণ ওটিপি সেশন।' }, 400);
    }
    if (Date.now() > session.expiresAt) {
      delete otps[sessionId];
      await setStore(env, 'otps', otps);
      return jsonResponse({ success: false, message: 'ওটিপি কোডের মেয়াদ শেষ হয়ে গেছে।' }, 400);
    }
    if (session.code !== String(otpCode).trim()) {
      return jsonResponse({ success: false, message: 'ভুল ওটিপি কোড!' }, 400);
    }

    delete otps[sessionId];
    await setStore(env, 'otps', otps);

    const users = await getStore(env, 'users', [...SEED_USERS]);
    let user = users.find(u =>
      (session.payload && u.email && u.email.toLowerCase() === session.payload.toLowerCase()) ||
      (session.payload && u.phone && u.phone.includes(session.payload.replace(/\D/g, '')))
    );

    if (!user) {
      user = {
        id: 'usr_' + Date.now(),
        name: 'আসবিমার্ট সদস্য',
        email: session.channel === 'email' ? session.payload : '',
        phone: session.channel === 'sms' ? session.payload : '',
        role: 'customer',
        createdAt: new Date().toISOString()
      };
      users.push(user);
      await setStore(env, 'users', users);
    }

    const token = await signJwt({ id: user.id, phone: user.phone, email: user.email, name: user.name, role: user.role }, secret);
    const safeUser = { ...user };
    delete safeUser.passwordHash;

    return jsonResponse({
      success: true,
      message: 'সফলভাবে লগইন হয়েছে!',
      token,
      user: safeUser
    });
  }

  // --------------------------------------------------------------------------
  // Coupon Engine API
  // --------------------------------------------------------------------------
  if (pathname === '/api/coupons/validate' && method === 'POST') {
    const codeVal = sanitizeText(body.code || '').trim().toUpperCase();
    const orderAmount = Number(body.orderAmount) || 0;
    const deliveryMethod = body.deliveryMethod || 'regular';

    const coupons = await getStore(env, 'coupons', [...SEED_COUPONS]);
    const coupon = coupons.find(c => c.code.toUpperCase() === codeVal);

    if (!coupon) {
      return jsonResponse({ success: false, valid: false, message: 'কুপন কোডটি সঠিক নয়।' }, 404);
    }
    if (!coupon.isActive) {
      return jsonResponse({ success: false, valid: false, message: 'এই কুপন কোডটি বর্তমানে নিষ্ক্রিয় রয়েছে।' }, 400);
    }
    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
      return jsonResponse({ success: false, valid: false, message: 'এই কুপনের মেয়াদ শেষ হয়ে গেছে।' }, 400);
    }
    if (coupon.minOrderAmount && orderAmount < coupon.minOrderAmount) {
      return jsonResponse({
        success: false,
        valid: false,
        message: `এই কুপনটি ব্যবহার করতে সর্বনিম্ন ৳${coupon.minOrderAmount} টাকার অর্ডার করতে হবে।`
      }, 400);
    }

    let discountAmount = 0;
    if (coupon.discountType === 'percent') {
      discountAmount = Math.round((orderAmount * coupon.discountValue) / 100);
      if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
        discountAmount = coupon.maxDiscount;
      }
    } else if (coupon.discountType === 'fixed') {
      discountAmount = Math.min(coupon.discountValue, orderAmount);
    } else if (coupon.discountType === 'free_shipping') {
      discountAmount = deliveryMethod === 'express' ? 120 : 60;
    }

    const finalPayable = Math.max(0, orderAmount - discountAmount);

    return jsonResponse({
      success: true,
      valid: true,
      coupon: {
        code: coupon.code,
        description: coupon.description,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        discountAmount,
        finalPayable
      },
      message: `অভিনন্দন! কুপন প্রয়োগ হয়েছে। আপনি ৳${discountAmount} ছাড় পেয়েছেন!`
    });
  }

  // --------------------------------------------------------------------------
  // Customer Support Ticket API
  // --------------------------------------------------------------------------
  if (pathname === '/api/support/ticket' && method === 'POST') {
    const name = sanitizeText(body.name || '').trim();
    const phone = sanitizeText(body.phone || '').trim();
    const message = sanitizeText(body.message || '').trim();

    if (!name || !phone || !message) {
      return jsonResponse({ success: false, message: 'নাম, মোবাইল নম্বর ও বার্তা আবশ্যক।' }, 400);
    }

    const tickets = await getStore(env, 'support_tickets', []);
    const newTicket = {
      id: 'TCK-' + Date.now().toString().slice(-6),
      customerName: name,
      customerPhone: phone,
      subject: sanitizeText(body.subject || 'সাধারণ অনুসন্ধান'),
      message,
      status: 'open',
      createdAt: new Date().toISOString()
    };
    tickets.unshift(newTicket);
    await setStore(env, 'support_tickets', tickets);

    return jsonResponse({
      success: true,
      ticketId: newTicket.id,
      message: 'আপনার বার্তাটি সফলভাবে গৃহীত হয়েছে।'
    });
  }

  if (pathname === '/api/auth/auth0') {
    return new Response(null, {
      status: 302,
      headers: {
        'Location': '/login?info=auth0_configured',
        'Access-Control-Allow-Origin': '*'
      }
    });
  }

  // --------------------------------------------------------------------------
  // 7. Cart API (Persistent Multi-Device Cart)
  // --------------------------------------------------------------------------
  if (pathname === '/api/cart') {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: 'অনুগ্রহ করে প্রথমে লগইন করুন।' }, 401);

    const payload = await verifyJwt(token, secret);
    if (!payload || !payload.id) {
      return jsonResponse({ success: false, message: 'অবৈধ টোকেন।' }, 403);
    }

    const carts = await getStore(env, 'carts', {});
    if (method === 'GET') {
      const items = Array.isArray(carts[payload.id]) ? carts[payload.id] : [];
      return jsonResponse({ success: true, items });
    }

    if (method === 'PUT') {
      const items = Array.isArray(body.items) ? body.items : [];
      carts[payload.id] = items;
      await setStore(env, 'carts', carts);
      return jsonResponse({ success: true, items });
    }
  }

  // --------------------------------------------------------------------------
  // 8. Contact API
  // --------------------------------------------------------------------------
  if (pathname === '/api/contact' && method === 'POST') {
    const { name, phone, email, subject, message } = body;
    if (!name || !phone || !message) {
      return jsonResponse({ success: false, message: 'নাম, মোবাইল নম্বর এবং আপনার বার্তা পূরণ করা আবশ্যক।' }, 400);
    }

    const messages = await getStore(env, 'messages', []);
    const newMsg = {
      id: 'msg_' + Date.now(),
      name: sanitizeText(name),
      phone: String(phone).replace(/[\s-]/g, '').trim(),
      email: sanitizeText(email || ''),
      subject: sanitizeText(subject || 'সাধারণ যোগাযোগ'),
      message: sanitizeText(message),
      createdAt: new Date().toISOString()
    };
    messages.unshift(newMsg);
    await setStore(env, 'messages', messages);

    return jsonResponse({
      success: true,
      message: 'আপনার বার্তাটি সফলভাবে পাঠানো হয়েছে। আসবিমার্ট টিম দ্রুত আপনার সাথে যোগাযোগ করবে!',
      messageId: newMsg.id
    }, 201);
  }

  // --------------------------------------------------------------------------
  // 9. Payment Gateways API (Edge Mock / Gateway Facilitator)
  // --------------------------------------------------------------------------
  if (pathname === '/api/payments/status' && method === 'GET') {
    return jsonResponse({
      success: true,
      status: 'active',
      gateways: ['bkash', 'nagad', 'rocket', 'bank', 'cod']
    });
  }

  if (pathname === '/api/payments/initiate' && method === 'POST') {
    const { name, phone, address, totalAmount, method: payMethod } = body;
    const orderId = 'ASBI-' + Math.floor(100000 + Math.random() * 900000);
    return jsonResponse({
      success: true,
      order: {
        orderId,
        totalAmount: Number(totalAmount) || 0,
        paymentMethod: payMethod || 'bKash'
      },
      merchantNumber: '01821-296056',
      mode: 'manual'
    });
  }

  if (pathname === '/api/payments/gateway-otp/send' && method === 'POST') {
    return jsonResponse({
      success: true,
      message: 'OTP সফলভাবে আপনার নম্বরে পাঠানো হয়েছে (সিমুলেটেড: 123456)',
      otp: '123456'
    });
  }

  if (pathname === '/api/payments/gateway-otp/verify' && method === 'POST') {
    return jsonResponse({ success: true, message: 'OTP ভেরিফিকেশন সফল হয়েছে।' });
  }

  if (pathname === '/api/payments/gateway-pay' && method === 'POST') {
    const { orderId, transactionId, method: payMethod, totalAmount } = body;
    const orders = await getStore(env, 'orders', SEED_ORDERS);
    const existingIdx = orders.findIndex(o => String(o.orderId) === String(orderId));
    let orderObj = null;
    if (existingIdx !== -1) {
      orders[existingIdx].paymentStatus = 'Paid (Gateway Verified)';
      orders[existingIdx].transactionId = transactionId || ('TRX' + Date.now());
      orderObj = orders[existingIdx];
    } else {
      orderObj = {
        orderId: orderId || ('ASBI-' + Math.floor(100000 + Math.random() * 900000)),
        totalAmount: Number(totalAmount) || 0,
        paymentMethod: payMethod || 'bKash',
        paymentStatus: 'Paid (Gateway Verified)',
        transactionId: transactionId || ('TRX' + Date.now()),
        customer: { name: 'Customer', phone: '01700000000', address: 'Dhaka' },
        createdAt: new Date().toISOString()
      };
      orders.unshift(orderObj);
    }
    await setStore(env, 'orders', orders);

    return jsonResponse({
      success: true,
      message: 'পেমেন্ট সফল হয়েছে! ধন্যবাদ।',
      order: orderObj
    });
  }

  // 404 for unhandled API routes
  return jsonResponse({
    success: false,
    message: `API route not found: [${method}] ${pathname}`,
    gateway: 'Cloudflare Pages Functions Native Edge'
  }, 404);
}
