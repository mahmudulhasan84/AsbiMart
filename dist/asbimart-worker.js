// functions/api/edge-api.js
var EDGE_SEED_PRODUCTS = [
  {
    "id": "honey-sundarban-01",
    "name": "Sundarbans Raw Wild Honey",
    "banglaName": "\u09B8\u09C1\u09A8\u09CD\u09A6\u09B0\u09AC\u09A8\u09C7\u09B0 \u0995\u09BE\u0981\u099A\u09BE \u09AE\u09A7\u09C1",
    "category": "honey",
    "categoryBangla": "\u09AE\u09A7\u09C1 \u0993 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF",
    "isBestSeller": true,
    "rating": 5,
    "reviewsCount": 142,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B8\u09C1\u09A8\u09CD\u09A6\u09B0\u09AC\u09A8\u09C7\u09B0 \u0997\u09AD\u09C0\u09B0 \u0985\u09B0\u09A3\u09CD\u09AF \u09A5\u09C7\u0995\u09C7 \u09AE\u09CC\u09AF\u09BC\u09BE\u09B2\u09A6\u09C7\u09B0 \u09AE\u09BE\u09A7\u09CD\u09AF\u09AE\u09C7 \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u099A\u09BE\u0995 \u09AD\u09C7\u0999\u09C7 \u09B8\u0982\u0997\u09CD\u09B0\u09B9\u0995\u09C3\u09A4 \u09B6\u09A4\u09AD\u09BE\u0997 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0993 \u0996\u09BE\u0981\u099F\u09BF \u0985\u09AA\u09B0\u09BF\u09B6\u09CB\u09A7\u09BF\u09A4 \u0995\u09BE\u0981\u099A\u09BE \u09AE\u09A7\u09C1\u0964 \u098F\u09A4\u09C7 \u0995\u09CB\u09A8\u09CB \u09AA\u09CD\u09B0\u0995\u09BE\u09B0 \u09AA\u09CD\u09B0\u09B8\u09C7\u09B8\u09BF\u0982, \u09B9\u09BF\u099F\u09BF\u0982 \u0995\u09BF\u0982\u09AC\u09BE \u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u09B8\u09C1\u0997\u09BE\u09B0 \u09AE\u09C7\u09B6\u09BE\u09A8\u09CB \u09B9\u09DF \u09A8\u09BE\u0964 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995\u09AD\u09BE\u09AC\u09C7 \u098F\u09A8\u099C\u09BE\u0987\u09AE, \u09AA\u09CB\u09B2\u09C7\u09A8 \u0993 \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF\u0985\u0995\u09CD\u09B8\u09BF\u09A1\u09C7\u09A8\u09CD\u099F\u09C7 \u09AD\u09B0\u09AA\u09C1\u09B0 \u098F\u0987 \u09AE\u09A7\u09C1 \u09B0\u09CB\u0997 \u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7 \u0995\u09CD\u09B7\u09AE\u09A4\u09BE \u09AC\u09C3\u09A6\u09CD\u09A7\u09BF\u09A4\u09C7 \u0985\u09A4\u09C1\u09B2\u09A8\u09C0\u09DF\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0\u09AC\u09A8\u09C7\u09B0 \u099A\u09BE\u0995\u09AD\u09BE\u0999\u09BE \u0985\u09AA\u09B0\u09BF\u09B6\u09CB\u09A7\u09BF\u09A4 \u0995\u09BE\u0981\u099A\u09BE \u09AE\u09A7\u09C1",
      "\u09B0\u09CB\u0997 \u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7 \u0995\u09CD\u09B7\u09AE\u09A4\u09BE \u0993 \u09B6\u09BE\u09B0\u09C0\u09B0\u09BF\u0995 \u098F\u09A8\u09BE\u09B0\u09CD\u099C\u09BF \u09AC\u09BE\u09DC\u09BE\u09DF",
      "\u0995\u09BE\u09B6\u09BF \u0993 \u09A0\u09BE\u09A8\u09CD\u09A1\u09BE \u09A8\u09BF\u09B0\u09BE\u09AE\u09DF\u09C7 \u0995\u09BE\u09B0\u09CD\u09AF\u0995\u09B0\u09C0",
      "\u09B2\u09CD\u09AF\u09BE\u09AC \u099F\u09C7\u09B8\u09CD\u099F\u09C7 \u0989\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0993 \u099A\u09BF\u09A8\u09BF\u09AE\u09C1\u0995\u09CD\u09A4"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 650,
        "originalPrice": 765,
        "stock": 0
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1250,
        "originalPrice": 1470,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AE\u09A7\u09C1\u09B0 \u0998\u09CD\u09B0\u09BE\u09A3 \u098F\u09AC\u0982 \u09B8\u09CD\u09AC\u09BE\u09A6 \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3! \u0996\u09BE\u0981\u099F\u09BF \u0995\u09BE\u0981\u099A\u09BE \u09AE\u09A7\u09C1\u0964"
      },
      {
        "name": "\u0986\u09B0\u09BF\u09AB\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "date": "\u09E7 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
        "comment": "\u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C\u09BF\u0982 \u0996\u09C1\u09AC\u0987 \u099A\u09AE\u09CE\u0995\u09BE\u09B0 \u099B\u09BF\u09B2\u0964 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u0985\u0995\u09CD\u09B7\u09A4 \u09AA\u09C7\u09DF\u09C7\u099B\u09BF\u0964"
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
    "banglaName": "\u0995\u09BE\u09B2\u09CB\u099C\u09BF\u09B0\u09BE \u09AB\u09C1\u09B2\u09C7\u09B0 \u09AE\u09A7\u09C1",
    "category": "honey",
    "categoryBangla": "\u09AE\u09A7\u09C1 \u0993 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 96,
    "discountPercent": 12,
    "image": "../assets/products/honey-kalojira-02.jpg",
    "gallery": [
      "../assets/products/honey-kalojira-02.jpg"
    ],
    "description": "\u0995\u09BE\u09B2\u09CB\u099C\u09BF\u09B0\u09BE \u09AB\u09C1\u09B2\u09C7\u09B0 \u09AE\u09BE\u09A0 \u09A5\u09C7\u0995\u09C7 \u09B8\u0982\u0997\u09C3\u09B9\u09C0\u09A4 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u0995\u09B0 \u0993 \u09B8\u09C1\u09B8\u09CD\u09AC\u09BE\u09A6\u09C1 \u09AC\u09BF\u09B6\u09C7\u09B7 \u09AA\u09CD\u09B0\u099C\u09BE\u09A4\u09BF\u09B0 \u09AE\u09A7\u09C1\u0964 \u098F\u09B0 \u0997\u09BE\u09DD \u09B2\u09BE\u09B2\u099A\u09C7 \u0986\u09AD\u09BE \u0993 \u0985\u09A8\u09A8\u09CD\u09AF \u09B8\u09CD\u09AC\u09BE\u09A6 \u09B0\u09DF\u09C7\u099B\u09C7\u0964 \u0995\u09BE\u09B2\u09CB\u099C\u09BF\u09B0\u09BE\u09B0 \u0994\u09B7\u09A7\u09BF \u0997\u09C1\u09A3\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u0996\u09BE\u0981\u099F\u09BF \u09AE\u09A7\u09C1\u09B0 \u09B8\u0982\u09AE\u09BF\u09B6\u09CD\u09B0\u09A3 \u098F\u099F\u09BF \u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AE\u09B9\u09CC\u09B7\u09A7\u0964",
    "benefits": [
      "\u0995\u09BE\u09B2\u09CB\u099C\u09BF\u09B0\u09BE \u09AB\u09C1\u09B2\u09C7\u09B0 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09A8\u09BF\u09B0\u09CD\u09AF\u09BE\u09B8 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u0997\u09CD\u09AF\u09BE\u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0995 \u0993 \u09B9\u099C\u09AE\u09C7\u09B0 \u09B8\u09AE\u09B8\u09CD\u09AF\u09BE \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7",
      "\u09A6\u09C0\u09B0\u09CD\u0998\u09B8\u09CD\u09A5\u09BE\u09AF\u09BC\u09C0 \u098F\u09A8\u09BE\u09B0\u09CD\u099C\u09BF \u09AF\u09CB\u0997\u09BE\u09DF"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 720,
        "originalPrice": 820,
        "stock": 30
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1380,
        "originalPrice": 1570,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "\u09A4\u09BE\u09B9\u09B8\u09BF\u09A8 \u0989\u09B2\u09CD\u09B2\u09BE\u09B9",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0997\u09BE\u09DD \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AE\u09A7\u09C1, \u0985\u09A8\u09C7\u0995 \u09AD\u09BE\u09B2\u09CB \u09B2\u09C7\u0997\u09C7\u099B\u09C7\u0964"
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
    "banglaName": "\u09B2\u09BF\u099A\u09C1 \u09AB\u09C1\u09B2\u09C7\u09B0 \u09AE\u09A7\u09C1",
    "category": "honey",
    "categoryBangla": "\u09AE\u09A7\u09C1 \u0993 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 68,
    "discountPercent": 10,
    "image": "../assets/products/honey-litchi-03.jpg",
    "gallery": [
      "../assets/products/honey-litchi-03.jpg"
    ],
    "description": "\u09A6\u09BF\u09A8\u09BE\u099C\u09AA\u09C1\u09B0\u09C7\u09B0 \u09AC\u09BF\u0996\u09CD\u09AF\u09BE\u09A4 \u09B2\u09BF\u099A\u09C1 \u09AC\u09BE\u0997\u09BE\u09A8 \u09A5\u09C7\u0995\u09C7 \u09AE\u09CC\u09AE\u09BE\u099B\u09BF\u09B0 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AA\u09B0\u09BE\u0997\u09BE\u09AF\u09BC\u09A8\u09C7\u09B0 \u09AE\u09BE\u09A7\u09CD\u09AF\u09AE\u09C7 \u09B8\u0982\u0997\u09C3\u09B9\u09C0\u09A4 \u09B9\u09BE\u09B2\u0995\u09BE \u09B8\u09CB\u09A8\u09BE\u09B2\u09C0 \u09B0\u0999\u09C7\u09B0 \u09B8\u09C1\u09AE\u09BF\u09B7\u09CD\u099F \u0995\u09BE\u0981\u099A\u09BE \u09AE\u09A7\u09C1\u0964 \u09AC\u09BE\u099A\u09CD\u099A\u09BE\u09A6\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u09AC\u0982 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u09B6\u09B0\u09AC\u09A4\u09C7 \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u09B2\u09CB\u09AD\u09A8\u09C0\u09DF\u0964",
    "benefits": [
      "\u09B2\u09BF\u099A\u09C1 \u09AB\u09C1\u09B2\u09C7\u09B0 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u09B8\u09C1\u09AC\u09BE\u09B8 \u0993 \u09B9\u09BE\u09B2\u0995\u09BE \u099F\u09C7\u0995\u09CD\u09B8\u099A\u09BE\u09B0",
      "\u09AC\u09BE\u099A\u09CD\u099A\u09BE\u09A6\u09C7\u09B0 \u0995\u09CD\u09B7\u09C1\u09A7\u09BE \u0993 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF \u09AC\u09BE\u09DC\u09BE\u09A4\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995",
      "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8 \u0993 \u0997\u09CD\u09B2\u09C1\u0995\u09CB\u099C \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 580,
        "originalPrice": 650,
        "stock": 35
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1100,
        "originalPrice": 1250,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "\u09B8\u09BE\u0987\u09AB\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09BE\u099A\u09CD\u099A\u09BE\u09B0\u09BE \u0996\u09C1\u09AC \u09AA\u099B\u09A8\u09CD\u09A6 \u0995\u09B0\u09C7\u099B\u09C7\u0964 \u09A6\u09BE\u09B0\u09C1\u09A3 \u09B8\u09CD\u09AC\u09BE\u09A6\u0964"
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
    "banglaName": "\u09B8\u09B0\u09BF\u09B7\u09BE \u09AB\u09C1\u09B2\u09C7\u09B0 \u09AE\u09A7\u09C1",
    "category": "honey",
    "categoryBangla": "\u09AE\u09A7\u09C1 \u0993 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 54,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1471943311424-646960669fbc?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1471943311424-646960669fbc?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B6\u09C0\u09A4\u0995\u09BE\u09B2\u09C7 \u09B8\u09B0\u09BF\u09B7\u09BE \u0995\u09CD\u09B7\u09C7\u09A4 \u09A5\u09C7\u0995\u09C7 \u09B8\u0982\u0997\u09C3\u09B9\u09C0\u09A4 \u09B9\u09BE\u09B2\u0995\u09BE \u09B8\u09CB\u09A8\u09BE\u09B2\u09C0 \u0995\u09CD\u09B0\u09BF\u09AE\u09BF \u09AE\u09A7\u09C1\u0964 \u09A0\u09BE\u09A8\u09CD\u09A1\u09BE \u0986\u09AC\u09B9\u09BE\u0993\u09DF\u09BE\u09DF \u098F\u099F\u09BF \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995\u09AD\u09BE\u09AC\u09C7 \u0995\u09CD\u09B0\u09BF\u09AE\u09BF \u099C\u09AE\u09C7 \u09AF\u09BE\u09DF, \u09AF\u09BE \u0996\u09BE\u0981\u099F\u09BF \u09B8\u09B0\u09BF\u09B7\u09BE \u09AE\u09A7\u09C1\u09B0 \u09AA\u09CD\u09B0\u09A7\u09BE\u09A8 \u09AC\u09C8\u09B6\u09BF\u09B7\u09CD\u099F\u09CD\u09AF\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0997\u09CD\u09B2\u09C1\u0995\u09CB\u099C\u09C7 \u09AD\u09B0\u09AA\u09C1\u09B0 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u0995\u09B0 \u09AE\u09A7\u09C1",
      "\u09B6\u09C0\u09A4\u09C7\u09B0 \u09B8\u0995\u09BE\u09B2\u09C7 \u09A6\u09C1\u09A7 \u09AC\u09BE \u09B0\u09C1\u099F\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u099A\u09AE\u09CE\u0995\u09BE\u09B0",
      "\u09E7\u09E6\u09E6% \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0995\u09CB\u09A8\u09CB \u09AA\u09CD\u09B0\u0995\u09CD\u09B0\u09BF\u09DF\u09BE\u099C\u09BE\u09A4 \u099B\u09BE\u09DC\u09BE"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 480,
        "originalPrice": 540,
        "stock": 40
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 920,
        "originalPrice": 1030,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "\u099C\u09B8\u09BF\u09AE \u0989\u09A6\u09CD\u09A6\u09BF\u09A8",
        "rating": 5,
        "date": "\u09E7 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
        "comment": "\u098F\u0995\u09A6\u09AE \u0995\u09CD\u09B0\u09BF\u09AE\u09BF \u0986\u09B8\u09B2 \u09B8\u09B0\u09BF\u09B7\u09BE \u09AB\u09C1\u09B2\u09C7\u09B0 \u09AE\u09A7\u09C1\u0964"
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
    "banglaName": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09B9\u09BE\u09A8\u09BF \u09A8\u09BE\u099F \u099C\u09BE\u09B0",
    "category": "honey",
    "categoryBangla": "\u09AE\u09A7\u09C1 \u0993 \u09AC\u09BE\u09A6\u09BE\u09AE \u0995\u09AE\u09CD\u09AC\u09CB",
    "isBestSeller": true,
    "rating": 5,
    "reviewsCount": 185,
    "discountPercent": 16,
    "image": "../assets/products/honey-nut-premium-05.jpg",
    "gallery": [
      "../assets/products/honey-nut-premium-05.jpg"
    ],
    "description": "\u0996\u09BE\u0981\u099F\u09BF \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0\u09AC\u09A8\u09C7\u09B0 \u0995\u09BE\u0981\u099A\u09BE \u09AE\u09A7\u09C1\u09A4\u09C7 \u09A1\u09C1\u09AC\u09BE\u09A8\u09CB \u0995\u09BE\u09A0\u09AC\u09BE\u09A6\u09BE\u09AE, \u0995\u09BE\u099C\u09C1\u09AC\u09BE\u09A6\u09BE\u09AE, \u0986\u0996\u09B0\u09CB\u099F, \u09AA\u09C7\u09B8\u09CD\u09A4\u09BE, \u0995\u09BF\u09B8\u09AE\u09BF\u09B8, \u0986\u09A8\u099C\u09BF\u09B0 \u0993 \u0995\u09C1\u09AE\u09DC\u09BE\u09B0 \u09AC\u09C0\u099C\u09C7\u09B0 \u09B8\u09CD\u09AC\u09B0\u09CD\u0997\u09C0\u09DF \u09AE\u09BF\u09B6\u09CD\u09B0\u09A3\u0964 \u0995\u09CD\u09B2\u09BE\u09A8\u09CD\u09A4\u09BF \u09A6\u09C2\u09B0 \u0995\u09B0\u09A4\u09C7 \u098F\u09AC\u0982 \u09B6\u09B0\u09C0\u09B0 \u0993 \u09AE\u09A8\u09C7\u09B0 \u09A4\u09BE\u09CE\u0995\u09CD\u09B7\u09A3\u09BF\u0995 \u09B6\u0995\u09CD\u09A4\u09BF\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A8\u09CD\u09AF\u09A4\u09AE \u09B8\u09C7\u09B0\u09BE \u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u09B9\u09C7\u09B2\u09A5 \u09AB\u09C1\u09A1\u0964",
    "benefits": [
      "\u09EE\u099F\u09BF \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09A1\u09CD\u09B0\u09BE\u0987 \u09AB\u09CD\u09B0\u09C1\u099F\u09B8 \u0993 \u0996\u09BE\u0981\u099F\u09BF \u0995\u09BE\u0981\u099A\u09BE \u09AE\u09A7\u09C1\u09B0 \u09AE\u09BF\u09B6\u09CD\u09B0\u09A3",
      "\u09B8\u0995\u09BE\u09B2\u09C7 \u098F\u0995 \u099A\u09BE\u09AE\u099A\u09C7\u0987 \u09B8\u09BE\u09B0\u09BE\u09A6\u09BF\u09A8\u09C7\u09B0 \u09AA\u09B0\u09BF\u09AA\u09C2\u09B0\u09CD\u09A3 \u09B6\u0995\u09CD\u09A4\u09BF",
      "\u09B6\u09BF\u09B6\u09C1 \u0993 \u09AC\u09DC\u09A6\u09C7\u09B0 \u09B8\u09CD\u09AE\u09C3\u09A4\u09BF\u09B6\u0995\u09CD\u09A4\u09BF \u0993 \u09B9\u09BE\u09DC\u09C7\u09B0 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF \u099C\u09CB\u0997\u09BE\u09DF"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 790,
        "originalPrice": 940,
        "stock": 40
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1500,
        "originalPrice": 1780,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "\u09B6\u09BE\u0995\u09BF\u09B2 \u0986\u09B9\u09AE\u09C7\u09A6",
        "rating": 5,
        "date": "\u09E7 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0985\u09AC\u09BF\u09B6\u09CD\u09AC\u09BE\u09B8\u09CD\u09AF \u09B0\u0995\u09AE\u09C7\u09B0 \u09B8\u09C1\u09B8\u09CD\u09AC\u09BE\u09A6\u09C1! \u098F\u0995 \u099A\u09BE\u09AE\u099A \u0996\u09C7\u09B2\u09C7\u0987 \u09AE\u09A8 \u09AD\u09B0\u09C7 \u09AF\u09BE\u09DF\u0964"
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
    "banglaName": "\u0996\u09BE\u0981\u099F\u09BF \u0997\u09BE\u0993\u09DF\u09BE \u0998\u09BF",
    "category": "ghee",
    "categoryBangla": "\u0990\u09A4\u09BF\u09B9\u09CD\u09AF\u09AC\u09BE\u09B9\u09C0 \u0997\u09BE\u0993\u09DF\u09BE \u0998\u09BF",
    "isBestSeller": true,
    "rating": 5,
    "reviewsCount": 198,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AA\u09BE\u09AC\u09A8\u09BE \u0993 \u09B8\u09BF\u09B0\u09BE\u099C\u0997\u099E\u09CD\u099C\u09C7\u09B0 \u09A6\u09C7\u09B6\u09BF \u0997\u09B0\u09C1\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u09A6\u09C1\u09A7\u09C7\u09B0 \u09AE\u09BE\u0996\u09A8 \u09A5\u09C7\u0995\u09C7 \u0990\u09A4\u09BF\u09B9\u09CD\u09AF\u09AC\u09BE\u09B9\u09C0 \u09B8\u09A8\u09BE\u09A4\u09A8 \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF\u09A4\u09C7 \u099C\u09CD\u09AC\u09BE\u09B2 \u09A6\u09C7\u0993\u09DF\u09BE \u09B8\u09C1\u09B8\u09CD\u09AC\u09BE\u09A6\u09C1 \u09A6\u09BE\u09A8\u09BE\u09A6\u09BE\u09B0 \u0997\u09BE\u0993\u09DF\u09BE \u0998\u09BF\u0964 \u098F\u09B0 \u09AE\u09CB\u09B9\u09A8\u09C0\u09DF \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09B8\u09C1\u09AC\u09BE\u09B8 \u0996\u09BE\u09AC\u09BE\u09B0\u09C7 \u098F\u09A8\u09C7 \u09A6\u09C7\u09DF \u09B0\u09BE\u099C\u0995\u09C0\u09AF\u09BC \u09A4\u09C3\u09AA\u09CD\u09A4\u09BF\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0996\u09BE\u0981\u099F\u09BF \u09A6\u09C7\u09B6\u09BF \u0997\u09B0\u09C1\u09B0 \u09A6\u09C1\u09A7\u09C7\u09B0 \u09A8\u09A8\u09C0 \u09A5\u09C7\u0995\u09C7 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A4\u09C1\u09A4",
      "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09A6\u09BE\u09A8\u09BE\u09A6\u09BE\u09B0 \u099F\u09C7\u0995\u09CD\u09B8\u099A\u09BE\u09B0 \u0993 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u09B8\u09C1\u09AC\u09BE\u09B8",
      "\u09B9\u099C\u09AE\u09B6\u0995\u09CD\u09A4\u09BF \u09AC\u09BE\u09DC\u09BE\u09DF \u0993 \u09B9\u09BE\u09DC \u09AE\u099C\u09AC\u09C1\u09A4 \u09B0\u09BE\u0996\u09C7"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 950,
        "originalPrice": 1080,
        "stock": 45
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1850,
        "originalPrice": 2100,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "\u09A4\u09BE\u09B9\u09AE\u09BF\u09A8\u09BE \u09AC\u09C7\u0997\u09AE",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0998\u09BF\u09B0 \u0998\u09CD\u09B0\u09BE\u09A3\u09C7 \u09AA\u09C1\u09B0\u09CB \u09AC\u09BE\u09DC\u09BF \u09AE \u09AE \u0995\u09B0\u099B\u09C7\u0964 \u09A6\u09BE\u09A8\u09BE\u09A6\u09BE\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u0998\u09BF!"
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
    "banglaName": "\u09AE\u09B9\u09BF\u09B7\u09C7\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u0998\u09BF",
    "category": "ghee",
    "categoryBangla": "\u0990\u09A4\u09BF\u09B9\u09CD\u09AF\u09AC\u09BE\u09B9\u09C0 \u0998\u09BF",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 76,
    "discountPercent": 10,
    "image": "../assets/products/ghee-buffalo-07.jpg",
    "gallery": [
      "../assets/products/ghee-buffalo-07.jpg"
    ],
    "description": "\u09AD\u09CB\u09B2\u09BE\u09B0 \u099A\u09B0\u09BE\u099E\u09CD\u099A\u09B2\u09C7\u09B0 \u0998\u09BE\u09B8 \u0996\u09BE\u0993\u09DF\u09BE \u09A6\u09C7\u09B6\u09BF \u09AE\u09B9\u09BF\u09B7\u09C7\u09B0 \u09A6\u09C1\u09A7\u09C7\u09B0 \u09A8\u09A8\u09C0 \u09A5\u09C7\u0995\u09C7 \u09A4\u09C8\u09B0\u09BF \u0997\u09BE\u09DD \u09A6\u09BE\u09A8\u09BE\u09A6\u09BE\u09B0 \u09AE\u09B9\u09BF\u09B7\u09C7\u09B0 \u0998\u09BF\u0964 \u098F\u09A4\u09C7 \u09B0\u09DF\u09C7\u099B\u09C7 \u0989\u099A\u09CD\u099A\u09AE\u09BE\u09A4\u09CD\u09B0\u09BE\u09B0 \u0995\u09CD\u09AF\u09BE\u09B2\u09B8\u09BF\u09DF\u09BE\u09AE \u0993 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09B8\u09C1\u09AC\u09BE\u09B8\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0995\u09CD\u09AF\u09BE\u09B2\u09B8\u09BF\u09DF\u09BE\u09AE \u0993 \u09AB\u09B8\u09AB\u09B0\u09BE\u09B8 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u09B6\u09BE\u09B0\u09C0\u09B0\u09BF\u0995 \u09B6\u0995\u09CD\u09A4\u09BF \u0993 \u0993\u099C\u09A8 \u09AC\u09C3\u09A6\u09CD\u09A7\u09BF\u09A4\u09C7 \u09B8\u09BE\u09B9\u09BE\u09AF\u09CD\u09AF \u0995\u09B0\u09C7",
      "\u09B9\u09BE\u09B2\u09C1\u09DF\u09BE \u0993 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF\u09A4\u09C7 \u09A6\u09BE\u09B0\u09C1\u09A3 \u09B8\u09C1\u09AC\u09BE\u09B8 \u098F\u09A8\u09C7 \u09A6\u09C7\u09DF"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 880,
        "originalPrice": 980,
        "stock": 18
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1700,
        "originalPrice": 1900,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "\u0995\u09BE\u09AE\u09BE\u09B2 \u0989\u09A6\u09CD\u09A6\u09BF\u09A8",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AE\u09B9\u09BF\u09B7\u09C7\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u0998\u09BF \u09AA\u09BE\u0993\u09DF\u09BE \u0996\u09C1\u09AC \u0995\u09A0\u09BF\u09A8 \u099B\u09BF\u09B2\u0964 \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF\u0964"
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
    "banglaName": "\u09AC\u09BF\u09B2\u09CB\u09A8 \u09AC\u09BE\u0996\u09A8 \u0998\u09BF",
    "category": "ghee",
    "categoryBangla": "\u0990\u09A4\u09BF\u09B9\u09CD\u09AF\u09AC\u09BE\u09B9\u09C0 \u0998\u09BF",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 63,
    "discountPercent": 10,
    "image": "../assets/products/ghee-butter-home-08.jpg",
    "gallery": [
      "../assets/products/ghee-butter-home-08.jpg"
    ],
    "description": "\u09A6\u0987 \u09AE\u09A8\u09CD\u09A5\u09A8 \u0995\u09B0\u09C7 \u0995\u09BE\u09A0\u09C7\u09B0 \u09AE\u09A8\u09CD\u09A5\u09A8\u09C0 \u09A6\u09BF\u09DF\u09C7 \u09B9\u09BE\u09A4\u09C7 \u09AE\u09BE\u0996\u09A8 \u09A4\u09C1\u09B2\u09C7 \u09A7\u09C0\u09B0\u09C7 \u09A7\u09C0\u09B0\u09C7 \u09A4\u09C8\u09B0\u09BF \u0995\u09B0\u09BE \u0996\u09BE\u0981\u099F\u09BF \u09AC\u09C8\u09A6\u09BF\u0995 \u09AC\u09BF\u09B2\u09CB\u09A8\u09BE \u0998\u09BF\u0964 \u098F\u099F\u09BF \u09B8\u09B9\u099C\u09C7 \u09B9\u099C\u09AE\u09AF\u09CB\u0997\u09CD\u09AF \u0993 \u09AA\u09B0\u09AE \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u0995\u09B0\u0964",
    "benefits": [
      "\u09AC\u09C8\u09A6\u09BF\u0995 \u09AC\u09BF\u09B2\u09CB\u09A8\u09BE \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF\u09A4\u09C7 \u09B9\u09BE\u09A4\u09C7 \u09A4\u09C8\u09B0\u09BF \u0996\u09BE\u0981\u099F\u09BF \u0998\u09BF",
      "\u0985\u09A8\u09CD\u09A4\u09CD\u09B0\u09C7\u09B0 \u09B8\u09C1\u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF \u0993 \u09B8\u09CD\u09AE\u09C3\u09A4\u09BF\u09B6\u0995\u09CD\u09A4\u09BF \u09AC\u09B0\u09CD\u09A7\u0995",
      "\u09B2\u09CD\u09AF\u09BE\u0995\u099F\u09CB\u099C \u0993 \u0995\u09CD\u09AF\u09BE\u09B8\u09BF\u09A8 \u09AE\u09C1\u0995\u09CD\u09A4"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 1100,
        "originalPrice": 1220,
        "stock": 25
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 2150,
        "originalPrice": 2390,
        "stock": 10
      }
    ],
    "reviews": [
      {
        "name": "\u09AE\u09A8\u09BF\u09B0\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09BF\u09B2\u09CB\u09A8\u09BE\u09B0 \u0986\u09B8\u09B2 \u0998\u09CD\u09B0\u09BE\u09A3 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u0964 \u09B8\u09C7\u09B0\u09BE \u0998\u09BF!"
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
    "banglaName": "\u0998\u09BE\u09A8\u09BF\u09AD\u09BE\u0999\u09BE \u09B8\u09B0\u09BF\u09B7\u09BE\u09B0 \u09A4\u09C7\u09B2",
    "category": "oil",
    "categoryBangla": "\u0998\u09BE\u09A8\u09BF\u09AD\u09BE\u0999\u09BE \u0996\u09BE\u0981\u099F\u09BF \u09A4\u09C7\u09B2",
    "isBestSeller": true,
    "rating": 4.8,
    "reviewsCount": 115,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AC\u09BE\u099B\u09BE\u0987\u0995\u09C3\u09A4 \u09A6\u09C7\u09B6\u09BF \u09AE\u09BE\u0998\u09C0 \u09B8\u09B0\u09BF\u09B7\u09BE \u0995\u09BE\u09A0\u09C7\u09B0 \u0998\u09BE\u09A8\u09BF\u09A4\u09C7 \u09A7\u09C0\u09B0\u0997\u09A4\u09BF\u09A4\u09C7 \u0995\u09CB\u09B2\u09CD\u09A1-\u09AA\u09CD\u09B0\u09C7\u09B8\u09A1 \u0995\u09B0\u09C7 \u09A4\u09C8\u09B0\u09BF \u0996\u09BE\u0981\u099F\u09BF \u09B8\u09B0\u09BF\u09B7\u09BE\u09B0 \u09A4\u09C7\u09B2\u0964 \u098F\u09A4\u09C7 \u09B8\u09B0\u09BF\u09B7\u09BE\u09B0 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u099D\u09BE\u0981\u099D, \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u0997\u09C1\u09A3 \u098F\u09AC\u0982 \u09B0 \u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8 \u0985\u0995\u09CD\u09B7\u09C1\u09A3\u09CD\u09A8 \u09A5\u09BE\u0995\u09C7\u0964",
    "benefits": [
      "\u0995\u09BE\u09A0\u09C7\u09B0 \u0998\u09BE\u09A8\u09BF\u09A4\u09C7 \u09A7\u09C0\u09B0\u0997\u09A4\u09BF\u09B0 \u099A\u09BE\u09AA\u09C7 \u09AD\u09BE\u0999\u09BE\u09A8\u09CB \u09B6\u09A4\u09AD\u09BE\u0997 \u0996\u09BE\u0981\u099F\u09BF \u09A4\u09C7\u09B2",
      "\u09A4\u09C0\u0995\u09CD\u09B7\u09CD\u09A3 \u0986\u09B8\u09B2 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u099D\u09BE\u0981\u099D \u0993 \u0996\u09BE\u0981\u099F\u09BF \u09B8\u09CD\u09AC\u09BE\u09A6",
      "\u09B9\u09C3\u09A6\u09AF\u09A8\u09CD\u09A4\u09CD\u09B0 \u09B8\u09C1\u09B8\u09CD\u09A5 \u09B0\u09BE\u0996\u09A4\u09C7 \u0993 \u0995\u09CB\u09B2\u09C7\u09B8\u09CD\u099F\u09C7\u09B0\u09B2 \u09A8\u09BF\u09DF\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995"
    ],
    "variants": [
      {
        "size": "\u09E7 \u09B2\u09BF\u099F\u09BE\u09B0",
        "price": 320,
        "originalPrice": 355,
        "stock": 50
      },
      {
        "size": "\u09EB \u09B2\u09BF\u099F\u09BE\u09B0",
        "price": 1500,
        "originalPrice": 1680,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "\u09AB\u09BE\u09B0\u09C1\u0995 \u0986\u09B9\u09AE\u09C7\u09A6",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09A4\u09BF\u09B2\u09C7\u09B0 \u099D\u09BE\u0981\u099D \u0986\u09B0 \u0986\u09B8\u09B2 \u09B8\u09B0\u09BF\u09B7\u09BE\u09B0 \u0997\u09A8\u09CD\u09A7 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u0964"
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
    "banglaName": "\u0995\u09CB\u09B2\u09CD\u09A1 \u09AA\u09CD\u09B0\u09C7\u09B8\u09A1 \u0995\u09BE\u09B2\u09CB\u099C\u09BF\u09B0\u09BE \u09A4\u09C7\u09B2",
    "category": "oil",
    "categoryBangla": "\u0998\u09BE\u09A8\u09BF\u09AD\u09BE\u0999\u09BE \u0996\u09BE\u0981\u099F\u09BF \u09A4\u09C7\u09B2",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 74,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1550160770-005c21924d66?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1550160770-005c21924d66?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0996\u09BE\u0981\u099F\u09BF \u09A6\u09C7\u09B6\u09BF \u0995\u09BE\u09B2\u09CB\u099C\u09BF\u09B0\u09BE \u09A5\u09C7\u0995\u09C7 \u09AB\u09BE\u09B0\u09CD\u09B8\u09CD\u099F \u0995\u09CB\u09B2\u09CD\u09A1-\u09AA\u09CD\u09B0\u09C7\u09B8\u09A1 \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF\u09A4\u09C7 \u09B8\u0982\u0997\u09C3\u09B9\u09C0\u09A4 \u09AE\u09B9\u09CC\u09B7\u09A7\u09A4\u09C1\u09B2\u09CD\u09AF \u0995\u09BE\u09B2\u09CB\u099C\u09BF\u09B0\u09BE \u09A4\u09C7\u09B2\u0964 \u09A6\u09C7\u09B9\u09C7\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AC\u09BF\u0995 \u09B0\u09CB\u0997 \u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7 \u0995\u09CD\u09B7\u09AE\u09A4\u09BE \u09AC\u09BE\u09DC\u09BE\u09A4\u09C7 \u09AE\u09B9\u09CC\u09B7\u09A7 \u09B9\u09BF\u09B8\u09C7\u09AC\u09C7 \u0995\u09BE\u099C \u0995\u09B0\u09C7\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0996\u09BE\u0981\u099F\u09BF \u0995\u09CB\u09B2\u09CD\u09A1 \u09AA\u09CD\u09B0\u09C7\u09B8\u09A1 \u0985\u09AA\u09B0\u09BF\u09B6\u09CB\u09A7\u09BF\u09A4 \u0995\u09BE\u09B2\u09CB\u099C\u09BF\u09B0\u09BE \u09A4\u09C7\u09B2",
      "\u09B6\u09CD\u09AC\u09BE\u09B8\u0995\u09B7\u09CD\u099F \u0993 \u09B8\u09BE\u0987\u09A8\u09BE\u09B8 \u09A8\u09BF\u09B0\u09BE\u09AE\u09DF\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995",
      "\u099A\u09C1\u09B2 \u09AA\u09DC\u09BE \u09AC\u09A8\u09CD\u09A7\u09C7 \u098F\u09AC\u0982 \u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u09B8\u09C1\u09B8\u09CD\u09A5\u09A4\u09BE\u09DF \u09AB\u09B2\u09A6\u09BE\u09DF\u0995"
    ],
    "variants": [
      {
        "size": "\u09E7\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 210,
        "originalPrice": 245,
        "stock": 30
      },
      {
        "size": "\u09E8\u09EB\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 460,
        "originalPrice": 540,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "\u0986\u0995\u09A4\u09BE\u09B0 \u09B9\u09CB\u09B8\u09C7\u09A8",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09A4\u09C7\u09B2\u099F\u09BE \u098F\u0995\u09A6\u09AE \u0986\u09B8\u09B2 \u0993 \u0998\u09A8\u0964"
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
    "banglaName": "\u098F\u0995\u09CD\u09B8\u099F\u09CD\u09B0\u09BE \u09AD\u09BE\u09B0\u09CD\u099C\u09BF\u09A8 \u09A8\u09BE\u09B0\u09BF\u0995\u09C7\u09B2 \u09A4\u09C7\u09B2",
    "category": "oil",
    "categoryBangla": "\u0998\u09BE\u09A8\u09BF\u09AD\u09BE\u0999\u09BE \u0996\u09BE\u0981\u099F\u09BF \u09A4\u09C7\u09B2",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 62,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09A4\u09BE\u099C\u09BE \u09A8\u09BE\u09B0\u09BF\u0995\u09C7\u09B2\u09C7\u09B0 \u09A6\u09C1\u09A7 \u09A5\u09C7\u0995\u09C7 \u0995\u09CB\u09B2\u09CD\u09A1-\u09B8\u09C7\u09A8\u09CD\u099F\u09CD\u09B0\u09BF\u09AB\u09BF\u0989\u099C \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF\u09A4\u09C7 \u09B8\u0982\u0997\u09C3\u09B9\u09C0\u09A4 \u09B6\u09A4\u09AD\u09BE\u0997 \u0996\u09BE\u0981\u099F\u09BF \u0993 \u0996\u09BE\u09AC\u09BE\u09B0 \u0989\u09AA\u09AF\u09CB\u0997\u09C0 \u098F\u0995\u09CD\u09B8\u099F\u09CD\u09B0\u09BE \u09AD\u09BE\u09B0\u09CD\u099C\u09BF\u09A8 \u0995\u09CB\u0995\u09CB\u09A8\u09BE\u099F \u0985\u09DF\u09C7\u09B2\u0964 \u099A\u09C1\u09B2, \u09A4\u09CD\u09AC\u0995 \u0993 \u0995\u09BF\u099F\u09CB \u09A1\u09BE\u09DF\u09C7\u099F\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09A6\u09B0\u09CD\u09B6\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0996\u09BE\u0981\u099F\u09BF \u0993 \u0996\u09BE\u0993\u09DF\u09BE\u09B0 \u0989\u09AA\u09AF\u09CB\u0997\u09C0 \u09B0 \u09AD\u09BE\u09B0\u09CD\u099C\u09BF\u09A8 \u09A4\u09C7\u09B2",
      "\u099A\u09C1\u09B2\u09C7\u09B0 \u0997\u09CB\u09DC\u09BE \u09B6\u0995\u09CD\u09A4 \u0995\u09B0\u09C7 \u0993 \u09A4\u09CD\u09AC\u0995\u09C7 \u0997\u09AD\u09C0\u09B0 \u09AE\u09DF\u09C7\u09B6\u09CD\u099A\u09BE\u09B0 \u09AF\u09CB\u0997\u09BE\u09DF",
      "\u0995\u09BF\u099F\u09CB \u09A1\u09BE\u09DF\u09C7\u099F\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u099A\u09B0\u09CD\u09AC\u09BF \u09AA\u09CB\u09DC\u09BE\u09A4\u09C7 \u09B8\u09BE\u09B9\u09BE\u09AF\u09CD\u09AF \u0995\u09B0\u09C7"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 340,
        "originalPrice": 380,
        "stock": 40
      },
      {
        "size": "\u09EB\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 650,
        "originalPrice": 730,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "\u09B8\u09BE\u09AE\u09BF\u09DF\u09BE \u09B9\u0995",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09A8\u09BE\u09B0\u09BF\u0995\u09C7\u09B2\u09C7\u09B0 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0997\u09A8\u09CD\u09A7\u0964 \u099A\u09C1\u09B2 \u09AA\u09B0\u09BE \u0995\u09AE\u09C7 \u0997\u09C7\u099B\u09C7\u0964"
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
    "banglaName": "\u0996\u09BE\u0981\u099F\u09BF \u09A4\u09BF\u09B2\u09C7\u09B0 \u09A4\u09C7\u09B2",
    "category": "oil",
    "categoryBangla": "\u0998\u09BE\u09A8\u09BF\u09AD\u09BE\u0999\u09BE \u0996\u09BE\u0981\u099F\u09BF \u09A4\u09C7\u09B2",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 45,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0995\u09BE\u09B2\u09CB \u09A4\u09BF\u09B2 \u09A5\u09C7\u0995\u09C7 \u0995\u09BE\u09A0\u09C7\u09B0 \u0998\u09BE\u09A8\u09BF\u09A4\u09C7 \u09AD\u09BE\u0999\u09BE\u09A8\u09CB \u0996\u09BE\u0981\u099F\u09BF \u09A4\u09BF\u09B2\u09C7\u09B0 \u09A4\u09C7\u09B2\u0964 \u0986\u09DF\u09C1\u09B0\u09CD\u09AC\u09C7\u09A6\u09BF\u0995 \u09AE\u09BE\u09B2\u09BF\u09B6, \u09AC\u09BE\u09A4\u09C7\u09B0 \u09AC\u09CD\u09AF\u09A5\u09BE \u0989\u09AA\u09B6\u09AE\u09C7 \u098F\u09AC\u0982 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u09DF \u09B8\u09C1\u09B8\u09CD\u09AC\u09BE\u09A6\u09C1 \u0985\u09CD\u09AF\u09BE\u09B0\u09CB\u09AE\u09BE \u09AF\u09CB\u0997 \u0995\u09B0\u09A4\u09C7 \u099A\u09AE\u09CE\u0995\u09BE\u09B0\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0995\u09CD\u09AF\u09BE\u09B2\u09B8\u09BF\u09DF\u09BE\u09AE \u0993 \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF\u0985\u0995\u09CD\u09B8\u09BF\u09A1\u09C7\u09A8\u09CD\u099F\u09C7 \u09AD\u09B0\u09AA\u09C1\u09B0",
      "\u09B9\u09BE\u09DC\u09C7\u09B0 \u099C\u09CB\u09DC\u09BE \u0993 \u09AA\u09C7\u09B6\u09BF\u09B0 \u09AC\u09CD\u09AF\u09A5\u09BE \u0989\u09AA\u09B6\u09AE\u09C7 \u09B8\u09BE\u09B9\u09BE\u09AF\u09CD\u09AF \u0995\u09B0\u09C7",
      "\u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u09A4\u09BE\u09B0\u09C1\u09A3\u09CD\u09AF \u09A7\u09B0\u09C7 \u09B0\u09BE\u0996\u09C7"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 290,
        "originalPrice": 330,
        "stock": 35
      },
      {
        "size": "\u09EB\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 550,
        "originalPrice": 620,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "\u0986\u09A8\u09BF\u09B8\u09C1\u09B2 \u09B9\u0995",
        "rating": 5,
        "date": "\u09E7 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09CD\u09AF\u09A5\u09BE\u09DF \u09AE\u09BE\u09B2\u09BF\u09B6 \u0995\u09B0\u09C7 \u0996\u09C1\u09AC \u0986\u09B0\u09BE\u09AE \u09AA\u09C7\u09DF\u09C7\u099B\u09BF\u0964"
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
    "banglaName": "\u09AE\u09BF\u0995\u09CD\u09B8\u09A1 \u09A8\u09BE\u099F\u09B8 \u0993 \u09A1\u09CD\u09B0\u09BE\u0987 \u09AB\u09CD\u09B0\u09C1\u099F\u09B8",
    "category": "nuts",
    "categoryBangla": "\u09AC\u09BE\u09A6\u09BE\u09AE \u0993 \u09A1\u09CD\u09B0\u09BE\u0987 \u09AB\u09CD\u09B0\u09C1\u099F\u09B8",
    "isBestSeller": true,
    "rating": 4.9,
    "reviewsCount": 164,
    "discountPercent": 18,
    "image": "https://images.unsplash.com/photo-1514537193821-ed4955693802?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1514537193821-ed4955693802?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0986\u09AE\u09C7\u09B0\u09BF\u0995\u09BE\u09B0 \u0995\u09BE\u09A0\u09AC\u09BE\u09A6\u09BE\u09AE, \u0995\u09BE\u099C\u09C1\u09AC\u09BE\u09A6\u09BE\u09AE, \u0986\u0996\u09B0\u09CB\u099F, \u09AA\u09C7\u09B8\u09CD\u09A4\u09BE, \u0995\u09BF\u09B8\u09AE\u09BF\u09B8, \u0986\u09A8\u099C\u09BF\u09B0 \u0993 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u0995\u09CD\u09B0\u09CD\u09AF\u09BE\u09A8\u09AC\u09C7\u09B0\u09BF\u09B0 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09AE\u09CD\u09AC\u09BF\u09A8\u09C7\u09B6\u09A8\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09AC\u09BE\u09A6\u09BE\u09AE \u098F\u0995\u09A6\u09AE \u09AB\u09CD\u09B0\u09C7\u09B6, \u09AE\u09C1\u099A\u09AE\u09C1\u099A\u09C7 \u0993 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u09A4\u09C7 \u09AD\u09B0\u09AA\u09C1\u09B0\u0964",
    "benefits": [
      "\u09B8\u09C7\u09B0\u09BE \u09AE\u09BE\u09A8\u09C7\u09B0 \u09EE\u099F\u09BF \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09A1\u09CD\u09B0\u09BE\u0987 \u09AB\u09CD\u09B0\u09C1\u099F\u09B8 \u0993 \u09AC\u09BE\u09A6\u09BE\u09AE\u09C7\u09B0 \u09B8\u09C1\u09B7\u09AE \u09AE\u09BF\u09B6\u09CD\u09B0\u09A3",
      "\u09AC\u09CD\u09B0\u09C7\u09A8 \u09AA\u09BE\u0993\u09DF\u09BE\u09B0, \u09AE\u09C7\u09AE\u09CB\u09B0\u09BF \u0993 \u09B9\u09C3\u09A6\u09AF\u09A8\u09CD\u09A4\u09CD\u09B0 \u09B8\u09C1\u09B8\u09CD\u09A5 \u09B0\u09BE\u0996\u09A4\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995",
      "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AA\u09CD\u09B0\u09CB\u099F\u09BF\u09A8, \u09AB\u09BE\u0987\u09AC\u09BE\u09B0 \u0993 \u09B9\u09C7\u09B2\u09A6\u09BF \u09AB\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u0989\u09CE\u0995\u09C3\u09B7\u09CD\u099F \u0989\u09CE\u09B8"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 790,
        "originalPrice": 960,
        "stock": 50
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1520,
        "originalPrice": 1850,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "\u09A8\u09BE\u09AC\u09BF\u09B2 \u099A\u09CC\u09A7\u09C1\u09B0\u09C0",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09AC\u09BE\u09A6\u09BE\u09AE \u0985\u09A8\u09C7\u0995 \u09AB\u09CD\u09B0\u09C7\u09B6 \u098F\u09AC\u0982 \u0995\u09CD\u09B0\u09BF\u09B8\u09CD\u09AA\u09BF\u0964"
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
    "banglaName": "\u0995\u09CD\u09AF\u09BE\u09B2\u09BF\u09AB\u09CB\u09B0\u09CD\u09A8\u09BF\u09DF\u09BE \u0995\u09BE\u09A0\u09AC\u09BE\u09A6\u09BE\u09AE",
    "category": "nuts",
    "categoryBangla": "\u09AC\u09BE\u09A6\u09BE\u09AE \u0993 \u09A1\u09CD\u09B0\u09BE\u0987 \u09AB\u09CD\u09B0\u09C1\u099F\u09B8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 108,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AF\u09C1\u0995\u09CD\u09A4\u09B0\u09BE\u09B7\u09CD\u099F\u09CD\u09B0\u09C7\u09B0 \u0995\u09CD\u09AF\u09BE\u09B2\u09BF\u09AB\u09CB\u09B0\u09CD\u09A8\u09BF\u09DF\u09BE \u09A5\u09C7\u0995\u09C7 \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u0986\u09AE\u09A6\u09BE\u09A8\u09BF\u0995\u09C3\u09A4 \u09B8\u09C1\u09AA\u09CD\u09B0\u09BF\u09AE \u0997\u09CB\u09B2\u09CD\u09A1\u09C7\u09A8 \u0995\u09BE\u09A0\u09AC\u09BE\u09A6\u09BE\u09AE\u0964 \u09A8\u09BF\u09DF\u09AE\u09BF\u09A4 \u0995\u09BE\u09A0\u09AC\u09BE\u09A6\u09BE\u09AE \u0996\u09C7\u09B2\u09C7 \u09AE\u09B8\u09CD\u09A4\u09BF\u09B7\u09CD\u0995\u09C7\u09B0 \u0995\u09BE\u09B0\u09CD\u09AF\u0995\u09CD\u09B7\u09AE\u09A4\u09BE \u09AC\u09C3\u09A6\u09CD\u09A7\u09BF \u09AA\u09BE\u09DF \u098F\u09AC\u0982 \u09A4\u09CD\u09AC\u0995 \u0989\u099C\u09CD\u099C\u09CD\u09AC\u09B2 \u09A5\u09BE\u0995\u09C7\u0964",
    "benefits": [
      "\u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8-\u0987 \u0993 \u09B6\u0995\u09CD\u09A4\u09BF\u09B6\u09BE\u09B2\u09C0 \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF\u0985\u0995\u09CD\u09B8\u09BF\u09A1\u09C7\u09A8\u09CD\u099F\u09C7 \u09AD\u09B0\u09AA\u09C1\u09B0",
      "\u0995\u09CB\u09B2\u09C7\u09B8\u09CD\u099F\u09C7\u09B0\u09B2 \u0995\u09AE\u09BE\u09A4\u09C7 \u09B8\u09BE\u09B9\u09BE\u09AF\u09CD\u09AF \u0995\u09B0\u09C7",
      "\u09B9\u09BE\u09DC \u0993 \u09A6\u09BE\u0981\u09A4\u09C7\u09B0 \u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BE\u09DF \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u0995\u09BE\u09B0\u09CD\u09AF\u0995\u09B0"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 350,
        "originalPrice": 390,
        "stock": 40
      },
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 680,
        "originalPrice": 760,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "\u09A1\u09BE. \u0987\u09AE\u09B0\u09BE\u09A8 \u0995\u09AC\u09C0\u09B0",
        "rating": 5,
        "date": "\u09E7 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
        "comment": "\u09B8\u09BE\u0987\u099C \u09AC\u09DC \u098F\u09AC\u0982 \u09B8\u09CD\u09AC\u09BE\u09A6\u09C7 \u0985\u09A4\u09C1\u09B2\u09A8\u09C0\u09DF\u0964"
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
    "banglaName": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09BE\u099C\u09C1\u09AC\u09BE\u09A6\u09BE\u09AE",
    "category": "nuts",
    "categoryBangla": "\u09AC\u09BE\u09A6\u09BE\u09AE \u0993 \u09A1\u09CD\u09B0\u09BE\u0987 \u09AB\u09CD\u09B0\u09C1\u099F\u09B8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 89,
    "discountPercent": 12,
    "image": "../assets/products/cashew-premium-15.jpg",
    "gallery": [
      "../assets/products/cashew-premium-15.jpg"
    ],
    "description": "\u09AC\u09DC \u09B8\u09BE\u0987\u099C\u09C7\u09B0 \u09B0\u09CB\u09B8\u09CD\u099F\u09C7\u09A1 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09BE\u099C\u09C1\u09AC\u09BE\u09A6\u09BE\u09AE\u0964 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u0993 \u0995\u09CD\u09B0\u09BE\u099E\u09CD\u099A\u09BF \u09B8\u09CD\u09AC\u09BE\u09A6\u09C7\u09B0 \u098F\u0987 \u0995\u09BE\u099C\u09C1\u09AC\u09BE\u09A6\u09BE\u09AE \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u09DF \u0985\u09A5\u09AC\u09BE \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u0995\u09B0 \u09A8\u09BE\u09B8\u09CD\u09A4\u09BE\u09DF \u09A6\u09BE\u09B0\u09C1\u09A3 \u0989\u09AA\u09AD\u09CB\u0997\u09CD\u09AF\u0964",
    "benefits": [
      "\u0989\u099A\u09CD\u099A\u09AE\u09BE\u09A8\u09C7\u09B0 \u0989\u09A6\u09CD\u09AD\u09BF\u099C\u09CD\u099C \u09AA\u09CD\u09B0\u09CB\u099F\u09BF\u09A8 \u0993 \u09AE\u09BF\u09A8\u09BE\u09B0\u09C7\u09B2\u09B8 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u09B9\u09C3\u09A6\u09AF\u09A8\u09CD\u09A4\u09CD\u09B0 \u09AD\u09BE\u09B2\u09CB \u09B0\u09BE\u0996\u09A4\u09C7 \u0993 \u09B0\u0995\u09CD\u09A4\u099A\u09BE\u09AA \u09A8\u09BF\u09DF\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3\u09C7 \u09B8\u09BE\u09B9\u09BE\u09AF\u09CD\u09AF \u0995\u09B0\u09C7",
      "\u09B6\u09B0\u09C0\u09B0\u09C7 \u09B6\u0995\u09CD\u09A4\u09BF \u09AF\u09CB\u0997\u09BE\u09DF \u0993 \u0995\u09CD\u09B2\u09BE\u09A8\u09CD\u09A4\u09BF \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 390,
        "originalPrice": 440,
        "stock": 35
      },
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 760,
        "originalPrice": 860,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "\u09B8\u09C1\u09B2\u09A4\u09BE\u09A8\u09BE \u09B0\u09B9\u09AE\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AE\u09C1\u099A\u09AE\u09C1\u099A\u09C7 \u098F\u09AC\u0982 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u099F\u09C7\u09B8\u09CD\u099F\u0964"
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
    "banglaName": "\u0995\u09BE\u09B6\u09CD\u09AE\u09C0\u09B0\u09BF \u0986\u09B8\u09CD\u09A4 \u0986\u0996\u09B0\u09CB\u099F",
    "category": "nuts",
    "categoryBangla": "\u09AC\u09BE\u09A6\u09BE\u09AE \u0993 \u09A1\u09CD\u09B0\u09BE\u0987 \u09AB\u09CD\u09B0\u09C1\u099F\u09B8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 57,
    "discountPercent": 14,
    "image": "../assets/products/walnut-kashmiri-16.jpg",
    "gallery": [
      "../assets/products/walnut-kashmiri-16.jpg"
    ],
    "description": "\u0995\u09BE\u09B6\u09CD\u09AE\u09C0\u09B0\u09C7\u09B0 \u0990\u09A4\u09BF\u09B9\u09CD\u09AF\u09AC\u09BE\u09B9\u09C0 \u09AA\u09BE\u09A4\u09B2\u09BE \u0996\u09CB\u09B8\u09BE\u09AF\u09C1\u0995\u09CD\u09A4 \u0995\u09BE\u0997\u099C\u09BF \u0986\u0996\u09B0\u09CB\u099F\u0964 \u098F\u099F\u09BF \u09AE\u09B8\u09CD\u09A4\u09BF\u09B7\u09CD\u0995\u09C7\u09B0 \u0997\u09A0\u09A8 \u0993 \u0995\u09BE\u09B0\u09CD\u09AF\u0995\u09BE\u09B0\u09BF\u09A4\u09BE \u09AC\u09BE\u09DC\u09BE\u09A4\u09C7 \u09AC\u09CD\u09B0\u09C7\u09A8 \u09AB\u09C1\u09A1 \u09B9\u09BF\u09B8\u09C7\u09AC\u09C7 \u09AC\u09BF\u09B6\u09CD\u09AC\u0996\u09CD\u09AF\u09BE\u09A4\u0964",
    "benefits": [
      "\u0989\u099A\u09CD\u099A\u09AE\u09BE\u09A4\u09CD\u09B0\u09BE\u09B0 \u0989\u09A6\u09CD\u09AD\u09BF\u099C\u09CD\u099C \u0993\u09AE\u09C7\u0997\u09BE-\u09E9 \u09AB\u09CD\u09AF\u09BE\u099F\u09BF \u0985\u09CD\u09AF\u09BE\u09B8\u09BF\u09A1 \u09AF\u09C1\u0995\u09CD\u09A4",
      "\u09B8\u09CD\u09AE\u09C3\u09A4\u09BF\u09B6\u0995\u09CD\u09A4\u09BF \u0993 \u09AC\u09CD\u09B0\u09C7\u0987\u09A8 \u09AB\u09BE\u0982\u09B6\u09A8 \u09AC\u09C3\u09A6\u09CD\u09A7\u09BF \u0995\u09B0\u09C7",
      "\u09B0\u0995\u09CD\u09A4\u09C7 \u0995\u09CD\u09B7\u09A4\u09BF\u0995\u09B0 \u098F\u09B2\u09A1\u09BF\u098F\u09B2 \u0995\u09CB\u09B2\u09C7\u09B8\u09CD\u099F\u09C7\u09B0\u09B2 \u0995\u09AE\u09BE\u09DF"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 420,
        "originalPrice": 490,
        "stock": 30
      },
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 820,
        "originalPrice": 950,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "\u09AE\u09BF\u099C\u09BE\u09A8\u09C1\u09B0 \u09B0\u09B9\u09AE\u09BE\u09A8",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B9\u09BE\u09A4\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09B2\u09C7\u0987 \u0996\u09CB\u09B8\u09BE \u09AD\u09C7\u0999\u09C7 \u09AF\u09BE\u09DF\u0964"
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
    "banglaName": "\u0987\u09B0\u09BE\u09A8\u09BF \u09AA\u09C7\u09B8\u09CD\u09A4\u09BE \u09AC\u09BE\u09A6\u09BE\u09AE",
    "category": "nuts",
    "categoryBangla": "\u09AC\u09BE\u09A6\u09BE\u09AE \u0993 \u09A1\u09CD\u09B0\u09BE\u0987 \u09AB\u09CD\u09B0\u09C1\u099F\u09B8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 71,
    "discountPercent": 12,
    "image": "../assets/products/pista-iranian-17.jpg",
    "gallery": [
      "../assets/products/pista-iranian-17.jpg"
    ],
    "description": "\u0987\u09B0\u09BE\u09A8\u09C7\u09B0 \u09AC\u09BF\u0996\u09CD\u09AF\u09BE\u09A4 \u09B8\u09C1\u09B8\u09CD\u09AC\u09BE\u09A6\u09C1 \u09B0\u09CB\u09B8\u09CD\u099F\u09C7\u09A1 \u0993 \u09B9\u09BE\u09B2\u0995\u09BE \u09B8\u09B2\u09CD\u099F\u09C7\u09A1 \u09AA\u09C7\u09B8\u09CD\u09A4\u09BE \u09AC\u09BE\u09A6\u09BE\u09AE\u0964 \u0986\u0995\u09B0\u09CD\u09B7\u09A3\u09C0\u09DF \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09B8\u09AC\u09C1\u099C \u0993 \u09AC\u09C7\u0997\u09C1\u09A8\u09BF \u0986\u09AD\u09BE \u09B8\u09AE\u09C7\u09A4 \u0996\u09BE\u0981\u099F\u09BF \u09AA\u09C7\u09B8\u09CD\u09A4\u09BE \u09AC\u09BE\u09A6\u09BE\u09AE\u0964",
    "benefits": [
      "\u099A\u09CB\u0996\u09C7\u09B0 \u099C\u09CD\u09AF\u09CB\u09A4\u09BF \u0993 \u09A6\u09C3\u09B7\u09CD\u099F\u09BF\u09B6\u0995\u09CD\u09A4\u09BF \u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BE\u09DF \u0995\u09BE\u09B0\u09CD\u09AF\u0995\u09B0",
      "\u09AA\u09CD\u09B0\u099A\u09C1\u09B0 \u09AA\u09CD\u09B0\u09CB\u099F\u09BF\u09A8 \u0993 \u09AB\u09BE\u0987\u09AC\u09BE\u09B0 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u09B0\u0995\u09CD\u09A4\u09C7 \u09B9\u09BF\u09AE\u09CB\u0997\u09CD\u09B2\u09CB\u09AC\u09BF\u09A8 \u09AC\u09BE\u09DC\u09BE\u09A4\u09C7 \u09B8\u09BE\u09B9\u09BE\u09AF\u09CD\u09AF \u0995\u09B0\u09C7"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 550,
        "originalPrice": 620,
        "stock": 30
      },
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 1080,
        "originalPrice": 1220,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "\u09B8\u09CB\u09B9\u09BE\u0997 \u09B0\u09BE\u09A8\u09BE",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u09B8\u09CD\u09AC\u09BE\u09A6 \u0993 \u09A8\u09BF\u0996\u09C1\u0981\u09A4 \u09B8\u09BE\u0987\u099C\u0964"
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
    "banglaName": "\u0986\u09AB\u0997\u09BE\u09A8 \u0997\u09CB\u09B2\u09CD\u09A1\u09C7\u09A8 \u0995\u09BF\u09B8\u09AE\u09BF\u09B8",
    "category": "nuts",
    "categoryBangla": "\u09AC\u09BE\u09A6\u09BE\u09AE \u0993 \u09A1\u09CD\u09B0\u09BE\u0987 \u09AB\u09CD\u09B0\u09C1\u099F\u09B8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 60,
    "discountPercent": 10,
    "image": "../assets/products/raisin-golden-18.jpg",
    "gallery": [
      "../assets/products/raisin-golden-18.jpg"
    ],
    "description": "\u0986\u09AB\u0997\u09BE\u09A8\u09BF\u09B8\u09CD\u09A4\u09BE\u09A8\u09C7\u09B0 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u0993 \u09B0\u09B8\u09BE\u09B2\u09CB \u09B2\u09AE\u09CD\u09AC\u09BE \u0997\u09CB\u09B2\u09CD\u09A1\u09C7\u09A8 \u0995\u09BF\u09B8\u09AE\u09BF\u09B8\u0964 \u09B0\u0995\u09CD\u09A4\u09C7 \u0986\u09DF\u09B0\u09A8\u09C7\u09B0 \u0998\u09BE\u099F\u09A4\u09BF \u09AA\u09C2\u09B0\u09A3\u09C7 \u0993 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u09DF \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u0986\u0995\u09B0\u09CD\u09B7\u09A3\u09C0\u09DF\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0986\u09DF\u09B0\u09A8 \u0993 \u09AA\u099F\u09BE\u09B8\u09BF\u09DF\u09BE\u09AE \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u09B0\u0995\u09CD\u09A4\u09B8\u09CD\u09AC\u09B2\u09CD\u09AA\u09A4\u09BE \u09A6\u09C2\u09B0 \u0995\u09B0\u09A4\u09C7 \u09AC\u09BF\u09B6\u09C7\u09B7 \u0989\u09AA\u0995\u09BE\u09B0\u09C0",
      "\u09B9\u099C\u09AE\u09C7 \u09B8\u09B9\u09BE\u09DF\u09A4\u09BE \u0995\u09B0\u09C7 \u0993 \u0995\u09CB\u09B7\u09CD\u09A0\u0995\u09BE\u09A0\u09BF\u09A8\u09CD\u09AF \u0995\u09AE\u09BE\u09DF"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 210,
        "originalPrice": 235,
        "stock": 50
      },
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 400,
        "originalPrice": 450,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "\u09AB\u09BE\u09B0\u09B9\u09BE\u09A8\u09BE \u0986\u0995\u09CD\u09A4\u09BE\u09B0",
        "rating": 5,
        "date": "\u09E7 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
        "comment": "\u0996\u09C1\u09AC \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u098F\u09AC\u0982 \u09AA\u09B0\u09BF\u099A\u09CD\u099B\u09A8\u09CD\u09A8\u0964"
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
    "banglaName": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09A8\u09BF\u09AE \u099F\u09C1\u09A5\u09AA\u09C7\u09B8\u09CD\u099F",
    "category": "personalcare",
    "categoryBangla": "\u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 72,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0996\u09BE\u0981\u099F\u09BF \u09A8\u09BF\u09AE\u09AA\u09BE\u09A4\u09BE \u0993 \u09B2\u09AC\u0999\u09CD\u0997\u09C7\u09B0 \u09A8\u09BF\u09B0\u09CD\u09AF\u09BE\u09B8 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u09E7\u09E6\u09E6% \u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u09AD\u09C7\u09B7\u099C \u099F\u09C1\u09A5\u09AA\u09C7\u09B8\u09CD\u099F\u0964 \u0995\u09CB\u09A8\u09CB \u0995\u09CD\u09B7\u09A4\u09BF\u0995\u09B0 \u09AB\u09CD\u09B2\u09CB\u09B0\u09BE\u0987\u09A1 \u09AC\u09BE \u09B0\u09BE\u09B8\u09BE\u09AF\u09BC\u09A8\u09BF\u0995 \u09AB\u09C7\u09A8\u09BE \u09B8\u09C3\u09B7\u09CD\u099F\u09BF\u0995\u09BE\u09B0\u09C0 \u0989\u09AA\u09BE\u09A6\u09BE\u09A8 \u099B\u09BE\u09DC\u09BE\u0987 \u09A6\u09BE\u0981\u09A4\u09C7\u09B0 \u09AE\u09BE\u09DC\u09BF \u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BE \u0993 \u0995\u09CD\u09AF\u09BE\u09AD\u09BF\u099F\u09BF \u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7\u09C7 \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u0995\u09BE\u09B0\u09CD\u09AF\u0995\u09B0\u09C0\u0964",
    "benefits": [
      "\u09AB\u09CD\u09B2\u09CB\u09B0\u09BE\u0987\u09A1 \u0993 \u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u0995\u09C7\u09AE\u09BF\u0995\u09CD\u09AF\u09BE\u09B2 \u09AE\u09C1\u0995\u09CD\u09A4 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AD\u09C7\u09B7\u099C \u09AA\u09C7\u09B8\u09CD\u099F",
      "\u09A6\u09BE\u0981\u09A4\u09C7\u09B0 \u09AE\u09BE\u09DC\u09BF \u09A5\u09C7\u0995\u09C7 \u09B0\u0995\u09CD\u09A4 \u09AA\u09DC\u09BE \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C7 \u0993 \u09AE\u09C1\u0996\u09C7\u09B0 \u09A6\u09C1\u09B0\u09CD\u0997\u09A8\u09CD\u09A7 \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7",
      "\u09A6\u09BE\u0981\u09A4 \u09B0\u09BE\u0996\u09C7 \u099D\u0995\u099D\u0995\u09C7 \u09B8\u09BE\u09A6\u09BE \u0993 \u09AB\u09CD\u09B0\u09C7\u09B6"
    ],
    "variants": [
      {
        "size": "\u09E7\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE \u099F\u09BF\u0989\u09AC",
        "price": 180,
        "originalPrice": 200,
        "stock": 50
      },
      {
        "size": "\u09E8\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE \u09AB\u09CD\u09AF\u09BE\u09AE\u09BF\u09B2\u09BF \u09AA\u09CD\u09AF\u09BE\u0995",
        "price": 340,
        "originalPrice": 380,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "\u0986\u09A4\u09BF\u0995\u09C1\u09B0 \u09B0\u09B9\u09AE\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09A6\u09BE\u0981\u09A4\u09C7\u09B0 \u09B6\u09BF\u09B0\u09B6\u09BF\u09B0\u09BE\u09A8\u09BF \u09AD\u09BE\u09AC \u098F\u0995\u09A6\u09AE \u0995\u09AE\u09C7 \u0997\u09C7\u099B\u09C7\u0964"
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
    "banglaName": "\u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u09AC\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09C1 \u099F\u09C1\u09A5\u09AC\u09CD\u09B0\u09BE\u09B6",
    "category": "personalcare",
    "categoryBangla": "\u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 65,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09E7\u09E6\u09E6% \u09AA\u09B0\u09BF\u09AC\u09C7\u09B6\u09AC\u09BE\u09A8\u09CD\u09A7\u09AC \u09AC\u09BE\u0981\u09B6 \u09A5\u09C7\u0995\u09C7 \u09A4\u09C8\u09B0\u09BF \u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u099F\u09C1\u09A5\u09AC\u09CD\u09B0\u09BE\u09B6\u0964 \u098F\u09B0 \u0986\u09B2\u09CD\u099F\u09CD\u09B0\u09BE-\u09B8\u09AB\u099F \u09AC\u09CD\u09B0\u09BF\u09B8\u09B2 \u09A6\u09BE\u0981\u09A4\u09C7\u09B0 \u098F\u09A8\u09BE\u09AE\u09C7\u09B2 \u09AC\u09BE \u09AE\u09BE\u09DC\u09BF\u09B0 \u0995\u09CB\u09A8\u09CB \u0995\u09CD\u09B7\u09A4\u09BF \u09A8\u09BE \u0995\u09B0\u09C7 \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u09AF\u09A4\u09CD\u09A8\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09A6\u09BE\u0981\u09A4 \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u0995\u09B0\u09C7\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u09AC\u09BE\u09DF\u09CB\u09A1\u09BF\u0997\u09CD\u09B0\u09C7\u09A1\u09C7\u09AC\u09B2 \u0993 \u09AA\u09CD\u09B2\u09BE\u09B8\u09CD\u099F\u09BF\u0995\u09AE\u09C1\u0995\u09CD\u09A4 \u09AA\u09B0\u09BF\u09AC\u09C7\u09B6\u09AC\u09BE\u09A8\u09CD\u09A7\u09AC \u09AC\u09CD\u09B0\u09BE\u09B6",
      "\u09AE\u09BE\u09DC\u09BF\u09B0 \u099C\u09A8\u09CD\u09AF \u0995\u09CB\u09AE\u09B2 \u0993 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u099A\u09BE\u09B0\u0995\u09CB\u09B2 \u09AC\u09CD\u09B0\u09BF\u09B8\u09B2",
      "\u099C\u09C0\u09AC\u09BE\u09A3\u09C1\u09B0\u09CB\u09A7\u09C0 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AC\u09BE\u0981\u09B6\u09C7\u09B0 \u09B9\u09BE\u09A4\u09B2"
    ],
    "variants": [
      {
        "size": "\u09EA \u09AA\u09BF\u09B8\u09C7\u09B0 \u09AB\u09CD\u09AF\u09BE\u09AE\u09BF\u09B2\u09BF \u09AC\u0995\u09CD\u09B8",
        "price": 260,
        "originalPrice": 310,
        "stock": 45
      }
    ],
    "reviews": [
      {
        "name": "\u09B8\u09BE\u09DF\u09AE\u09BE \u09B8\u09C1\u09B2\u09A4\u09BE\u09A8\u09BE",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0996\u09C1\u09AC\u0987 \u09B8\u09AB\u099F \u09AC\u09CD\u09B0\u09BF\u09B8\u09B2 \u0986\u09B0 \u099A\u09AE\u09CE\u0995\u09BE\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF\u0964"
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
    "banglaName": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u0986\u09AE\u09A8\u09CD\u09A1 \u09AC\u09A1\u09BF \u09B2\u09CB\u09B6\u09A8",
    "category": "personalcare",
    "categoryBangla": "\u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 88,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0996\u09BE\u0981\u099F\u09BF \u09B6\u09BF\u09DF\u09BE \u09AC\u09BE\u099F\u09BE\u09B0, \u0995\u09BE\u09A0\u09AC\u09BE\u09A6\u09BE\u09AE\u09C7\u09B0 \u09A4\u09C7\u09B2 \u0993 \u0985\u09CD\u09AF\u09BE\u09B2\u09CB\u09AD\u09C7\u09B0\u09BE \u099C\u09C7\u09B2 \u09A6\u09BF\u09DF\u09C7 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A4\u09C1\u09A4 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AE\u09DF\u09C7\u09B6\u09CD\u099A\u09BE\u09B0\u09BE\u0987\u099C\u09BF\u0982 \u09AC\u09A1\u09BF \u09B2\u09CB\u09B6\u09A8\u0964 \u0995\u09CD\u09B7\u09A4\u09BF\u0995\u09B0 \u09AA\u09CD\u09AF\u09BE\u09B0\u09BE\u09AC\u09C7\u09A8 \u0993 \u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09BF\u09AE\u09C1\u0995\u09CD\u09A4 \u098F\u0987 \u09B2\u09CB\u09B6\u09A8 \u09B6\u09C1\u09B7\u09CD\u0995 \u09A4\u09CD\u09AC\u0995\u0995\u09C7 \u0995\u09B0\u09C7 \u0995\u09CB\u09AE\u09B2 \u0993 \u0989\u099C\u09CD\u099C\u09CD\u09AC\u09B2\u0964",
    "benefits": [
      "\u09AA\u09CD\u09AF\u09BE\u09B0\u09BE\u09AC\u09C7\u09A8, \u09B8\u09BE\u09B2\u09AB\u09C7\u099F \u0993 \u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u0995\u09C7\u09AE\u09BF\u0995\u09CD\u09AF\u09BE\u09B2 \u09AE\u09C1\u0995\u09CD\u09A4 \u09AB\u09B0\u09CD\u09AE\u09C1\u09B2\u09BE",
      "\u09E8\u09EA \u0998\u09A3\u09CD\u099F\u09BE \u0997\u09AD\u09C0\u09B0 \u09AE\u09DF\u09C7\u09B6\u09CD\u099A\u09BE\u09B0\u09BE\u0987\u099C\u09BF\u0982 \u0993 \u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u0996\u09B8\u0996\u09B8\u09C7 \u09AD\u09BE\u09AC \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7",
      "\u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8-\u0987 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF"
    ],
    "variants": [
      {
        "size": "\u09E8\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF \u09AC\u09CB\u09A4\u09B2",
        "price": 450,
        "originalPrice": 510,
        "stock": 35
      },
      {
        "size": "\u09EA\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF \u09AA\u09BE\u09AE\u09CD\u09AA \u09AC\u09CB\u09A4\u09B2",
        "price": 820,
        "originalPrice": 930,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "\u09AB\u09BE\u09B0\u099C\u09BE\u09A8\u09BE \u09B6\u09BE\u09B0\u09AE\u09BF\u09A8",
        "rating": 5,
        "date": "\u09E7 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u098F\u0995\u099F\u09C1\u0993 \u099A\u09BF\u099F\u099A\u09BF\u099F\u09C7 \u09A8\u09BE, \u09A4\u09CD\u09AC\u0995 \u09A8\u09B0\u09AE \u09B0\u09BE\u0996\u09C7\u0964"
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
    "banglaName": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09A8\u09BF\u09AE \u09B8\u09BE\u09AC\u09BE\u09A8",
    "category": "personalcare",
    "categoryBangla": "\u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 59,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0996\u09BE\u0981\u099F\u09BF \u09A8\u09BF\u09AE \u09A4\u09C7\u09B2, \u0995\u09BE\u0981\u099A\u09BE \u09B9\u09B2\u09C1\u09A6 \u0993 \u09A8\u09BE\u09B0\u0995\u09C7\u09B2 \u09A4\u09C7\u09B2 \u09A6\u09BF\u09DF\u09C7 \u0995\u09CB\u09B2\u09CD\u09A1-\u09AA\u09CD\u09B0\u09B8\u09C7\u09B8 \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF\u09A4\u09C7 \u09B9\u09BE\u09A4\u09C7 \u09A4\u09C8\u09B0\u09BF \u09AD\u09C7\u09B7\u099C \u09B8\u09BE\u09AC\u09BE\u09A8\u0964 \u09AC\u09CD\u09B0\u09A3, \u0998\u09BE\u09AE\u09BE\u099A\u09BF \u0993 \u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u0987\u09A8\u09AB\u09C7\u0995\u09B6\u09A8 \u09A6\u09C2\u09B0 \u0995\u09B0\u09A4\u09C7 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF\u09AC\u09CD\u09AF\u09BE\u0995\u099F\u09C7\u09B0\u09BF\u09AF\u09BC\u09BE\u09B2 \u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BE \u09A6\u09C7\u09DF\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u0995\u09C7\u09AE\u09BF\u0995\u09CD\u09AF\u09BE\u09B2\u09AE\u09C1\u0995\u09CD\u09A4 \u0995\u09CB\u09B2\u09CD\u09A1-\u09AA\u09CD\u09B0\u09B8\u09C7\u09B8 \u09B8\u09BE\u09AC\u09BE\u09A8",
      "\u09AC\u09CD\u09B0\u09A3 \u0993 \u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u09AC\u09CD\u09AF\u09BE\u0995\u099F\u09C7\u09B0\u09BF\u09AF\u09BC\u09BE\u09B2 \u0987\u09A8\u09AB\u09C7\u0995\u09B6\u09A8 \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7",
      "\u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u0986\u09B0\u09CD\u09A6\u09CD\u09B0\u09A4\u09BE \u09A7\u09B0\u09C7 \u09B0\u09C7\u0996\u09C7 \u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u0997\u09CD\u09B2\u09CB \u098F\u09A8\u09C7 \u09A6\u09C7\u09DF"
    ],
    "variants": [
      {
        "size": "\u09E7\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE \u09AC\u09BE\u09B0",
        "price": 150,
        "originalPrice": 170,
        "stock": 60
      },
      {
        "size": "\u09E9\u099F\u09BF\u09B0 \u0995\u09AE\u09CD\u09AC\u09CB \u09AA\u09CD\u09AF\u09BE\u0995",
        "price": 420,
        "originalPrice": 480,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6\u09C1\u09B2 \u09B9\u0995",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B8\u09BE\u09AC\u09BE\u09A8\u099F\u09BE \u09AE\u09C1\u0996\u09C7 \u09A6\u09BF\u09B2\u09C7 \u09A6\u09BE\u09B0\u09C1\u09A3 \u09AB\u09CD\u09B0\u09C7\u09B6 \u09B2\u09BE\u0997\u09C7\u0964"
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
    "banglaName": "\u0996\u09BE\u0981\u099F\u09BF \u0985\u09CD\u09AF\u09BE\u09B2\u09CB\u09AD\u09C7\u09B0\u09BE \u099C\u09C7\u09B2",
    "category": "personalcare",
    "categoryBangla": "\u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 77,
    "discountPercent": 12,
    "image": "../assets/products/care-aloevera-gel-23.jpg",
    "gallery": [
      "../assets/products/care-aloevera-gel-23.jpg"
    ],
    "description": "\u09A4\u09BE\u099C\u09BE \u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u0998\u09C3\u09A4\u0995\u09C1\u09AE\u09BE\u09B0\u09C0 \u09AA\u09BE\u09A4\u09BE \u09A5\u09C7\u0995\u09C7 \u09A8\u09BF\u09B7\u09CD\u0995\u09BE\u09B6\u09BF\u09A4 \u09EF\u09EF% \u09AA\u09BF\u0993\u09B0 \u0985\u09CD\u09AF\u09BE\u09B2\u09CB\u09AD\u09C7\u09B0\u09BE \u099C\u09C7\u09B2\u0964 \u09B0\u09CB\u09A6\u09AA\u09CB\u09DC\u09BE \u09A4\u09CD\u09AC\u0995 \u09B6\u09BE\u09A8\u09CD\u09A4 \u0995\u09B0\u09A4\u09C7 \u098F\u09AC\u0982 \u099A\u09C1\u09B2\u09C7\u09B0 \u0995\u09A8\u09CD\u09A1\u09BF\u09B6\u09A8\u09BF\u0982 \u0993 \u09A1\u09CD\u09AF\u09BE\u09A8\u09A1\u09CD\u09B0\u09BE\u09AB \u09A6\u09C2\u09B0 \u0995\u09B0\u09A4\u09C7 \u09A6\u09BE\u09B0\u09C1\u09A3 \u0989\u09AA\u09AF\u09CB\u0997\u09C0\u0964",
    "benefits": [
      "\u0985\u09CD\u09AF\u09BE\u09B2\u0995\u09CB\u09B9\u09B2 \u0993 \u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u09B0\u0999 \u09AE\u09C1\u0995\u09CD\u09A4 \u09EF\u09EF% \u09AA\u09BF\u0993\u09B0 \u099C\u09C7\u09B2",
      "\u09B8\u09BE\u09A8\u09AC\u09BE\u09B0\u09CD\u09A8 \u0993 \u09AC\u09CD\u09B0\u09A3 \u09A6\u09CD\u09B0\u09C1\u09A4 \u0989\u09AA\u09B6\u09AE \u0995\u09B0\u09C7",
      "\u099A\u09C1\u09B2 \u09B8\u09BF\u09B2\u09CD\u0995\u09BF \u0993 \u0996\u09C1\u09B6\u0995\u09BF\u09AE\u09C1\u0995\u09CD\u09A4 \u0995\u09B0\u09C7"
    ],
    "variants": [
      {
        "size": "\u09E8\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF \u099C\u09BE\u09B0",
        "price": 320,
        "originalPrice": 360,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "\u09B8\u09C1\u09AE\u09BE\u0987\u09DF\u09BE \u0986\u0995\u09CD\u09A4\u09BE\u09B0",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0996\u09C1\u09AC\u0987 \u09B8\u09CD\u09A8\u09BF\u0997\u09CD\u09A7 \u098F\u09AC\u0982 \u09A4\u09CD\u09AC\u0995\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09AE\u09BF\u09B6\u09C7 \u09AF\u09BE\u09DF\u0964"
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
    "banglaName": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u099A\u09BF\u09DF\u09BE \u09B8\u09BF\u09A1",
    "category": "superfood",
    "categoryBangla": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09B8\u09C1\u09AA\u09BE\u09B0\u09AB\u09C1\u09A1",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 88,
    "discountPercent": 14,
    "image": "../assets/products/chia-seed-organic-24.jpg",
    "gallery": [
      "../assets/products/chia-seed-organic-24.jpg"
    ],
    "description": "\u09AE\u09C7\u0995\u09CD\u09B8\u09BF\u0995\u09CB \u09A5\u09C7\u0995\u09C7 \u09B8\u0982\u0997\u09C3\u09B9\u09C0\u09A4 \u09B6\u09A4\u09AD\u09BE\u0997 \u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u099A\u09BF\u09DF\u09BE \u09B8\u09BF\u09A1\u0964 \u09AA\u09CD\u09B0\u099A\u09C1\u09B0 \u09AA\u09B0\u09BF\u09AE\u09BE\u09A3\u09C7 \u0993\u09AE\u09C7\u0997\u09BE-\u09E9 \u0993 \u09A1\u09BE\u09DF\u09C7\u099F\u09BE\u09B0\u09BF \u09AB\u09BE\u0987\u09AC\u09BE\u09B0 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u098F\u0987 \u09B8\u09C1\u09AA\u09BE\u09B0\u09AB\u09C1\u09A1 \u0993\u099C\u09A8 \u09A8\u09BF\u09DF\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3 \u098F\u09AC\u0982 \u09AC\u09A1\u09BF \u09A1\u09BF\u099F\u0995\u09CD\u09B8\u09C7 \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u099C\u09A8\u09AA\u09CD\u09B0\u09BF\u09DF\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u099A\u09C1\u09B0 \u09A1\u09BE\u09DF\u09C7\u099F\u09BE\u09B0\u09BF \u09AB\u09BE\u0987\u09AC\u09BE\u09B0 \u0993 \u0993\u09AE\u09C7\u0997\u09BE-\u09E9 \u09AB\u09CD\u09AF\u09BE\u099F\u09BF \u0985\u09CD\u09AF\u09BE\u09B8\u09BF\u09A1 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u09AA\u09C7\u099F\u09C7\u09B0 \u099A\u09B0\u09CD\u09AC\u09BF \u0995\u09AE\u09BE\u09A4\u09C7 \u0993 \u0993\u099C\u09A8 \u09A8\u09BF\u09DF\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3\u09C7 \u09B8\u09BE\u09B9\u09BE\u09AF\u09CD\u09AF \u0995\u09B0\u09C7",
      "\u09B0\u0995\u09CD\u09A4\u09C7 \u09B6\u09B0\u09CD\u0995\u09B0\u09BE\u09B0 \u09AE\u09BE\u09A4\u09CD\u09B0\u09BE \u0993 \u0995\u09CB\u09B2\u09C7\u09B8\u09CD\u099F\u09C7\u09B0\u09B2 \u09A8\u09BF\u09DF\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 280,
        "originalPrice": 320,
        "stock": 40
      },
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 520,
        "originalPrice": 600,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "\u09A8\u09C1\u09B8\u09B0\u09BE\u09A4 \u099C\u09BE\u09B9\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09A6\u09BE\u09A8\u09BE\u09A6\u09BE\u09A8\u09BE \u098F\u0995\u09A6\u09AE \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE\u0964"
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
    "name": "Organic Brown Flax Seeds (\u09A4\u09BF\u09B8\u09BF \u09AC\u09C0\u099C)",
    "banglaName": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09A4\u09BF\u09B8\u09BF \u09AC\u09C0\u099C",
    "category": "superfood",
    "categoryBangla": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09B8\u09C1\u09AA\u09BE\u09B0\u09AB\u09C1\u09A1",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 51,
    "discountPercent": 12,
    "image": "../assets/products/flax-seed-organic-25.jpg",
    "gallery": [
      "../assets/products/flax-seed-organic-25.jpg"
    ],
    "description": "\u0989\u099A\u09CD\u099A\u09AE\u09BE\u09A8\u09C7\u09B0 \u0985\u09AA\u09B0\u09BF\u09B6\u09CB\u09A7\u09BF\u09A4 \u09AC\u09CD\u09B0\u09BE\u0989\u09A8 \u09A4\u09BF\u09B8\u09BF \u09AC\u09C0\u099C\u0964 \u09B2\u09BF\u0997\u09A8\u09BE\u09A8 \u0993 \u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF\u0995\u09B0 \u09AB\u09BE\u0987\u09AC\u09BE\u09B0\u09C7 \u09AD\u09B0\u09AA\u09C1\u09B0 \u098F\u0987 \u09B8\u09C1\u09AA\u09BE\u09B0\u09AB\u09C1\u09A1 \u09B9\u09BE\u09B0\u09CD\u099F \u09AD\u09BE\u09B2\u09CB \u09B0\u09BE\u0996\u09A4\u09C7 \u098F\u09AC\u0982 \u09B9\u09B0\u09AE\u09CB\u09A8\u09C7\u09B0 \u09AD\u09BE\u09B0\u09B8\u09BE\u09AE\u09CD\u09AF \u09B0\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u09A4\u09C7 \u099A\u09BF\u0995\u09BF\u09CE\u09B8\u0995\u09A6\u09C7\u09B0 \u09AA\u09CD\u09B0\u09A5\u09AE \u09AA\u099B\u09A8\u09CD\u09A6\u0964",
    "benefits": [
      "\u0989\u099A\u09CD\u099A\u09AE\u09BE\u09A4\u09CD\u09B0\u09BE\u09B0 \u09A6\u09CD\u09B0\u09AC\u09A3\u09C0\u09AF\u09BC \u09AB\u09BE\u0987\u09AC\u09BE\u09B0 \u0993 \u0993\u09AE\u09C7\u0997\u09BE-\u09E9 \u09AF\u09C1\u0995\u09CD\u09A4",
      "\u09B9\u099C\u09AE\u09B6\u0995\u09CD\u09A4\u09BF \u09AC\u09C3\u09A6\u09CD\u09A7\u09BF \u0995\u09B0\u09C7 \u0993 \u0995\u09CB\u09B7\u09CD\u09A0\u0995\u09BE\u09A0\u09BF\u09A8\u09CD\u09AF \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7",
      "\u0989\u099A\u09CD\u099A \u09B0\u0995\u09CD\u09A4\u099A\u09BE\u09AA \u09A8\u09BF\u09DF\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3\u09C7 \u09B8\u09BE\u09B9\u09BE\u09AF\u09CD\u09AF \u0995\u09B0\u09C7"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 180,
        "originalPrice": 205,
        "stock": 45
      },
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 340,
        "originalPrice": 390,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "\u09AE\u09CB\u09B6\u09BE\u09B0\u09B0\u09AB \u09B9\u09CB\u09B8\u09C7\u09A8",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AA\u09B0\u09BF\u099A\u09CD\u099B\u09A8\u09CD\u09A8 \u09A6\u09BE\u09A8\u09BE, \u09AD\u09BE\u09B2\u09CB \u09AE\u09BE\u09A8\u09C7\u09B0 \u09A4\u09BF\u09B8\u09BF\u0964"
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
    "name": "Raw Shelled Pumpkin Seeds (\u0995\u09C1\u09AE\u09DC\u09BE\u09B0 \u09AC\u09C0\u099C)",
    "banglaName": "\u0996\u09CB\u09B8\u09BE\u099B\u09BE\u09DC\u09BE \u0995\u09C1\u09AE\u09DC\u09BE\u09B0 \u09AC\u09C0\u099C",
    "category": "superfood",
    "categoryBangla": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09B8\u09C1\u09AA\u09BE\u09B0\u09AB\u09C1\u09A1",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 64,
    "discountPercent": 15,
    "image": "../assets/products/pumpkin-seeds-26.jpg",
    "gallery": [
      "../assets/products/pumpkin-seeds-26.jpg"
    ],
    "description": "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u099C\u09BF\u0982\u0995 \u0993 \u09AE\u09CD\u09AF\u09BE\u0997\u09A8\u09C7\u09B8\u09BF\u09DF\u09BE\u09AE\u09C7 \u09AD\u09B0\u09AA\u09C1\u09B0 \u0996\u09CB\u09B8\u09BE\u099B\u09BE\u09DC\u09BE \u0995\u09BE\u0981\u099A\u09BE \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u0995\u09C1\u09AE\u09DC\u09BE\u09B0 \u09AC\u09C0\u099C\u0964 \u099F\u09C7\u09B8\u09CD\u099F\u09CB\u09B8\u09CD\u099F\u09C7\u09B0\u09A8 \u09B9\u09B0\u09AE\u09CB\u09A8 \u09AC\u09C3\u09A6\u09CD\u09A7\u09BF \u098F\u09AC\u0982 \u09AA\u09C1\u09B0\u09C1\u09B7\u09A6\u09C7\u09B0 \u09B8\u09BE\u09B0\u09CD\u09AC\u09BF\u0995 \u09AA\u09CD\u09B0\u09B8\u09CD\u099F\u09C7\u099F \u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF \u09AD\u09BE\u09B2\u09CB \u09B0\u09BE\u0996\u09A4\u09C7 \u098F\u099F\u09BF \u0985\u09A8\u09AC\u09A6\u09CD\u09AF\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u099C\u09BF\u0982\u0995\u09C7\u09B0 \u09B8\u09B0\u09CD\u09AC\u09CB\u09A4\u09CD\u09A4\u09AE \u0989\u09A6\u09CD\u09AD\u09BF\u099C\u09CD\u099C \u0989\u09CE\u09B8",
      "\u09AA\u09CD\u09B0\u09B8\u09CD\u099F\u09C7\u099F \u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF \u0993 \u0998\u09C1\u09AE\u09C7\u09B0 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AC\u09C3\u09A6\u09CD\u09A7\u09BF \u0995\u09B0\u09C7",
      "\u0987\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF \u09AC\u09C1\u09B8\u09CD\u099F\u09BE\u09B0 \u09B9\u09BF\u09B8\u09C7\u09AC\u09C7 \u0995\u09BE\u099C \u0995\u09B0\u09C7"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 320,
        "originalPrice": 375,
        "stock": 35
      },
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 620,
        "originalPrice": 720,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "\u09AE\u09BE\u09B9\u09AC\u09C1\u09AC \u099C\u09BE\u09AE\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B0\u09CB\u09B8\u09CD\u099F \u0995\u09B0\u09C7 \u0996\u09C7\u09A4\u09C7 \u09A6\u09BE\u09B0\u09C1\u09A3 \u09AE\u099C\u09BE\u0964"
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
    "name": "Raw Shelled Sunflower Seeds (\u09B8\u09C2\u09B0\u09CD\u09AF\u09AE\u09C1\u0996\u09C0 \u09AC\u09C0\u099C)",
    "banglaName": "\u09B8\u09C2\u09B0\u09CD\u09AF\u09AE\u09C1\u0996\u09C0 \u09AB\u09C1\u09B2\u09C7\u09B0 \u09AC\u09C0\u099C",
    "category": "superfood",
    "categoryBangla": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09B8\u09C1\u09AA\u09BE\u09B0\u09AB\u09C1\u09A1",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 48,
    "discountPercent": 10,
    "image": "../assets/products/sunflower-seeds-27.jpg",
    "gallery": [
      "../assets/products/sunflower-seeds-27.jpg"
    ],
    "description": "\u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8-\u0987 \u0993 \u09B8\u09C7\u09B2\u09C7\u09A8\u09BF\u09AF\u09BC\u09BE\u09AE \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u0996\u09CB\u09B8\u09BE\u099B\u09BE\u09DC\u09BE \u09B8\u09C2\u09B0\u09CD\u09AF\u09AE\u09C1\u0996\u09C0 \u09AC\u09C0\u099C\u0964 \u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u09AE\u09B8\u09C3\u09A3\u09A4\u09BE \u09AB\u09BF\u09B0\u09BF\u09DF\u09C7 \u0986\u09A8\u09A4\u09C7 \u098F\u09AC\u0982 \u0995\u09CD\u09B7\u09A4\u09BF\u0995\u09B0 \u09AB\u09CD\u09B0\u09BF \u09B0\u200D\u09CD\u09AF\u09BE\u09A1\u09BF\u0995\u09C7\u09B2 \u09A6\u09C2\u09B0 \u0995\u09B0\u09A4\u09C7 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8 \u09B8\u09BE\u09B2\u09BE\u09A6\u09C7 \u09AC\u09BE \u09A8\u09BE\u09B8\u09CD\u09A4\u09BE\u09DF \u09B8\u09C7\u09B0\u09BE\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u099A\u09C1\u09B0 \u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8-\u0987 \u0993 \u09B8\u09C7\u09B2\u09C7\u09A8\u09BF\u09AF\u09BC\u09BE\u09AE \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u09A4\u09BE\u09B0\u09C1\u09A3\u09CD\u09AF \u09A7\u09B0\u09C7 \u09B0\u09BE\u0996\u09C7 \u0993 \u09AC\u09BE\u09B0\u09CD\u09A7\u0995\u09CD\u09AF \u0995\u09AE\u09BE\u09DF",
      "\u09B9\u09C3\u09A6\u09AF\u09A8\u09CD\u09A4\u09CD\u09B0\u09C7\u09B0 \u09B0\u0995\u09CD\u09A4\u09A8\u09BE\u09B2\u09C0 \u09A8\u09AE\u09A8\u09C0\u09AF\u09BC \u09B0\u09BE\u0996\u09C7"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 210,
        "originalPrice": 235,
        "stock": 40
      },
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 390,
        "originalPrice": 440,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "\u0986\u09B0\u09BF\u09AB\u09BE \u0986\u0995\u09CD\u09A4\u09BE\u09B0",
        "rating": 5,
        "date": "\u09EC \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0996\u09C1\u09AC\u0987 \u09AE\u09C1\u099A\u09AE\u09C1\u099A\u09C7 \u098F\u09AC\u0982 \u099F\u09C7\u09B8\u09CD\u099F \u09AD\u09BE\u09B2\u09CB\u0964"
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
    "banglaName": "\u09AE\u09A6\u09BF\u09A8\u09BE\u09B0 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0986\u099C\u0993\u09DF\u09BE \u0996\u09C7\u099C\u09C1\u09B0",
    "category": "nuts",
    "categoryBangla": "\u09AC\u09BE\u09A6\u09BE\u09AE \u0993 \u09A1\u09CD\u09B0\u09BE\u0987 \u09AB\u09CD\u09B0\u09C1\u099F\u09B8",
    "isBestSeller": false,
    "rating": 5,
    "reviewsCount": 95,
    "discountPercent": 15,
    "image": "../assets/products/dates-ajwa-madinah-28.jpg",
    "gallery": [
      "../assets/products/dates-ajwa-madinah-28.jpg"
    ],
    "description": "\u09AA\u09AC\u09BF\u09A4\u09CD\u09B0 \u09AE\u09A6\u09BF\u09A8\u09BE \u09AE\u09C1\u09A8\u09BE\u0993\u09DF\u09BE\u09B0\u09BE \u09A5\u09C7\u0995\u09C7 \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u09B8\u0982\u0997\u09C3\u09B9\u09C0\u09A4 \u09B8\u09C7\u09B0\u09BE \u09AE\u09BE\u09A8\u09C7\u09B0 \u099C\u09C7\u09A8\u09C1\u0987\u09A8 \u0986\u099C\u0993\u09DF\u09BE \u0996\u09C7\u099C\u09C1\u09B0\u0964 \u09A8\u09B0\u09AE \u0993 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u09B8\u09CD\u09AC\u09BE\u09A6\u09C7\u09B0 \u098F\u0987 \u0996\u09C7\u099C\u09C1\u09B0 \u09B9\u09C3\u09A6\u09AF\u09A8\u09CD\u09A4\u09CD\u09B0\u09C7\u09B0 \u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BE \u0993 \u09AC\u09B0\u0995\u09A4\u09AE\u09DF \u09B8\u09C1\u09A8\u09CD\u09A8\u09BE\u09B9 \u09B9\u09BF\u09B8\u09C7\u09AC\u09C7 \u0985\u09A4\u09C1\u09B2\u09A8\u09C0\u09DF\u0964",
    "benefits": [
      "\u09AE\u09A6\u09BF\u09A8\u09BE \u09B6\u09B0\u09BF\u09AB\u09C7\u09B0 \u0986\u09B8\u09B2 \u09AC\u09DC \u09B8\u09BE\u0987\u099C\u09C7\u09B0 \u09AB\u09CD\u09B0\u09C7\u09B6 \u0986\u099C\u0993\u09DF\u09BE \u0996\u09C7\u099C\u09C1\u09B0",
      "\u09B9\u09C3\u09A6\u09B0\u09CB\u0997 \u0993 \u09B0\u0995\u09CD\u09A4\u09A8\u09BE\u09B2\u09C0\u09B0 \u09AC\u09CD\u09B2\u0995\u09C7\u099C \u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7\u09C7 \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u0995\u09BE\u09B0\u09CD\u09AF\u0995\u09B0\u09C0",
      "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AB\u09CD\u09B0\u09C1\u0995\u09CD\u099F\u09CB\u099C \u09AF\u09BE \u09B8\u09BE\u09B0\u09BE\u09A6\u09BF\u09A8\u09C7\u09B0 \u098F\u09A8\u09BE\u09B0\u09CD\u099C\u09BF \u09AC\u099C\u09BE\u09DF \u09B0\u09BE\u0996\u09C7"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 850,
        "originalPrice": 1e3,
        "stock": 35
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1650,
        "originalPrice": 1950,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "\u09B9\u09BE\u09AB\u09C7\u099C \u099C\u09C1\u09AC\u09BE\u09DF\u09C7\u09B0",
        "rating": 5,
        "date": "\u09E7 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0996\u09C7\u099C\u09C1\u09B0\u0997\u09C1\u09B2\u09CB \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u09A8\u09B0\u09AE \u0993 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF\u0964"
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
    "banglaName": "\u0996\u09BE\u0981\u099F\u09BF \u09B9\u09B2\u09C1\u09A6 \u0993 \u09AE\u09B0\u09BF\u099A \u0997\u09C1\u0981\u09DC\u09BE",
    "category": "spices",
    "categoryBangla": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09AE\u09B8\u09B2\u09BE",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 65,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B0\u0982 \u0993 \u0995\u09C7\u09AE\u09BF\u0995\u09CD\u09AF\u09BE\u09B2\u09AE\u09C1\u0995\u09CD\u09A4 \u09A6\u09C7\u09B6\u09BF \u0995\u09BE\u0981\u099A\u09BE \u09B9\u09B2\u09C1\u09A6 \u0993 \u09B2\u09BE\u09B2 \u09AE\u09B0\u09BF\u099A \u09B0\u09CB\u09A6\u09C7 \u09B6\u09C1\u0995\u09BF\u09DF\u09C7 \u09AA\u09B0\u09BF\u099A\u09CD\u099B\u09A8\u09CD\u09A8\u09AD\u09BE\u09AC\u09C7 \u09AD\u09BE\u0999\u09BE\u09A8\u09CB \u0996\u09BE\u0981\u099F\u09BF \u0997\u09C1\u0981\u09DC\u09BE \u09AE\u09B8\u09B2\u09BE\u0964 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u09DF \u0986\u09A8\u09C7 \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09B0\u0982 \u0993 \u0998\u09CD\u09B0\u09BE\u09A3\u0964",
    "benefits": [
      "\u0995\u09CB\u09A8\u09CB \u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u09B0\u0982 \u09AC\u09BE \u09AD\u09C7\u099C\u09BE\u09B2 \u09AA\u09CD\u09B0\u09BF\u099C\u09BE\u09B0\u09AD\u09C7\u099F\u09BF\u09AD \u09A8\u09C7\u0987",
      "\u0995\u09BE\u09B0\u0995\u09BF\u0989\u09AE\u09BF\u09A8 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09B9\u09B2\u09C1\u09A6 \u0997\u09C1\u0981\u09DC\u09BE",
      "\u09A6\u09C7\u09B6\u09BF \u099D\u09BE\u09B2 \u0993 \u0986\u09B8\u09B2 \u0998\u09CD\u09B0\u09BE\u09A3\u09C7 \u09AD\u09B0\u09AA\u09C1\u09B0 \u09AE\u09B0\u09BF\u099A \u0997\u09C1\u0981\u09DC\u09BE"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 320,
        "originalPrice": 360,
        "stock": 35
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 620,
        "originalPrice": 700,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "\u09B0\u09CB\u0995\u09C7\u09DF\u09BE \u0996\u09BE\u09A4\u09C1\u09A8",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09BE\u099C\u09BE\u09B0\u09C7\u09B0 \u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099F \u09AE\u09B8\u09B2\u09BE\u09B0 \u099A\u09C7\u09DF\u09C7 \u0985\u09A8\u09C7\u0995 \u09AD\u09BE\u09B2\u09CB\u0964"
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
    "banglaName": "\u099C\u09BF\u09B0\u09BE\u09B0 \u0997\u09C1\u0981\u09DC\u09BE \u0993 \u09A7\u09A8\u09BF\u09DF\u09BE \u0997\u09C1\u0981\u09DC\u09BE",
    "category": "spices",
    "categoryBangla": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09AE\u09B8\u09B2\u09BE",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 49,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AC\u09BE\u099B\u09BE\u0987\u0995\u09C3\u09A4 \u0986\u09B8\u09CD\u09A4 \u099C\u09BF\u09B0\u09BE \u0993 \u09A7\u09A8\u09BF\u09DF\u09BE \u09A7\u09C1\u09DF\u09C7 \u09B0\u09CB\u09A6\u09C7 \u09B6\u09C1\u0995\u09BF\u09DF\u09C7 \u09B9\u09BE\u09B2\u0995\u09BE \u09AD\u09C7\u099C\u09C7 \u09AD\u09BE\u0999\u09BE\u09A8\u09CB \u09B8\u09C1\u09AC\u09BE\u09B8\u09BF\u09A4 \u0997\u09C1\u0981\u09DC\u09BE \u09AE\u09B8\u09B2\u09BE\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u09DF \u0986\u09A8\u09C7 \u099C\u09BF\u09AD\u09C7 \u099C\u09B2 \u0986\u09A8\u09BE \u09A6\u09C7\u09B6\u09BF \u09A4\u09B0\u0995\u09BE\u09B0\u09BF\u09B0 \u09B8\u09C1\u0998\u09CD\u09B0\u09BE\u09A3\u0964",
    "benefits": [
      "\u09A7\u09C1\u09B2\u09CB\u09AC\u09BE\u09B2\u09BF \u0993 \u09AD\u09C7\u099C\u09BE\u09B2\u09AE\u09C1\u0995\u09CD\u09A4 \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u09AC\u09C0\u099C \u09A5\u09C7\u0995\u09C7 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A4\u09C1\u09A4",
      "\u09B9\u09BE\u09B2\u0995\u09BE \u09B0\u09CB\u09B8\u09CD\u099F\u09C7\u09A1 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u0997\u09A8\u09CD\u09A7 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u09DF \u0985\u09A8\u09A8\u09CD\u09AF \u09B8\u09CD\u09AC\u09BE\u09A6 \u09A6\u09C7\u09DF",
      "\u09B9\u099C\u09AE\u09C7 \u09B8\u09B9\u09BE\u09DF\u09A4\u09BE \u0995\u09B0\u09C7"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE \u099C\u09BF\u09B0\u09BE + \u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE \u09A7\u09A8\u09BF\u09DF\u09BE",
        "price": 340,
        "originalPrice": 380,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "\u09B6\u09BE\u09B9\u09C0\u09A8 \u0986\u09B2\u09AE",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0998\u09BF\u09DF\u09C7 \u09AD\u09BE\u099C\u09BE\u09B0 \u099A\u09AE\u09CE\u0995\u09BE\u09B0 \u0998\u09CD\u09B0\u09BE\u09A3 \u0986\u09B8\u09C7\u0964"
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
    "banglaName": "\u09B6\u09CD\u09B0\u09C0\u09AE\u0999\u09CD\u0997\u09B2\u09C7\u09B0 \u0997\u09CD\u09B0\u09BF\u09A8 \u099F\u09BF",
    "category": "spices",
    "categoryBangla": "\u09AD\u09C7\u09B7\u099C \u0993 \u0997\u09CD\u09B0\u09BF\u09A8 \u099F\u09BF",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 52,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B6\u09CD\u09B0\u09C0\u09AE\u0999\u09CD\u0997\u09B2\u09C7\u09B0 \u09AE\u09A8\u09CB\u09B0\u09AE \u09AA\u09BE\u09B9\u09BE\u09DC\u09BF \u09AC\u09BE\u0997\u09BE\u09A8 \u09A5\u09C7\u0995\u09C7 \u09AC\u09BE\u099B\u09BE\u0987\u0995\u09C3\u09A4 \u0995\u099A\u09BF \u09A6\u09C1\u099F\u09BF \u09AA\u09BE\u09A4\u09BE \u0993 \u098F\u0995\u099F\u09BF \u0995\u09C1\u0981\u09DC\u09BF \u09A5\u09C7\u0995\u09C7 \u09AA\u09CD\u09B0\u0995\u09CD\u09B0\u09BF\u09DF\u09BE\u099C\u09BE\u09A4 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u0997\u09CD\u09B0\u09BF\u09A8 \u099F\u09BF\u0964 \u0993\u099C\u09A8 \u0995\u09AE\u09BE\u09A8\u09CB \u098F\u09AC\u0982 \u09AE\u09C7\u099F\u09BE\u09AC\u09B2\u09BF\u099C\u09AE \u09AC\u09C1\u09B8\u09CD\u099F\u09C7 \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u0995\u09BE\u09B0\u09CD\u09AF\u0995\u09B0\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u099A\u09C1\u09B0 \u0995\u09CD\u09AF\u09BE\u099F\u09C7\u099A\u09BF\u09A8 \u0993 \u09B6\u0995\u09CD\u09A4\u09BF\u09B6\u09BE\u09B2\u09C0 \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF\u0985\u0995\u09CD\u09B8\u09BF\u09A1\u09C7\u09A8\u09CD\u099F \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u09B6\u09B0\u09C0\u09B0\u09C7\u09B0 \u099A\u09B0\u09CD\u09AC\u09BF \u09AC\u09BE\u09B0\u09CD\u09A8 \u0995\u09B0\u09A4\u09C7 \u0993 \u09AE\u09C7\u099F\u09BE\u09AC\u09B2\u09BF\u099C\u09AE \u09AC\u09BE\u09DC\u09BE\u09A4\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995",
      "\u09B9\u09C3\u09A6\u09AF\u09A8\u09CD\u09A4\u09CD\u09B0 \u09AD\u09BE\u09B2\u09CB \u09B0\u09BE\u0996\u09C7 \u0993 \u09AE\u09BE\u09A8\u09B8\u09BF\u0995 \u09AA\u09CD\u09B0\u09B6\u09BE\u09A8\u09CD\u09A4\u09BF \u09A6\u09C7\u09DF"
    ],
    "variants": [
      {
        "size": "\u09E7\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 240,
        "originalPrice": 270,
        "stock": 45
      },
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 540,
        "originalPrice": 600,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "\u09A4\u09BE\u09A8\u09AD\u09C0\u09B0 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "date": "\u09EC \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09A6\u09BE\u09B0\u09C1\u09A3 \u09B8\u09A4\u09C7\u099C \u0998\u09CD\u09B0\u09BE\u09A3\u0964"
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
    "banglaName": "\u09B8\u09BF\u09B2\u09C7\u099F\u09C7\u09B0 \u09AE\u09B8\u09B2\u09BE \u099A\u09BE \u09AA\u09BE\u09A4\u09BE",
    "category": "spices",
    "categoryBangla": "\u09AD\u09C7\u09B7\u099C \u0993 \u0997\u09CD\u09B0\u09BF\u09A8 \u099F\u09BF",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 83,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B8\u09BF\u09B2\u09C7\u099F\u09C7\u09B0 \u099A\u09BE \u09AC\u09BE\u0997\u09BE\u09A8\u09C7\u09B0 \u09B8\u09C7\u09B0\u09BE \u09A6\u09BE\u09A8\u09BE\u09A6\u09BE\u09B0 \u09B8\u09BF\u099F\u09BF\u09B8\u09BF \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u099F\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u098F\u09B2\u09BE\u099A, \u09A6\u09BE\u09B0\u09C1\u099A\u09BF\u09A8\u09BF, \u09B2\u09AC\u0999\u09CD\u0997 \u0993 \u0986\u09A6\u09BE\u09B0 \u09B8\u0982\u09AE\u09BF\u09B6\u09CD\u09B0\u09A3\u09C7 \u09A4\u09C8\u09B0\u09BF \u09B0\u09BE\u099C\u0995\u09C0\u09AF\u09BC \u09AE\u09B8\u09B2\u09BE \u099A\u09BE\u0964 \u0995\u09CD\u09B2\u09BE\u09A8\u09CD\u09A4\u09BF \u09A8\u09BF\u09AE\u09C7\u09B7\u09C7\u0987 \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7 \u09AE\u09A8\u09C7 \u098F\u09A8\u09C7 \u09A6\u09C7\u09DF \u09AB\u09C1\u09B0\u09AB\u09C1\u09B0\u09C7 \u099A\u09BE\u0999\u09CD\u0997\u09BE\u09AD\u09BE\u09AC\u0964",
    "benefits": [
      "\u0995\u09DC\u09BE \u09B2\u09BF\u0995\u09BE\u09B0 \u0993 \u09AE\u09A8\u09AE\u09BE\u09A4\u09BE\u09A8\u09CB \u098F\u09B2\u09BE\u099A-\u09B2\u09AC\u0999\u09CD\u0997\u09C7\u09B0 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09B8\u09C1\u09AC\u09BE\u09B8",
      "\u0995\u09CD\u09B2\u09BE\u09A8\u09CD\u09A4\u09BF \u0993 \u09AE\u09BE\u09A8\u09B8\u09BF\u0995 \u0985\u09AC\u09B8\u09BE\u09A6 \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7 \u098F\u09A8\u09BE\u09B0\u09CD\u099C\u09BF \u0986\u09A8\u09C7",
      "\u0997\u09B2\u09BE\u09B0 \u0996\u09C1\u09B8\u0996\u09C1\u09B8 \u0993 \u09A0\u09BE\u09A8\u09CD\u09A1\u09BE\u09DF \u09A6\u09BE\u09B0\u09C1\u09A3 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 220,
        "originalPrice": 245,
        "stock": 50
      },
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 410,
        "originalPrice": 460,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B8\u09BF\u09B2\u09C7\u099F\u09C7\u09B0 \u099A\u09BE\u09DF\u09C7\u09B0 \u0986\u09B8\u09B2 \u09B8\u09CD\u09AC\u09BE\u09A6! \u09B2\u09BF\u0995\u09BE\u09B0 \u0985\u09A8\u09C7\u0995 \u0995\u09DC\u09BE\u0964"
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
    "banglaName": "\u09B8\u099C\u09BF\u09A8\u09BE \u09AA\u09BE\u09A4\u09BE \u0997\u09C1\u0981\u09DC\u09BE (\u09AE\u09B0\u09BF\u0999\u09CD\u0997\u09BE)",
    "category": "superfood",
    "categoryBangla": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09B8\u09C1\u09AA\u09BE\u09B0\u09AB\u09C1\u09A1",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 57,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1582793988951-9aed5509eb97?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1582793988951-9aed5509eb97?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0995\u099A\u09BF \u09B8\u099C\u09BF\u09A8\u09BE \u09AA\u09BE\u09A4\u09BE \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u0995\u09B0\u09C7 \u09A7\u09C1\u09DF\u09C7 \u099B\u09BE\u09DF\u09BE\u09DF \u09B6\u09C1\u0995\u09BF\u09DF\u09C7 \u09A4\u09C8\u09B0\u09BF \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u09B0 \u09AE\u09B9\u09BE\u09A7\u09A8 \u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09AE\u09B0\u09BF\u0999\u09CD\u0997\u09BE \u09AA\u09BE\u0989\u09A1\u09BE\u09B0\u0964 \u098F\u09A4\u09C7 \u0995\u09AE\u09B2\u09BE\u09B0 \u099A\u09C7\u09DF\u09C7 \u09ED \u0997\u09C1\u09A3 \u09AC\u09C7\u09B6\u09BF \u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8 \u09B8\u09BF \u098F\u09AC\u0982 \u09A6\u09C1\u09A7\u09C7\u09B0 \u099A\u09C7\u09DF\u09C7 \u09EA \u0997\u09C1\u09A3 \u09AC\u09C7\u09B6\u09BF \u0995\u09CD\u09AF\u09BE\u09B2\u09B8\u09BF\u09DF\u09BE\u09AE \u09B0\u09DF\u09C7\u099B\u09C7\u0964",
    "benefits": [
      "\u09EF\u09E8\u099F\u09BF\u09B0\u0993 \u09AC\u09C7\u09B6\u09BF \u09AA\u09C1\u09B7\u09CD\u099F\u09BF \u0989\u09AA\u09BE\u09A6\u09BE\u09A8 \u0993 \u09EA\u09EC\u099F\u09BF \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF\u0985\u0995\u09CD\u09B8\u09BF\u09A1\u09C7\u09A8\u09CD\u099F \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u09A1\u09BE\u09DF\u09BE\u09AC\u09C7\u099F\u09BF\u09B8 \u09A8\u09BF\u09DF\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3 \u0993 \u0989\u099A\u09CD\u099A \u09B0\u0995\u09CD\u09A4\u099A\u09BE\u09AA \u0995\u09AE\u09BE\u09A4\u09C7 \u09B8\u09BE\u09B9\u09BE\u09AF\u09CD\u09AF \u0995\u09B0\u09C7",
      "\u09B6\u09BE\u09B0\u09C0\u09B0\u09BF\u0995 \u09A6\u09C1\u09B0\u09CD\u09AC\u09B2\u09A4\u09BE \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7 \u0993 \u09B0\u09CB\u0997 \u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7 \u0995\u09CD\u09B7\u09AE\u09A4\u09BE \u09AC\u09B9\u09C1\u0997\u09C1\u09A3 \u09AC\u09BE\u09DC\u09BE\u09DF"
    ],
    "variants": [
      {
        "size": "\u09E7\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 180,
        "originalPrice": 205,
        "stock": 40
      },
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 380,
        "originalPrice": 430,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "\u0986\u09AC\u09CD\u09A6\u09C1\u09B2\u09CD\u09B2\u09BE\u09B9 \u0986\u09B2 \u09A8\u09CB\u09AE\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E7 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B8\u0995\u09BE\u09B2\u09C7 \u09B9\u09BE\u09B2\u0995\u09BE \u0997\u09B0\u09AE \u09AA\u09BE\u09A8\u09BF\u09A4\u09C7 \u09AE\u09BF\u09B6\u09BF\u09DF\u09C7 \u0996\u09BE\u0987, \u09B8\u09BE\u09B0\u09BE\u09A6\u09BF\u09A8 \u0985\u09A8\u09C7\u0995 \u098F\u09A8\u09BE\u09B0\u09CD\u099C\u09BF \u09AA\u09BE\u0987\u0964"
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
    "banglaName": "\u09B8\u09C1\u09A8\u09CD\u09A6\u09B0\u09AC\u09A8\u09C7\u09B0 \u099A\u09BE\u0995\u09B8\u09B9 \u09AE\u09A7\u09C1",
    "category": "honey",
    "categoryBangla": "\u09AE\u09A7\u09C1 \u0993 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF",
    "isBestSeller": false,
    "rating": 5,
    "reviewsCount": 43,
    "discountPercent": 15,
    "image": "../assets/products/honey-comb-wild-34.jpg",
    "gallery": [
      "../assets/products/honey-comb-wild-34.jpg"
    ],
    "description": "\u09AE\u09CC\u09AE\u09BE\u099B\u09BF\u09B0 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u099A\u09BE\u0995\u09C7\u09B0 \u09AE\u09CB\u09AE\u09B8\u09B9 \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09BF\u09A4 \u0985\u09AA\u09B0\u09BF\u09B6\u09CB\u09A7\u09BF\u09A4 \u0995\u09BE\u0981\u099A\u09BE \u09AE\u09A7\u09C1\u0964 \u09AE\u09CB\u09AE \u099A\u09BF\u09AC\u09BF\u09DF\u09C7 \u09B0\u09B8 \u0986\u09B8\u09CD\u09AC\u09BE\u09A6\u09A8 \u0995\u09B0\u09BE\u09B0 \u09B0\u09BE\u099C\u0995\u09C0\u09AF\u09BC \u09A4\u09C3\u09AA\u09CD\u09A4\u09BF \u098F\u09AC\u0982 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AE\u09CC\u09AE\u09BE\u099B\u09BF\u09B0 \u09AC\u09BF\u09B7, \u09AA\u09CD\u09B0\u09CB\u09AA\u09CB\u09B2\u09BF\u09B8 \u0993 \u09AA\u09CB\u09B2\u09C7\u09A8\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u0989\u09AA\u0995\u09BE\u09B0\u09BF\u09A4\u09BE\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0985\u09AA\u09B0\u09BF\u09B6\u09CB\u09A7\u09BF\u09A4 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u099A\u09BE\u0995\u09C7\u09B0 \u099F\u09C1\u0995\u09B0\u09CB\u09B8\u09B9 \u0986\u09B8\u09B2 \u09AE\u09A7\u09C1",
      "\u0985\u09CD\u09AF\u09BE\u09B2\u09BE\u09B0\u09CD\u099C\u09BF \u0993 \u09B6\u09CD\u09AC\u09BE\u09B8\u09A8\u09BE\u09B2\u09C0\u09B0 \u09AA\u09CD\u09B0\u09A6\u09BE\u09B9 \u09A6\u09C2\u09B0 \u0995\u09B0\u09A4\u09C7 \u09AC\u09BF\u09B6\u09C7\u09B7 \u0995\u09BE\u09B0\u09CD\u09AF\u0995\u09B0",
      "\u09AA\u09CD\u09B0\u09CB\u09AA\u09CB\u09B2\u09BF\u09B8 \u0993 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8 \u098F\u09A8\u099C\u09BE\u0987\u09AE \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE \u099C\u09BE\u09B0",
        "price": 850,
        "originalPrice": 1e3,
        "stock": 20
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF \u099C\u09BE\u09B0",
        "price": 1650,
        "originalPrice": 1950,
        "stock": 12
      }
    ],
    "reviews": [
      {
        "name": "\u09B8\u09CB\u09B9\u09C7\u09B2 \u09B0\u09BE\u09A8\u09BE",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u099A\u09BE\u0995\u09C7\u09B0 \u09AE\u09CB\u09AE \u099A\u09BF\u09AC\u09BF\u09DF\u09C7 \u0996\u09BE\u0993\u09DF\u09BE\u09B0 \u09AB\u09BF\u09B2\u099F\u09BE\u0987 \u0986\u09B2\u09BE\u09A6\u09BE! \u09A6\u09BE\u09B0\u09C1\u09A3 \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2\u0964"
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
    "banglaName": "\u0996\u09BE\u0981\u099F\u09BF \u09B9\u09BF\u09AE\u09BE\u09B2\u09DF\u09BE\u09A8 \u09AA\u09BF\u0982\u0995 \u09B8\u09B2\u09CD\u099F",
    "category": "spices",
    "categoryBangla": "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AE\u09B8\u09B2\u09BE \u0993 \u09B2\u09AC\u09A3",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 65,
    "discountPercent": 10,
    "image": "../assets/products/salt-himalayan-pink-35.jpg",
    "gallery": [
      "../assets/products/salt-himalayan-pink-35.jpg"
    ],
    "description": "\u09B9\u09BF\u09AE\u09BE\u09B2\u09DF \u09AA\u09B0\u09CD\u09AC\u09A4\u09C7\u09B0 \u09AA\u09CD\u09B0\u09BE\u099A\u09C0\u09A8 \u0996\u09A8\u09BF \u09A5\u09C7\u0995\u09C7 \u0989\u09A4\u09CD\u09A4\u09CB\u09B2\u09BF\u09A4 \u09EE\u09EA\u099F\u09BF\u09B0\u0993 \u09AC\u09C7\u09B6\u09BF \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0996\u09A8\u09BF\u099C \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u0996\u09BE\u0981\u099F\u09BF \u09AA\u09BF\u0982\u0995 \u09B8\u09B2\u09CD\u099F\u0964 \u098F\u099F\u09BF \u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u099F\u09C7\u09AC\u09BF\u09B2 \u09B2\u09AC\u09A3\u09C7\u09B0 \u0995\u09CD\u09B7\u09A4\u09BF\u0995\u09B0 \u09AA\u09CD\u09B0\u09AD\u09BE\u09AC\u09AE\u09C1\u0995\u09CD\u09A4 \u098F\u09AC\u0982 \u09B0\u0995\u09CD\u09A4\u099A\u09BE\u09AA \u0993 \u0987\u09B2\u09C7\u0995\u09CD\u099F\u09CD\u09B0\u09CB\u09B2\u09BE\u0987\u099F \u09A8\u09BF\u09DF\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995\u0964",
    "benefits": [
      "\u09EE\u09EA\u099F\u09BF \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u099F\u09CD\u09B0\u09C7\u09B8 \u09AE\u09BF\u09A8\u09BE\u09B0\u09C7\u09B2\u09B8\u09C7 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u09B6\u09B0\u09C0\u09B0\u09C7\u09B0 \u09AA\u09BF\u098F\u0987\u099A \u09B2\u09C7\u09AD\u09C7\u09B2 \u098F\u09AC\u0982 \u09B0\u0995\u09CD\u09A4\u099A\u09BE\u09AA\u09C7\u09B0 \u09AD\u09BE\u09B0\u09B8\u09BE\u09AE\u09CD\u09AF \u09AC\u099C\u09BE\u09DF \u09B0\u09BE\u0996\u09C7",
      "\u099F\u0995\u09CD\u09B8\u09BF\u09A8\u09AE\u09C1\u0995\u09CD\u09A4 \u0993 \u0995\u09CD\u09B7\u09A4\u09BF\u0995\u09B0 \u09B0\u09BF\u09AB\u09BE\u0987\u09A8\u09BF\u0982 \u0995\u09C7\u09AE\u09BF\u0995\u09CD\u09AF\u09BE\u09B2 \u099B\u09BE\u09DC\u09BE \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09B2\u09AC\u09A3"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 150,
        "originalPrice": 170,
        "stock": 60
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 280,
        "originalPrice": 320,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "\u09A8\u09BE\u09B8\u09B0\u09BF\u09A8 \u09B8\u09C1\u09B2\u09A4\u09BE\u09A8\u09BE",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u09DF \u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u09B2\u09AC\u09A3\u09C7\u09B0 \u09AC\u09A6\u09B2\u09C7 \u09AA\u09BF\u0982\u0995 \u09B8\u09B2\u09CD\u099F \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u099B\u09BF, \u09B8\u09CD\u09AC\u09BE\u09A6 \u0996\u09C1\u09AC \u09AD\u09BE\u09B2\u09CB\u0964"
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
    "banglaName": "\u09B8\u09CC\u09A6\u09BF \u09AE\u09BE\u09AC\u09B0\u09C1\u09AE \u0996\u09C7\u099C\u09C1\u09B0",
    "category": "nuts",
    "categoryBangla": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0996\u09C7\u099C\u09C1\u09B0 \u0993 \u09AC\u09BE\u09A6\u09BE\u09AE",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 88,
    "discountPercent": 12,
    "image": "../assets/products/dates-mabroom-saudi-36.jpg",
    "gallery": [
      "../assets/products/dates-mabroom-saudi-36.jpg"
    ],
    "description": "\u09B8\u09CC\u09A6\u09BF \u0986\u09B0\u09AC\u09C7\u09B0 \u09AE\u09A6\u09BF\u09A8\u09BE \u09AE\u09CB\u09A8\u09BE\u0993\u09DF\u09BE\u09B0\u09BE \u09A5\u09C7\u0995\u09C7 \u09B8\u0982\u0997\u09C3\u09B9\u09C0\u09A4 \u09B2\u09AE\u09CD\u09AC\u09BE\u099F\u09C7 \u0986\u0995\u09C3\u09A4\u09BF\u09B0 \u09B8\u09C1\u09B8\u09CD\u09AC\u09BE\u09A6\u09C1 \u0993 \u09AE\u09BE\u099D\u09BE\u09B0\u09BF \u09AE\u09BF\u09B7\u09CD\u099F\u09BF\u09B0 \u09AE\u09BE\u09AC\u09B0\u09C1\u09AE \u0996\u09C7\u099C\u09C1\u09B0\u0964 \u098F\u09B0 \u099A\u09BE\u09AE\u09DC\u09BE \u09AE\u09B8\u09C3\u09A3 \u098F\u09AC\u0982 \u09AD\u09C7\u09A4\u09B0\u099F\u09BE \u099A\u09BF\u09AC\u09BF\u09DF\u09C7 \u0996\u09BE\u0993\u09DF\u09BE\u09B0 \u09AE\u09A4\u09CB \u09A8\u09B0\u09AE \u0993 \u09B8\u09C1\u09B8\u09CD\u09AC\u09BE\u09A6\u09C1\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AB\u09BE\u0987\u09AC\u09BE\u09B0 \u0993 \u09AA\u099F\u09BE\u09B6\u09BF\u09DF\u09BE\u09AE\u09C7 \u09AD\u09B0\u09AA\u09C1\u09B0",
      "\u09B9\u099C\u09AE\u09C7\u09B0 \u0989\u09A8\u09CD\u09A8\u09A4\u09BF \u0998\u099F\u09BE\u09DF \u0993 \u09A4\u09BE\u09A4\u09CD\u0995\u09CD\u09B7\u09A3\u09BF\u0995 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF\u09B0 \u099A\u09BE\u09B9\u09BF\u09A6\u09BE \u09AA\u09C2\u09B0\u09A3 \u0995\u09B0\u09C7",
      "\u0997\u09B0\u09CD\u09AD\u09AC\u09A4\u09C0 \u09AE\u09BE \u0993 \u09B6\u09BF\u09B6\u09C1\u09A6\u09C7\u09B0 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u09B0 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A6 \u0986\u09A7\u09BE\u09B0"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 650,
        "originalPrice": 740,
        "stock": 30
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1250,
        "originalPrice": 1420,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "\u09B9\u09BE\u09B8\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0996\u09C7\u099C\u09C1\u09B0\u0997\u09C1\u09B2\u09CB \u0996\u09C1\u09AC \u09AB\u09CD\u09B0\u09C7\u09B6 \u0993 \u09B8\u09C1\u09B8\u09CD\u09AC\u09BE\u09A6\u09C1 \u099B\u09BF\u09B2\u0964"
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
    "banglaName": "\u09AB\u09CD\u09AF\u09BE\u09AE\u09BF\u09B2\u09BF \u09B9\u09C7\u09B2\u09A5 \u09AE\u09C7\u0997\u09BE \u0995\u09AE\u09CD\u09AC\u09CB",
    "category": "honey",
    "categoryBangla": "\u09B8\u09CD\u09AA\u09C7\u09B6\u09BE\u09B2 \u09A1\u09BF\u09B8\u0995\u09BE\u0989\u09A8\u09CD\u099F \u0995\u09AE\u09CD\u09AC\u09CB",
    "isBestSeller": true,
    "rating": 5,
    "reviewsCount": 110,
    "discountPercent": 20,
    "image": "../assets/products/combo-health-pack-37.jpg",
    "gallery": [
      "../assets/products/combo-health-pack-37.jpg"
    ],
    "description": "\u09B8\u09C1\u09A8\u09CD\u09A6\u09B0\u09AC\u09A8\u09C7\u09B0 \u0995\u09BE\u0981\u099A\u09BE \u09AE\u09A7\u09C1 \u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE + \u09AA\u09BE\u09AC\u09A8\u09BE\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u0997\u09BE\u0993\u09DF\u09BE \u0998\u09BF \u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE + \u0998\u09BE\u09A8\u09BF\u09AD\u09BE\u0999\u09BE \u09B8\u09B0\u09BF\u09B7\u09BE\u09B0 \u09A4\u09C7\u09B2 \u09E7 \u09B2\u09BF\u099F\u09BE\u09B0 \u2014 \u09AA\u09C1\u09B0\u09CB \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0\u09C7\u09B0 \u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF \u0993 \u09B0\u09CB\u0997 \u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7 \u0995\u09CD\u09B7\u09AE\u09A4\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09AA\u09B0\u09BF\u09AA\u09C2\u09B0\u09CD\u09A3 \u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09B8\u09C1\u09AA\u09BE\u09B0 \u0995\u09AE\u09CD\u09AC\u09CB \u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C\u0964",
    "benefits": [
      "\u098F\u0995 \u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C\u09C7\u0987 \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0\u09C7\u09B0 \u09AA\u09CD\u09B0\u09DF\u09CB\u099C\u09A8\u09C0\u09DF \u09A4\u09BF\u09A8\u099F\u09BF \u09B8\u09C7\u09B0\u09BE \u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u0996\u09BE\u09A6\u09CD\u09AF",
      "\u0986\u09B2\u09BE\u09A6\u09BE \u0995\u09C7\u09A8\u09BE\u09B0 \u099A\u09C7\u09DF\u09C7 \u09E8\u09E6% \u09B8\u09BE\u09B6\u09CD\u09B0\u09DF\u09C0 \u0985\u09AB\u09BE\u09B0 \u09AE\u09C2\u09B2\u09CD\u09AF",
      "\u09E7\u09E6\u09E6% \u0996\u09BE\u0981\u099F\u09BF \u0993 \u09AC\u09BF\u09B6\u09C1\u09A6\u09CD\u09A7\u09A4\u09BE\u09B0 \u09B8\u09B0\u09CD\u09AC\u09CB\u099A\u09CD\u099A \u09A8\u09BF\u09B6\u09CD\u099A\u09DF\u09A4\u09BE"
    ],
    "variants": [
      {
        "size": "\u09E7 \u09AE\u09C7\u0997\u09BE \u09AA\u09CD\u09AF\u09BE\u0995 (\u09E9\u099F\u09BF \u09AA\u09A3\u09CD\u09AF)",
        "price": 1750,
        "originalPrice": 2190,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "\u09AE\u09C1\u09B8\u09CD\u09A4\u09BE\u09AB\u09BF\u099C\u09C1\u09B0 \u09B0\u09B9\u09AE\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E7 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u098F\u0995 \u09B8\u09BE\u09A5\u09C7 \u0996\u09BE\u0981\u099F\u09BF \u09AE\u09A7\u09C1, \u0998\u09BF \u0993 \u09B8\u09B0\u09BF\u09B7\u09BE\u09B0 \u09A4\u09C7\u09B2 \u09AA\u09C7\u09DF\u09C7 \u0985\u09A8\u09C7\u0995 \u099F\u09BE\u0995\u09BE \u09AC\u09BE\u0981\u099A\u09B2\u0964 \u09AA\u09A3\u09CD\u09AF\u09C7\u09B0 \u09AE\u09BE\u09A8 \u099F\u09AA \u09A8\u099A\u0964"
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
    "banglaName": "\u09B0\u09DF\u09CD\u09AF\u09BE\u09B2 \u09A1\u09CD\u09B0\u09BE\u0987 \u09AB\u09CD\u09B0\u09C1\u099F\u09B8 \u0993 \u09B9\u09BE\u09A8\u09BF \u09A8\u09BE\u099F \u0995\u09AE\u09CD\u09AC\u09CB",
    "category": "nuts",
    "categoryBangla": "\u09B8\u09CD\u09AA\u09C7\u09B6\u09BE\u09B2 \u09A1\u09BF\u09B8\u0995\u09BE\u0989\u09A8\u09CD\u099F \u0995\u09AE\u09CD\u09AC\u09CB",
    "isBestSeller": true,
    "rating": 5,
    "reviewsCount": 94,
    "discountPercent": 18,
    "image": "../assets/products/combo-royal-nuts-38.jpg",
    "gallery": [
      "../assets/products/combo-royal-nuts-38.jpg"
    ],
    "description": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09B9\u09BE\u09A8\u09BF \u09A8\u09BE\u099F \u099C\u09BE\u09B0 \u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE + \u09B0\u09CB\u09B8\u09CD\u099F\u09C7\u09A1 \u0995\u09BE\u099C\u09C1\u09AC\u09BE\u09A6\u09BE\u09AE \u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE + \u0995\u09CD\u09AF\u09BE\u09B2\u09BF\u09AB\u09CB\u09B0\u09CD\u09A8\u09BF\u09AF\u09BC\u09BE \u0995\u09BE\u09A0\u09AC\u09BE\u09A6\u09BE\u09AE \u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE + \u09AE\u09A6\u09BF\u09A8\u09BE\u09B0 \u0986\u099C\u0993\u09DF\u09BE \u0996\u09C7\u099C\u09C1\u09B0 \u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE \u2014 \u0985\u09AD\u09BF\u099C\u09BE\u09A4 \u09A1\u09CD\u09B0\u09BE\u0987 \u09AB\u09CD\u09B0\u09C1\u099F\u09B8\u09C7\u09B0 \u098F\u0995 \u09B2\u09CB\u09AD\u09A8\u09C0\u09DF \u09AE\u09B9\u09BE \u0986\u09DF\u09CB\u099C\u09A8\u0964",
    "benefits": [
      "\u09B0\u09CB\u099C \u09B8\u0995\u09BE\u09B2\u09C7 \u09AE\u09B8\u09CD\u09A4\u09BF\u09B7\u09CD\u0995\u09C7\u09B0 \u09A4\u09C0\u0995\u09CD\u09B7\u09CD\u09A3\u09A4\u09BE \u0993 \u09A6\u09C0\u09B0\u09CD\u0998\u09AE\u09C7\u09DF\u09BE\u09A6\u09C0 \u09A6\u09C8\u09B9\u09BF\u0995 \u09B6\u0995\u09CD\u09A4\u09BF \u09AC\u09C3\u09A6\u09CD\u09A7\u09BF \u0995\u09B0\u09C7",
      "\u0986\u09B2\u09BE\u09A6\u09BE \u0995\u09C7\u09A8\u09BE\u09B0 \u099A\u09C7\u09DF\u09C7 \u09B8\u09BE\u09B6\u09CD\u09B0\u09DF\u09C0 \u09B0\u09BE\u099C\u0995\u09C0\u09AF\u09BC \u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C",
      "\u0989\u09AA\u09B9\u09BE\u09B0 \u09A6\u09C7\u0993\u09DF\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u0995\u09B0\u09CD\u09B7\u09A3\u09C0\u09DF \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09AF\u09BC\u09BE\u09AE \u09AC\u0995\u09CD\u09B8 \u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C\u09BF\u0982"
    ],
    "variants": [
      {
        "size": "\u09E7 \u09B0\u09AF\u09BC\u09CD\u09AF\u09BE\u09B2 \u09AA\u09CD\u09AF\u09BE\u0995 (\u09EA\u099F\u09BF \u09AA\u09A3\u09CD\u09AF)",
        "price": 1980,
        "originalPrice": 2420,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6\u09C1\u09B2 \u0995\u09B0\u09BF\u09AE",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C\u09BF\u0982 \u0986\u09B0 \u09AC\u09BE\u09A6\u09BE\u09AE\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B8\u09A4\u09CD\u09AF\u09BF\u0987 \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3\u0964 \u09A7\u09A8\u09CD\u09AF\u09AC\u09BE\u09A6 \u0986\u09B8\u09AC\u09BF\u09AE\u09BE\u09B0\u09CD\u099F\u0964"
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
    "name": "Premium Green Cardamom (\u09B8\u09AC\u09C1\u099C \u098F\u09B2\u09BE\u099A)",
    "banglaName": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09B8\u09AC\u09C1\u099C \u098F\u09B2\u09BE\u099A",
    "category": "spices",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u09AE\u09B8\u09B2\u09BE \u0993 \u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u099A\u09BE",
    "isBestSeller": false,
    "rating": 5,
    "reviewsCount": 68,
    "discountPercent": 12,
    "image": "../assets/products/spices-green-cardamom-31.jpg",
    "gallery": [
      "../assets/products/spices-green-cardamom-31.jpg"
    ],
    "description": "\u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u09AC\u09BE\u0997\u09BE\u09A8 \u09A5\u09C7\u0995\u09C7 \u09AC\u09BE\u099B\u09BE\u0987\u0995\u09C3\u09A4 \u09AC\u09DC \u09A6\u09BE\u09A8\u09BE \u0993 \u09A4\u09C0\u09AC\u09CD\u09B0 \u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09BF\u09AF\u09C1\u0995\u09CD\u09A4 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09B8\u09AC\u09C1\u099C \u098F\u09B2\u09BE\u099A\u0964 \u09AA\u09CB\u09B2\u09BE\u0993, \u09AC\u09BF\u09B0\u09BF\u09DF\u09BE\u09A8\u09BF, \u09AA\u09BE\u09DF\u09C7\u09B8 \u0993 \u09AE\u09B8\u09B2\u09BE \u099A\u09BE\u09DF\u09C7\u09B0 \u09B8\u09CD\u09AC\u09BE\u09A6 \u0993 \u0998\u09CD\u09B0\u09BE\u09A3 \u09AC\u09B9\u09C1\u0997\u09C1\u09A3\u09C7 \u09AC\u09BE\u09DC\u09BF\u09DF\u09C7 \u09A4\u09CB\u09B2\u09C7\u0964",
    "benefits": [
      "\u09B6\u09A4\u09AD\u09BE\u0997 \u09AC\u09BE\u099B\u09BE\u0987\u0995\u09C3\u09A4 \u09AC\u09DC \u09A6\u09BE\u09A8\u09BE \u0993 \u09A4\u09BE\u099C\u09BE \u09B8\u09AC\u09C1\u099C \u098F\u09B2\u09BE\u099A",
      "\u09B9\u099C\u09AE\u09B6\u0995\u09CD\u09A4\u09BF \u09AC\u09BE\u09DC\u09BE\u09DF \u0993 \u09AE\u09C1\u0996\u09C7\u09B0 \u09A6\u09C1\u09B0\u09CD\u0997\u09A8\u09CD\u09A7 \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7",
      "\u0995\u09CB\u09A8\u09CB \u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u09B0\u0999 \u09AC\u09BE \u09AA\u09CD\u09B0\u09BF\u099C\u09BE\u09B0\u09AD\u09C7\u099F\u09BF\u09AD \u09AE\u09C1\u0995\u09CD\u09A4"
    ],
    "variants": [
      {
        "size": "\u09E7\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 380,
        "originalPrice": 430,
        "stock": 40
      },
      {
        "size": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 920,
        "originalPrice": 1050,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "\u09B8\u09BE\u09AC\u09BF\u09A8\u09BE \u0987\u09DF\u09BE\u09B8\u09AE\u09BF\u09A8",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u098F\u09B2\u09BE\u099A\u09C7\u09B0 \u0998\u09CD\u09B0\u09BE\u09A3 \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3! \u098F\u0995\u09A6\u09AE \u09AB\u09CD\u09B0\u09C7\u09B6 \u0993 \u09AC\u09DC \u09A6\u09BE\u09A8\u09BE\u0964"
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
    "banglaName": "\u09A6\u09C7\u09B6\u09BF \u0997\u09B0\u09C1\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u098F\u09E8 \u0998\u09BF",
    "category": "ghee",
    "categoryBangla": "\u0990\u09A4\u09BF\u09B9\u09CD\u09AF\u09AC\u09BE\u09B9\u09C0 \u0997\u09BE\u0993\u09DF\u09BE \u0998\u09BF",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 64,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1624528733107-2571fc0a8434?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1624528733107-2571fc0a8434?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09A6\u09C7\u09B6\u09BF \u0997\u09BF\u09B0 \u0997\u09B0\u09C1\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u098F\u09E8 \u09A6\u09C1\u09A7 \u09A5\u09C7\u0995\u09C7 \u09B8\u09A8\u09BE\u09A4\u09A8 \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF\u09A4\u09C7 \u09A4\u09C8\u09B0\u09BF \u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09BF \u09A6\u09BE\u09A8\u09BE\u09A6\u09BE\u09B0 \u0998\u09BF\u0964 \u09B6\u09BF\u09B6\u09C1, \u09AC\u09DF\u09B8\u09CD\u0995 \u0993 \u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF\u09B8\u099A\u09C7\u09A4\u09A8 \u09B8\u09AC\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u0989\u09AA\u0995\u09BE\u09B0\u09C0 \u0993 \u09B8\u09B9\u099C\u09AA\u09BE\u099A\u09CD\u09AF\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0996\u09BE\u0981\u099F\u09BF \u098F\u09E8 \u09A6\u09C1\u09A7\u09C7\u09B0 \u09AE\u09BE\u0996\u09A8 \u09A5\u09C7\u0995\u09C7 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A4\u09C1\u09A4",
      "\u09B0\u09CB\u0997 \u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7 \u0995\u09CD\u09B7\u09AE\u09A4\u09BE \u0993 \u09B9\u099C\u09AE\u09B6\u0995\u09CD\u09A4\u09BF \u09AC\u09BE\u09DC\u09BE\u09DF",
      "\u0995\u09CB\u09A8\u09CB \u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u09B0\u0999 \u09AC\u09BE \u09AB\u09CD\u09B2\u09C7\u09AD\u09BE\u09B0 \u099B\u09BE\u09DC\u09BE"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 1050,
        "originalPrice": 1170,
        "stock": 30
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 2050,
        "originalPrice": 2280,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "\u09B0\u09BE\u09B6\u09C7\u09A6\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u0998\u09CD\u09B0\u09BE\u09A3 \u0993 \u09A6\u09BE\u09A8\u09BE\u09A6\u09BE\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u0998\u09BF\u0964"
      }
    ],
    "stock": 45,
    "sku": "ASBI-GHEE-DESHI",
    "barcode": "880323573503"
  },
  {
    "id": "ghee-special-shahi-41",
    "name": "Shahi Special Danadar Cow Ghee",
    "banglaName": "\u09B6\u09BE\u09B9\u09C0 \u09B8\u09CD\u09AA\u09C7\u09B6\u09BE\u09B2 \u09A6\u09BE\u09A8\u09BE\u09A6\u09BE\u09B0 \u0998\u09BF",
    "category": "ghee",
    "categoryBangla": "\u0990\u09A4\u09BF\u09B9\u09CD\u09AF\u09AC\u09BE\u09B9\u09C0 \u0997\u09BE\u0993\u09DF\u09BE \u0998\u09BF",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 52,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1615110250484-e8c3b151b957?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1615110250484-e8c3b151b957?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B8\u09BF\u09B0\u09BE\u099C\u0997\u099E\u09CD\u099C\u09C7\u09B0 \u099A\u09B0\u09BE\u099E\u09CD\u099A\u09B2\u09C7\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u0997\u09B0\u09C1\u09B0 \u09A6\u09C1\u09A7\u09C7\u09B0 \u09B8\u09B0 \u09A5\u09C7\u0995\u09C7 \u09A7\u09C0\u09B0 \u0986\u0981\u099A\u09C7 \u09A4\u09C8\u09B0\u09BF \u09B6\u09BE\u09B9\u09C0 \u09B8\u09CD\u09AA\u09C7\u09B6\u09BE\u09B2 \u09A6\u09BE\u09A8\u09BE\u09A6\u09BE\u09B0 \u0998\u09BF\u0964 \u09AC\u09BF\u09B0\u09BF\u09DF\u09BE\u09A8\u09BF, \u09AA\u09CB\u09B2\u09BE\u0993, \u09AA\u09B0\u09CB\u099F\u09BE \u0993 \u09AE\u09BF\u09B7\u09CD\u099F\u09BE\u09A8\u09CD\u09A8\u09C7 \u0986\u09A8\u09C7 \u0985\u09A4\u09C1\u09B2\u09A8\u09C0\u09DF \u09B8\u09CD\u09AC\u09BE\u09A6\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09B8\u09CB\u09A8\u09BE\u09B2\u09C0 \u09B0\u0999 \u0993 \u0996\u09BE\u0981\u099F\u09BF \u09A6\u09C1\u09A7\u09C7\u09B0 \u09B8\u09C1\u09AC\u09BE\u09B8",
      "\u09AA\u09CB\u09B2\u09BE\u0993 \u0993 \u09B6\u09BE\u09B9\u09C0 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0989\u09AA\u09AF\u09C1\u0995\u09CD\u09A4",
      "\u09B2\u09CD\u09AF\u09BE\u09AC \u099F\u09C7\u09B8\u09CD\u099F\u09C7\u09A1 \u0993 \u09AA\u09CD\u09B0\u09BF\u099C\u09BE\u09B0\u09AD\u09C7\u099F\u09BF\u09AD \u09AE\u09C1\u0995\u09CD\u09A4"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 990,
        "originalPrice": 1125,
        "stock": 28
      },
      {
        "size": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1920,
        "originalPrice": 2180,
        "stock": 14
      }
    ],
    "reviews": [
      {
        "name": "\u09A8\u09BE\u09B8\u09BF\u09B0 \u0989\u09A6\u09CD\u09A6\u09BF\u09A8",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09BF\u09B0\u09BF\u09DF\u09BE\u09A8\u09BF\u09A4\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09C7 \u09A6\u09BE\u09B0\u09C1\u09A3 \u09B8\u09CD\u09AC\u09BE\u09A6 \u09AA\u09C7\u09DF\u09C7\u099B\u09BF\u0964"
      }
    ],
    "stock": 42,
    "sku": "ASBI-GHEE-SPECI",
    "barcode": "880323759039"
  },
  {
    "id": "oil-olive-extra-virgin-42",
    "name": "Spanish Extra Virgin Olive Oil",
    "banglaName": "\u09B8\u09CD\u09AA\u09CD\u09AF\u09BE\u09A8\u09BF\u09B6 \u098F\u0995\u09CD\u09B8\u099F\u09CD\u09B0\u09BE \u09AD\u09BE\u09B0\u09CD\u099C\u09BF\u09A8 \u0985\u09B2\u09BF\u09AD \u0985\u09DF\u09C7\u09B2",
    "category": "oil",
    "categoryBangla": "\u0998\u09BE\u09A8\u09BF\u09AD\u09BE\u0999\u09BE \u0996\u09BE\u0981\u099F\u09BF \u09A4\u09C7\u09B2",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 81,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1599451897608-ad6eb8676edf?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1599451897608-ad6eb8676edf?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B8\u09CD\u09AA\u09C7\u09A8 \u09A5\u09C7\u0995\u09C7 \u0986\u09AE\u09A6\u09BE\u09A8\u09BF\u0995\u09C3\u09A4 \u0995\u09CB\u09B2\u09CD\u09A1-\u09AA\u09CD\u09B0\u09C7\u09B8\u09A1 \u098F\u0995\u09CD\u09B8\u099F\u09CD\u09B0\u09BE \u09AD\u09BE\u09B0\u09CD\u099C\u09BF\u09A8 \u0985\u09B2\u09BF\u09AD \u0985\u09DF\u09C7\u09B2\u0964 \u09B8\u09BE\u09B2\u09BE\u09A6 \u09A1\u09CD\u09B0\u09C7\u09B8\u09BF\u0982, \u09B9\u09C7\u09B2\u09A6\u09BF \u0995\u09C1\u0995\u09BF\u0982 \u098F\u09AC\u0982 \u09A4\u09CD\u09AC\u0995 \u0993 \u099A\u09C1\u09B2\u09C7\u09B0 \u09AF\u09A4\u09CD\u09A8\u09C7 \u0985\u09A8\u09A8\u09CD\u09AF\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0995\u09CB\u09B2\u09CD\u09A1-\u09AA\u09CD\u09B0\u09C7\u09B8\u09A1 \u098F\u0995\u09CD\u09B8\u099F\u09CD\u09B0\u09BE \u09AD\u09BE\u09B0\u09CD\u099C\u09BF\u09A8 \u0985\u09B2\u09BF\u09AD \u0985\u09DF\u09C7\u09B2",
      "\u09B9\u09BE\u09B0\u09CD\u099F\u09C7\u09B0 \u09B8\u09C1\u09B8\u09CD\u09A5\u09A4\u09BE \u0993 \u0995\u09CB\u09B2\u09C7\u09B8\u09CD\u099F\u09C7\u09B0\u09B2 \u09A8\u09BF\u09DF\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995",
      "\u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF\u0985\u0995\u09CD\u09B8\u09BF\u09A1\u09C7\u09A8\u09CD\u099F \u0993 \u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8-\u0987 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 890,
        "originalPrice": 990,
        "stock": 35
      },
      {
        "size": "\u09E7 \u09B2\u09BF\u099F\u09BE\u09B0",
        "price": 1680,
        "originalPrice": 1870,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "\u09AB\u09BE\u09B0\u099C\u09BE\u09A8\u09BE \u0986\u0995\u09CD\u09A4\u09BE\u09B0",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B8\u09BE\u09B2\u09BE\u09A6 \u0993 \u09B6\u09BF\u09B6\u09C1\u09B0 \u09AE\u09CD\u09AF\u09BE\u09B8\u09BE\u099C\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u0995\u09A6\u09AE \u0996\u09BE\u0981\u099F\u09BF\u0964"
      }
    ],
    "stock": 53,
    "sku": "ASBI-OIL-OLIVE-",
    "barcode": "880292391978"
  },
  {
    "id": "dress-panjabi-white-43",
    "name": "Premium White Cotton Panjabi",
    "banglaName": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09B8\u09BE\u09A6\u09BE \u0995\u099F\u09A8 \u09AA\u09BE\u099E\u09CD\u099C\u09BE\u09AC\u09BF",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 112,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1556630184-066f7ac4e15f?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1556630184-066f7ac4e15f?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B6\u09A4\u09AD\u09BE\u0997 \u0996\u09BE\u0981\u099F\u09BF \u0987\u099C\u09BF\u09AA\u09B6\u09BF\u09DF\u09BE\u09A8 \u0995\u099F\u09A8 \u0995\u09BE\u09AA\u09DC\u09C7 \u09A4\u09C8\u09B0\u09BF \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u0993 \u0985\u09AD\u09BF\u099C\u09BE\u09A4 \u09B8\u09BE\u09A6\u09BE \u09AA\u09BE\u099E\u09CD\u099C\u09BE\u09AC\u09BF\u0964 \u099C\u09C1\u09AE\u09BE, \u0988\u09A6 \u0993 \u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09B8\u09BE\u09AE\u09BE\u099C\u09BF\u0995 \u0985\u09A8\u09C1\u09B7\u09CD\u09A0\u09BE\u09A8\u09C7 \u09AA\u09B0\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09A6\u09B0\u09CD\u09B6\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u09B8\u09AB\u099F \u0993 \u09AC\u09BE\u09A4\u09BE\u09B8 \u099A\u09B2\u09BE\u099A\u09B2\u09AF\u09CB\u0997\u09CD\u09AF \u0995\u099F\u09A8 \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995",
      "\u09A8\u09BF\u0996\u09C1\u0981\u09A4 \u09B8\u09C7\u09B2\u09BE\u0987 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09AC\u09BE\u099F\u09A8 \u09AB\u09BF\u09A8\u09BF\u09B6\u09BF\u0982",
      "\u0997\u09B0\u09AE\u09C7 \u09AA\u09B0\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995"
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
        "name": "\u09A4\u09BE\u09A8\u09AD\u09C0\u09B0 \u0986\u09B9\u09AE\u09C7\u09A6",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0995\u09BE\u09AA\u09DC\u09C7\u09B0 \u09AE\u09BE\u09A8 \u0993 \u09AB\u09BF\u099F\u09BF\u0982 \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!"
      }
    ],
    "stock": 75,
    "sku": "ASBI-DRESS-PANJ",
    "barcode": "880682961572"
  },
  {
    "id": "dress-panjabi-maroon-44",
    "name": "Festive Patterned Maroon Panjabi",
    "banglaName": "\u0989\u09CE\u09B8\u09AC \u09B8\u09CD\u09AA\u09C7\u09B6\u09BE\u09B2 \u09AE\u09C7\u09B0\u09C1\u09A8 \u09AA\u09BE\u099E\u09CD\u099C\u09BE\u09AC\u09BF",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 78,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1777394615575-ec1da2f97c31?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1777394615575-ec1da2f97c31?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0988\u09A6, \u09AC\u09BF\u09DF\u09C7 \u0993 \u0989\u09CE\u09B8\u09AC\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AC\u09BF\u09B6\u09C7\u09B7\u09AD\u09BE\u09AC\u09C7 \u09A1\u09BF\u099C\u09BE\u0987\u09A8 \u0995\u09B0\u09BE \u09AE\u09C7\u09B0\u09C1\u09A8 \u09B0\u0999\u09C7\u09B0 \u09AA\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09CD\u09A8\u09A1 \u0995\u099F\u09A8-\u09B8\u09BF\u09B2\u09CD\u0995 \u09AA\u09BE\u099E\u09CD\u099C\u09BE\u09AC\u09BF\u0964 \u0986\u0995\u09B0\u09CD\u09B7\u09A3\u09C0\u09DF \u09A1\u09BF\u099C\u09BE\u0987\u09A8 \u0993 \u0989\u099C\u09CD\u099C\u09CD\u09AC\u09B2 \u09B0\u0999 \u09A6\u09C0\u09B0\u09CD\u0998\u09A6\u09BF\u09A8 \u0985\u099F\u09C1\u099F \u09A5\u09BE\u0995\u09C7\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u099F\u09A8-\u09B8\u09BF\u09B2\u09CD\u0995 \u09AC\u09CD\u09B2\u09C7\u09A8\u09CD\u09A1 \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995",
      "\u09B0\u0999 \u09AA\u09BE\u0995\u09BE \u0993 \u09A7\u09CB\u09DF\u09BE\u09B0 \u09AA\u09B0 \u09B8\u0982\u0995\u09C1\u099A\u09BF\u09A4 \u09B9\u09DF \u09A8\u09BE",
      "\u0986\u09A7\u09C1\u09A8\u09BF\u0995 \u09B8\u09CD\u09B2\u09BF\u09AE-\u0995\u09AE\u09CD\u09AB\u09CB\u09B0\u09CD\u099F \u09AB\u09BF\u099F"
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
        "name": "\u09B8\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0989\u09CE\u09B8\u09AC\u09C7 \u09AA\u09B0\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09A6\u09BE\u09B0\u09C1\u09A3 \u098F\u0995\u099F\u09BF \u09AA\u09BE\u099E\u09CD\u099C\u09BE\u09AC\u09BF\u0964"
      }
    ],
    "stock": 63,
    "sku": "ASBI-DRESS-PANJ",
    "barcode": "880549426213"
  },
  {
    "id": "dress-panjabi-navy-45",
    "name": "Royal Navy Blue Cotton Panjabi",
    "banglaName": "\u09B0\u09AF\u09BC\u09CD\u09AF\u09BE\u09B2 \u09A8\u09C7\u09AD\u09BF \u09AC\u09CD\u09B2\u09C1 \u09AA\u09BE\u099E\u09CD\u099C\u09BE\u09AC\u09BF",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 91,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1679212622264-646085f5653f?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1679212622264-646085f5653f?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0997\u09AD\u09C0\u09B0 \u09A8\u09C7\u09AD\u09BF \u09AC\u09CD\u09B2\u09C1 \u09B0\u0999\u09C7\u09B0 \u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u0987\u099F-\u0995\u09BE\u099F \u0995\u099F\u09A8 \u09AA\u09BE\u099E\u09CD\u099C\u09BE\u09AC\u09BF\u0964 \u0995\u09B2\u09BE\u09B0 \u0993 \u09AA\u09CD\u09B2\u09C7\u099F\u09C7 \u09A8\u09BF\u0996\u09C1\u0981\u09A4 \u09B8\u09C7\u09B2\u09BE\u0987\u09DF\u09C7\u09B0 \u0995\u09BE\u099C \u098F\u099F\u09BF\u0995\u09C7 \u09A6\u09BF\u09DF\u09C7\u099B\u09C7 \u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u0993 \u09AE\u09BE\u09B0\u09CD\u099C\u09BF\u09A4 \u09B2\u09C1\u0995\u0964",
    "benefits": [
      "\u09B9\u09BE\u0987-\u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09E7\u09E6\u09E6% \u0995\u09AE\u09CD\u09AC\u09A1 \u0995\u099F\u09A8",
      "\u09B8\u09BE\u0987\u09A1 \u09AA\u0995\u09C7\u099F \u0993 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u0995\u09BE\u099F\u09BF\u0982",
      "\u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09DF\u09BE\u09B2 \u09AC\u09BE \u09AB\u09B0\u09AE\u09BE\u09B2 \u0985\u09A8\u09C1\u09B7\u09CD\u09A0\u09BE\u09A8\u09C7 \u09AE\u09BE\u09A8\u09BE\u09A8\u09B8\u0987"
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
        "name": "\u09A8\u09BE\u0988\u09AE\u09C1\u09B0 \u09B0\u09B9\u09AE\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E7 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
        "comment": "\u0995\u09BE\u09B2\u09BE\u09B0\u099F\u09BE \u098F\u0995\u09A6\u09AE \u099B\u09AC\u09BF\u09B0 \u09AE\u09A4\u09CB\u0987 \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0\u0964"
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
    "banglaName": "\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u0986\u0987\u09AD\u09B0\u09BF \u09B2\u09BF\u09A8\u09C7\u09A8 \u09AA\u09BE\u099E\u09CD\u099C\u09BE\u09AC\u09BF",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 59,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1778671394516-8270eac13c42?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1778671394516-8270eac13c42?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09B2\u09BF\u09A8\u09C7\u09A8 \u0993 \u0995\u099F\u09A8\u09C7\u09B0 \u09B8\u0982\u09AE\u09BF\u09B6\u09CD\u09B0\u09A3\u09C7 \u09A4\u09C8\u09B0\u09BF \u0986\u0987\u09AD\u09B0\u09BF \u09B6\u09C7\u09A1\u09C7\u09B0 \u098F\u09B2\u09BF\u0997\u09CD\u09AF\u09BE\u09A8\u09CD\u099F \u09AA\u09BE\u099E\u09CD\u099C\u09BE\u09AC\u09BF\u0964 \u0997\u09B0\u09AE\u09C7\u09B0 \u09A6\u09BF\u09A8\u09C7 \u0986\u09B0\u09BE\u09AE \u0993 \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09C7\u09B0 \u09B8\u09C7\u09B0\u09BE \u09B8\u09AE\u09A8\u09CD\u09AC\u09DF\u0964",
    "benefits": [
      "\u09AC\u09CD\u09B0\u09BF\u09A6\u09C7\u09AC\u09B2 \u09B2\u09BF\u09A8\u09C7\u09A8-\u0995\u099F\u09A8 \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995",
      "\u09B9\u09BE\u09B2\u0995\u09BE \u0993 \u0998\u09BE\u09AE \u09B6\u09CB\u09B7\u09A3\u09C7 \u0995\u09BE\u09B0\u09CD\u09AF\u0995\u09B0",
      "\u0985\u09AB\u09BF\u09B8 \u09AC\u09BE \u09A6\u09BE\u0993\u09DF\u09BE\u09A4\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AA\u09BE\u09B0\u09AB\u09C7\u0995\u09CD\u099F"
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
        "name": "\u099C\u09BE\u09B9\u09BF\u09A6\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B2\u09BF\u09A8\u09C7\u09A8 \u0995\u09BE\u09AA\u09DC \u09B9\u0993\u09DF\u09BE\u09DF \u09AA\u09B0\u09C7 \u0996\u09C1\u09AC \u0986\u09B0\u09BE\u09AE\u0964"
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
    "banglaName": "\u09B8\u09CD\u09B2\u09BF\u09AE-\u09AB\u09BF\u099F \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u0995\u099F\u09A8 \u09AA\u09BE\u099E\u09CD\u099C\u09BE\u09AC\u09BF",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 84,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1499971442178-8c10fdf5f6ac?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1499971442178-8c10fdf5f6ac?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u099C\u09C7\u099F \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u09B0\u0999\u09C7\u09B0 \u0986\u09A7\u09C1\u09A8\u09BF\u0995 \u09B8\u09CD\u09B2\u09BF\u09AE-\u09AB\u09BF\u099F \u09AA\u09BE\u099E\u09CD\u099C\u09BE\u09AC\u09BF\u0964 \u09A4\u09B0\u09C1\u09A3\u09A6\u09C7\u09B0 \u09AA\u099B\u09A8\u09CD\u09A6\u09C7\u09B0 \u0995\u09A5\u09BE \u09AE\u09BE\u09A5\u09BE\u09DF \u09B0\u09C7\u0996\u09C7 \u09A4\u09C8\u09B0\u09BF \u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u09AE\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09BF\u09A8 \u0995\u09B2\u09BE\u09B0 \u09A1\u09BF\u099C\u09BE\u0987\u09A8\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09B8\u09AB\u099F \u0995\u099F\u09A8",
      "\u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u09AE\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09BF\u09A8 \u0995\u09B2\u09BE\u09B0 \u0993 \u09AE\u09C7\u099F\u09BE\u09B2 \u09AC\u09BE\u099F\u09A8",
      "\u09B0\u0999 \u09AB\u09CD\u09AF\u09BE\u0995\u09BE\u09B8\u09C7 \u09B9\u09DF \u09A8\u09BE"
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
        "name": "\u0986\u09B6\u09B0\u09BE\u09AB\u09C1\u09B2 \u0986\u09B2\u09AE",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AB\u09BF\u099F\u09BF\u0982 \u098F\u0995\u09A6\u09AE \u09AA\u09BE\u09B0\u09AB\u09C7\u0995\u09CD\u099F \u09B9\u09DF\u09C7\u099B\u09C7\u0964"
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
    "banglaName": "\u09B9\u09CB\u09AF\u09BC\u09BE\u0987\u099F \u09AB\u09B0\u09AE\u09BE\u09B2 \u09A1\u09CD\u09B0\u09C7\u09B8 \u09B6\u09BE\u09B0\u09CD\u099F",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 95,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1580682312385-e94d8de1cf3c?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1580682312385-e94d8de1cf3c?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0985\u09AB\u09BF\u09B8, \u09AE\u09BF\u099F\u09BF\u0982 \u0993 \u09AB\u09B0\u09AE\u09BE\u09B2 \u09AA\u09CD\u09B0\u09C7\u099C\u09C7\u09A8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09BF\u0996\u09C1\u0981\u09A4 \u0995\u09CD\u09B0\u09BF\u09B8\u09CD\u09AA \u09B9\u09CB\u09AF\u09BC\u09BE\u0987\u099F \u09AB\u09B0\u09AE\u09BE\u09B2 \u09B6\u09BE\u09B0\u09CD\u099F\u0964 \u09B0\u09BF\u0999\u09CD\u0995\u09C7\u09B2-\u09AB\u09CD\u09B0\u09BF \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u099F\u09A8 \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995 \u09B8\u09BE\u09B0\u09BE\u09A6\u09BF\u09A8 \u09B8\u09A4\u09C7\u099C \u09B0\u09BE\u0996\u09C7\u0964",
    "benefits": [
      "\u09B8\u09B9\u099C\u09C7 \u0995\u09C1\u0981\u099A\u0995\u09C7 \u09AF\u09BE\u09DF \u09A8\u09BE (Easy-Iron Cotton)",
      "\u09B6\u0995\u09CD\u09A4\u09BF\u09B6\u09BE\u09B2\u09C0 \u0995\u09B2\u09BE\u09B0 \u0993 \u0995\u09BE\u09AB \u09A1\u09BF\u099C\u09BE\u0987\u09A8",
      "\u098F\u0995\u09CD\u09B8\u09AA\u09CB\u09B0\u09CD\u099F \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u099F\u09C7\u0987\u09B2\u09B0\u09BF\u0982"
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
        "name": "\u0987\u09AE\u09B0\u09BE\u09A8 \u09B9\u09CB\u09B8\u09C7\u09A8",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0985\u09AB\u09BF\u09B8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A6\u09BE\u09B0\u09C1\u09A3 \u09B6\u09BE\u09B0\u09CD\u099F\u0964"
      }
    ],
    "stock": 80,
    "sku": "ASBI-DRESS-SHIR",
    "barcode": "880579805257"
  },
  {
    "id": "dress-shirt-oxford-blue-49",
    "name": "Classic Oxford Blue Casual Shirt",
    "banglaName": "\u0985\u0995\u09CD\u09B8\u09AB\u09CB\u09B0\u09CD\u09A1 \u09AC\u09CD\u09B2\u09C1 \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09AF\u09BC\u09BE\u09B2 \u09B6\u09BE\u09B0\u09CD\u099F",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 73,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1782227290216-8ef26139b7fa?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1782227290216-8ef26139b7fa?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u0985\u0995\u09CD\u09B8\u09AB\u09CB\u09B0\u09CD\u09A1 \u0989\u0987\u09AD \u0995\u099F\u09A8\u09C7 \u09A4\u09C8\u09B0\u09BF \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09AF\u09BC\u09BE\u09B2 \u0993 \u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F-\u09AB\u09B0\u09AE\u09BE\u09B2 \u09B6\u09BE\u09B0\u09CD\u099F\u0964 \u099C\u09BF\u09A8\u09CD\u09B8 \u09AC\u09BE \u099A\u09BF\u09A8\u09CB \u09AA\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09A6\u09BE\u09B0\u09C1\u09A3 \u09AE\u09BE\u09A8\u09BE\u09A8\u09B8\u0987\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0985\u0995\u09CD\u09B8\u09AB\u09CB\u09B0\u09CD\u09A1 \u0995\u099F\u09A8 \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995",
      "\u09AC\u09BE\u099F\u09A8-\u09A1\u09BE\u0989\u09A8 \u0995\u09B2\u09BE\u09B0 \u0993 \u099A\u09C7\u09B8\u09CD\u099F \u09AA\u0995\u09C7\u099F",
      "\u099F\u09C7\u0995\u09B8\u0987 \u098F\u09AC\u0982 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995"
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
        "name": "\u09AB\u09BE\u09B9\u09BE\u09A6 \u0995\u09B0\u09BF\u09AE",
        "rating": 5,
        "date": "\u09EC \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0995\u09BE\u09AA\u09DC\u099F\u09BE \u09AC\u09C7\u09B6 \u09AE\u09CB\u099F\u09BE \u0993 \u099F\u09C7\u0995\u09B8\u0987\u0964"
      }
    ],
    "stock": 73,
    "sku": "ASBI-DRESS-SHIR",
    "barcode": "880943471973"
  },
  {
    "id": "dress-shirt-check-casual-50",
    "name": "Stylish Checkered Cotton Shirt",
    "banglaName": "\u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u099A\u09C7\u0995 \u0995\u099F\u09A8 \u09B6\u09BE\u09B0\u09CD\u099F",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 65,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1782227286076-4f5153a8cdac?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1782227286076-4f5153a8cdac?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09AF\u09BC\u09BE\u09B2 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0, \u0995\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA\u09BE\u09B8 \u09AC\u09BE \u0986\u09A1\u09CD\u09A1\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u099F\u09CD\u09B0\u09C7\u09A8\u09CD\u09A1\u09BF \u099A\u09C7\u0995 \u09AA\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09CD\u09A8\u09C7\u09B0 \u09B8\u09AB\u099F \u0995\u099F\u09A8 \u09B6\u09BE\u09B0\u09CD\u099F\u0964",
    "benefits": [
      "\u09A8\u09B0\u09AE \u09AC\u09CD\u09B0\u09BE\u09B6\u09A1 \u0995\u099F\u09A8 \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995",
      "\u09B8\u09CD\u09B2\u09BF\u09AE \u09AB\u09BF\u099F \u0993 \u099F\u09CD\u09B0\u09C7\u09A8\u09CD\u09A1\u09BF \u099A\u09C7\u0995 \u09A1\u09BF\u099C\u09BE\u0987\u09A8",
      "\u09B0\u0999 \u0993 \u09B8\u09BE\u0987\u099C \u0997\u09CD\u09AF\u09BE\u09B0\u09BE\u09A8\u09CD\u099F\u09BF"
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
        "name": "\u09B8\u09CC\u09B0\u09AD \u09AE\u09BF\u09DF\u09BE",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09A6\u09BE\u09AE\u09C7\u09B0 \u09A4\u09C1\u09B2\u09A8\u09BE\u09DF \u09A6\u09BE\u09B0\u09C1\u09A3 \u09AE\u09BE\u09A8\u0964"
      }
    ],
    "stock": 85,
    "sku": "ASBI-DRESS-SHIR",
    "barcode": "880951474502"
  },
  {
    "id": "dress-shirt-linen-olive-51",
    "name": "Breathable Linen Summer Shirt",
    "banglaName": "\u09B8\u09BE\u09AE\u09BE\u09B0 \u09B2\u09BF\u09A8\u09C7\u09A8 \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09AF\u09BC\u09BE\u09B2 \u09B6\u09BE\u09B0\u09CD\u099F",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 54,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1753369232874-a8d2a5db658f?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1753369232874-a8d2a5db658f?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0997\u09B0\u09AE\u09C7\u09B0 \u0986\u09AC\u09B9\u09BE\u0993\u09DF\u09BE\u09DF \u09B8\u09B0\u09CD\u09AC\u09CB\u099A\u09CD\u099A \u0986\u09B0\u09BE\u09AE\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A4\u09C8\u09B0\u09BF \u09AA\u09BF\u0993\u09B0 \u09B2\u09BF\u09A8\u09C7\u09A8 \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09AF\u09BC\u09BE\u09B2 \u09B6\u09BE\u09B0\u09CD\u099F\u0964 \u09B9\u09BE\u09B2\u0995\u09BE \u0993\u099C\u09A8 \u0993 \u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u099F\u09C7\u0995\u09CD\u09B8\u099A\u09BE\u09B0 \u0986\u09AA\u09A8\u09BE\u0995\u09C7 \u09A6\u09C7\u09AC\u09C7 \u09B0\u09BF\u09B2\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09A1 \u09B2\u09C1\u0995\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09B2\u09BF\u09A8\u09C7\u09A8 \u0993 \u0995\u099F\u09A8 \u09AE\u09BF\u09B6\u09CD\u09B0\u09A3",
      "\u0985\u09A4\u09BF\u09B0\u09BF\u0995\u09CD\u09A4 \u0997\u09B0\u09AE\u09C7\u0993 \u09A0\u09BE\u09A8\u09CD\u09A1\u09BE \u0985\u09A8\u09C1\u09AD\u09C2\u09A4\u09BF",
      "\u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09AF\u09BC\u09BE\u09B2 \u09B8\u09CD\u099F\u09BE\u0987\u09B2"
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
        "name": "\u0986\u09B0\u09BF\u09AB \u099A\u09CC\u09A7\u09C1\u09B0\u09C0",
        "rating": 5,
        "date": "\u09E7 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
        "comment": "\u0997\u09B0\u09AE\u09C7 \u09AA\u09B0\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09B8\u09C7\u09B0\u09BE \u09B6\u09BE\u09B0\u09CD\u099F\u0964"
      }
    ],
    "stock": 63,
    "sku": "ASBI-DRESS-SHIR",
    "barcode": "880541300349"
  },
  {
    "id": "dress-shirt-denim-52",
    "name": "Casual Denim Button-Down Shirt",
    "banglaName": "\u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09AF\u09BC\u09BE\u09B2 \u09A1\u09C7\u09A8\u09BF\u09AE \u09B6\u09BE\u09B0\u09CD\u099F",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 61,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1786280870376-888fa1b03bba?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1786280870376-888fa1b03bba?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B8\u09AB\u099F-\u0993\u09DF\u09BE\u09B6\u09A1 \u09B2\u09BE\u0987\u099F\u0993\u09DF\u09C7\u099F \u09A1\u09C7\u09A8\u09BF\u09AE \u0995\u09BE\u09AA\u09DC\u09C7 \u09A4\u09C8\u09B0\u09BF \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u09AB\u09C1\u09B2-\u09B8\u09CD\u09B2\u09BF\u09AD \u09B6\u09BE\u09B0\u09CD\u099F\u0964 \u099F\u09BF-\u09B6\u09BE\u09B0\u09CD\u099F\u09C7\u09B0 \u0989\u09AA\u09B0 \u0993\u09AD\u09BE\u09B0\u09B6\u09BE\u09B0\u09CD\u099F \u09B9\u09BF\u09B8\u09C7\u09AC\u09C7\u0993 \u09AA\u09B0\u09BE \u09AF\u09BE\u09DF\u0964",
    "benefits": [
      "\u09B8\u09AB\u099F-\u0993\u09DF\u09BE\u09B6\u09A1 \u09B8\u09CD\u099F\u09CB\u09A8 \u09A1\u09C7\u09A8\u09BF\u09AE \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995",
      "\u09A1\u09BE\u09AC\u09B2 \u09B8\u09CD\u099F\u09BF\u099A\u09BF\u0982 \u0993 \u09AE\u099C\u09AC\u09C1\u09A4 \u09B8\u09CD\u09A8\u09CD\u09AF\u09BE\u09AA \u09AC\u09BE\u099F\u09A8",
      "\u09B8\u09AC \u098B\u09A4\u09C1\u09A4\u09C7 \u09AA\u09B0\u09BE\u09B0 \u0989\u09AA\u09AF\u09CB\u0997\u09C0"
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
        "name": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09A1\u09C7\u09A8\u09BF\u09AE\u09C7\u09B0 \u09B8\u09AB\u099F\u09A8\u09C7\u09B8 \u0993 \u09AB\u09BF\u09A8\u09BF\u09B6\u09BF\u0982 \u0996\u09C1\u09AC \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0\u0964"
      }
    ],
    "stock": 64,
    "sku": "ASBI-DRESS-SHIR",
    "barcode": "880772984715"
  },
  {
    "id": "dress-saree-jamdani-53",
    "name": "Traditional Handloom Jamdani Saree",
    "banglaName": "\u0990\u09A4\u09BF\u09B9\u09CD\u09AF\u09AC\u09BE\u09B9\u09C0 \u09A4\u09BE\u0981\u09A4\u09C7\u09B0 \u099C\u09BE\u09AE\u09A6\u09BE\u09A8\u09BF \u09B6\u09BE\u09DC\u09BF",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 5,
    "reviewsCount": 118,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1606259457951-2aad1ee3ecf2?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1606259457951-2aad1ee3ecf2?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09A8\u09BE\u09B0\u09BE\u09DF\u09A3\u0997\u099E\u09CD\u099C\u09C7\u09B0 \u09A6\u0995\u09CD\u09B7 \u09A4\u09BE\u0981\u09A4\u09BF\u09A6\u09C7\u09B0 \u09B9\u09BE\u09A4\u09C7 \u09AC\u09CB\u09A8\u09BE \u0990\u09A4\u09BF\u09B9\u09CD\u09AF\u09AC\u09BE\u09B9\u09C0 \u09B9\u09BE\u09AB-\u09B8\u09BF\u09B2\u09CD\u0995 \u099C\u09BE\u09AE\u09A6\u09BE\u09A8\u09BF \u09B6\u09BE\u09DC\u09BF\u0964 \u09B8\u09C2\u0995\u09CD\u09B7\u09CD\u09AE \u09AC\u09C1\u099F\u09BF \u0993 \u0986\u0995\u09B0\u09CD\u09B7\u09A3\u09C0\u09DF \u09AA\u09BE\u09DC\u09C7\u09B0 \u0995\u09BE\u099C \u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u0989\u09CE\u09B8\u09AC\u09C7 \u0986\u09AA\u09A8\u09BE\u0995\u09C7 \u0995\u09B0\u09AC\u09C7 \u0985\u09A8\u09A8\u09CD\u09AF\u0964",
    "benefits": [
      "\u09B9\u09BE\u09A4\u09C7 \u09AC\u09CB\u09A8\u09BE \u0986\u09B8\u09B2 \u09A2\u09BE\u0995\u09BE\u0987 \u099C\u09BE\u09AE\u09A6\u09BE\u09A8\u09BF \u09A1\u09BF\u099C\u09BE\u0987\u09A8",
      "\u09E7\u09E8 \u09B9\u09BE\u09A4 \u09B6\u09BE\u09DC\u09BF \u0993 \u09AE\u09CD\u09AF\u09BE\u099A\u09BF\u0982 \u09AC\u09CD\u09B2\u09BE\u0989\u099C \u09AA\u09BF\u09B8 \u09B8\u09B9",
      "\u09B9\u09BE\u09B2\u0995\u09BE \u0993 \u09B8\u09BE\u09B0\u09BE\u09A6\u09BF\u09A8 \u09AA\u09B0\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995"
    ],
    "variants": [
      {
        "size": "\u09E7\u09E8 \u09B9\u09BE\u09A4 (\u09AC\u09CD\u09B2\u09BE\u0989\u099C \u09AA\u09BF\u09B8 \u09B8\u09B9)",
        "price": 3200,
        "originalPrice": 3760,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "\u09A4\u09BE\u09B8\u09A8\u09BF\u09AE \u099C\u09BE\u09A8\u09CD\u09A8\u09BE\u09A4",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B6\u09BE\u09DC\u09BF\u099F\u09BE \u09B9\u09BE\u09A4\u09C7 \u09AA\u09BE\u0993\u09DF\u09BE\u09B0 \u09AA\u09B0 \u09AE\u09A8 \u09AD\u09B0\u09C7 \u0997\u09C7\u099B\u09C7, \u098F\u0995\u09A6\u09AE \u09A8\u09BF\u0996\u09C1\u0981\u09A4 \u0995\u09BE\u099C\u0964"
      }
    ],
    "stock": 15,
    "sku": "ASBI-DRESS-SARE",
    "barcode": "880526739747"
  },
  {
    "id": "dress-saree-silk-54",
    "name": "Festive Katan Silk Saree",
    "banglaName": "\u0989\u09CE\u09B8\u09AC \u09B8\u09CD\u09AA\u09C7\u09B6\u09BE\u09B2 \u0995\u09BE\u09A4\u09BE\u09A8 \u09B8\u09BF\u09B2\u09CD\u0995 \u09B6\u09BE\u09DC\u09BF",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 86,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1606259457945-67dc66271ee6?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1606259457945-67dc66271ee6?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AC\u09BF\u09DF\u09C7 \u0993 \u09AA\u09BE\u09B0\u09CD\u099F\u09BF\u09A4\u09C7 \u09AA\u09B0\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0997\u09B0\u09CD\u099C\u09BF\u09DF\u09BE\u09B8 \u099C\u09B0\u09BF \u09AA\u09BE\u09DC\u09C7\u09B0 \u0995\u09BE\u09A4\u09BE\u09A8 \u09B8\u09BF\u09B2\u09CD\u0995 \u09B6\u09BE\u09DC\u09BF\u0964 \u09B8\u09BF\u09B2\u09CD\u0995\u09C7\u09B0 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0989\u099C\u09CD\u099C\u09CD\u09AC\u09B2\u09A4\u09BE \u0993 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u09A1\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09BE\u09A4\u09BE\u09A8 \u09B8\u09BF\u09B2\u09CD\u0995 \u0993 \u099C\u09B0\u09BF \u09AC\u09C1\u09A8\u09A8",
      "\u0986\u0995\u09B0\u09CD\u09B7\u09A3\u09C0\u09DF \u0986\u0981\u099A\u09B2 \u0993 \u09AC\u09CD\u09B2\u09BE\u0989\u099C \u09AA\u09BF\u09B8",
      "\u0989\u09AA\u09B9\u09BE\u09B0 \u09A6\u09C7\u0993\u09DF\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09AC\u0995\u09CD\u09B8 \u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C\u09BF\u0982"
    ],
    "variants": [
      {
        "size": "\u09E7\u09E8 \u09B9\u09BE\u09A4 (\u09AC\u09CD\u09B2\u09BE\u0989\u099C \u09AA\u09BF\u09B8 \u09B8\u09B9)",
        "price": 3850,
        "originalPrice": 4480,
        "stock": 12
      }
    ],
    "reviews": [
      {
        "name": "\u09A8\u09C1\u09B8\u09B0\u09BE\u09A4 \u099C\u09BE\u09B9\u09BE\u09A8",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09BF\u09DF\u09C7\u09B0 \u09A6\u09BE\u0993\u09DF\u09BE\u09A4\u09C7 \u09AA\u09B0\u09C7\u099B\u09BF\u09B2\u09BE\u09AE, \u09B8\u09AC\u09BE\u0987 \u0996\u09C1\u09AC \u09AA\u09CD\u09B0\u09B6\u0982\u09B8\u09BE \u0995\u09B0\u09C7\u099B\u09C7\u0964"
      }
    ],
    "stock": 12,
    "sku": "ASBI-DRESS-SARE",
    "barcode": "880640046410"
  },
  {
    "id": "dress-kurti-cotton-55",
    "name": "Floral Embroidered Cotton Kurti",
    "banglaName": "\u09AB\u09CD\u09B2\u09CB\u09B0\u09BE\u09B2 \u098F\u09AE\u09AC\u09CD\u09B0\u09AF\u09BC\u09A1\u09BE\u09B0\u09BF \u0995\u099F\u09A8 \u0995\u09C1\u09B0\u09CD\u09A4\u09BF",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 74,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1640747669771-b82a6e40f534?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1640747669771-b82a6e40f534?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u0985\u09AB\u09BF\u09B8, \u09AD\u09BE\u09B0\u09CD\u09B8\u09BF\u099F\u09BF \u09AC\u09BE \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09AF\u09BC\u09BE\u09B2 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09B8\u09AB\u099F \u0995\u099F\u09A8 \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995\u09C7\u09B0 \u0989\u09AA\u09B0 \u09B8\u09C2\u0995\u09CD\u09B7\u09CD\u09AE \u09AB\u09CD\u09B2\u09CB\u09B0\u09BE\u09B2 \u098F\u09AE\u09AC\u09CD\u09B0\u09AF\u09BC\u09A1\u09BE\u09B0\u09BF \u0995\u09B0\u09BE \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u0995\u09C1\u09B0\u09CD\u09A4\u09BF\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u09B8\u09AB\u099F \u09AA\u09BF\u0993\u09B0 \u0995\u099F\u09A8",
      "\u09B9\u09BE\u09A4\u09C7\u09B0 \u0993 \u09AC\u09C1\u0995\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u09A8\u09BF\u0996\u09C1\u0981\u09A4 \u09B8\u09C1\u09A4\u09BE\u09B0 \u0995\u09BE\u099C",
      "\u0997\u09B0\u09AE\u09C7 \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995"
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
        "name": "\u09AE\u09C7\u09B9\u099C\u09BE\u09AC\u09BF\u09A8 \u09B0\u09B9\u09AE\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0995\u09BE\u09AA\u09DC \u0993 \u098F\u09AE\u09AC\u09CD\u09B0\u09AF\u09BC\u09A1\u09BE\u09B0\u09BF \u0996\u09C1\u09AC\u0987 \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0\u0964"
      }
    ],
    "stock": 71,
    "sku": "ASBI-DRESS-KURT",
    "barcode": "880763285329"
  },
  {
    "id": "dress-salwar-3piece-56",
    "name": "Premium Cotton 3-Piece Salwar Kameez",
    "banglaName": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u099F\u09A8 \u09A5\u09CD\u09B0\u09BF-\u09AA\u09BF\u09B8 \u09A1\u09CD\u09B0\u09C7\u09B8",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 92,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09B2\u09A8 \u0995\u099F\u09A8 \u0995\u09BE\u09AE\u09BF\u099C, \u09AE\u09CD\u09AF\u09BE\u099A\u09BF\u0982 \u09B8\u09BE\u09B2\u09CB\u09AF\u09BC\u09BE\u09B0 \u0993 \u09AC\u09DC \u0993\u09DC\u09A8\u09BE (\u09A6\u09C1\u09AA\u09BE\u099F\u09CD\u099F\u09BE) \u09B8\u09B9 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09E9-\u09AA\u09BF\u09B8 \u09A1\u09CD\u09B0\u09C7\u09B8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8\u0964 \u09B0\u0999 \u0993 \u09A1\u09BF\u099C\u09BE\u0987\u09A8\u09C7\u09B0 \u09E7\u09E6\u09E6% \u09A8\u09BF\u09B6\u09CD\u099A\u09DF\u09A4\u09BE\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u09AA\u09BF\u0993\u09B0 \u09B2\u09A8 \u0995\u099F\u09A8 \u09A5\u09CD\u09B0\u09BF-\u09AA\u09BF\u09B8 \u09B8\u09C7\u099F",
      "\u09EB \u09B9\u09BE\u09A4\u09C7\u09B0 \u09AA\u09CD\u09B0\u09B6\u09B8\u09CD\u09A4 \u0993\u09DC\u09A8\u09BE \u0993 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u09B8\u09BE\u09B2\u09CB\u09AF\u09BC\u09BE\u09B0",
      "\u09B0\u0999 \u0993\u09A0\u09BE \u09AC\u09BE \u09B8\u0999\u09CD\u0995\u09C1\u099A\u09BF\u09A4 \u09B9\u0993\u09DF\u09BE\u09B0 \u09AD\u09DF \u09A8\u09C7\u0987"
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
        "name": "\u09B8\u09BE\u09A6\u09BF\u09DF\u09BE \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0993\u09DC\u09A8\u09BE \u0986\u09B0 \u0995\u09BE\u09AE\u09BF\u099C\u09C7\u09B0 \u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u099F \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3\u0964"
      }
    ],
    "stock": 48,
    "sku": "ASBI-DRESS-SALW",
    "barcode": "880714410888"
  },
  {
    "id": "dress-abaya-modest-57",
    "name": "Elegant Black Modest Abaya & Hijab Set",
    "banglaName": "\u098F\u09B2\u09BF\u0997\u09CD\u09AF\u09BE\u09A8\u09CD\u099F \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u0986\u09AC\u09BE\u09AF\u09BC\u09BE \u0993 \u09B9\u09BF\u099C\u09BE\u09AC \u09B8\u09C7\u099F",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 104,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1519554318711-aaf73ece6ff9?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1519554318711-aaf73ece6ff9?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09A6\u09C1\u09AC\u09BE\u0987 \u099A\u09C7\u09B0\u09BF \u09A8\u09BF\u09A6\u09BE \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995\u09C7 \u09A4\u09C8\u09B0\u09BF \u09AE\u09BE\u09B0\u09CD\u099C\u09BF\u09A4 \u0993 \u09A2\u09BF\u09B2\u09C7\u09A2\u09BE\u09B2\u09BE \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u0986\u09AC\u09BE\u09AF\u09BC\u09BE \u09B8\u09BE\u09A5\u09C7 \u09AE\u09CD\u09AF\u09BE\u099A\u09BF\u0982 \u099C\u09B0\u09CD\u099C\u09C7\u099F \u09B9\u09BF\u099C\u09BE\u09AC\u0964 \u09B9\u09BE\u09B2\u0995\u09BE, \u09AC\u09BE\u09A4\u09BE\u09B8 \u099A\u09B2\u09BE\u099A\u09B2\u09AF\u09CB\u0997\u09CD\u09AF \u098F\u09AC\u0982 \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995\u0964",
    "benefits": [
      "\u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u09A6\u09C1\u09AC\u09BE\u0987 \u099A\u09C7\u09B0\u09BF \u09A8\u09BF\u09A6\u09BE \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995",
      "\u09AE\u09CD\u09AF\u09BE\u099A\u09BF\u0982 \u09B9\u09BF\u099C\u09BE\u09AC \u09B8\u09C7\u099F \u09B8\u09B9 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09AA\u09B0\u09CD\u09A6\u09BE\u09B6\u09C0\u09B2 \u09A1\u09BF\u099C\u09BE\u0987\u09A8",
      "\u09B8\u09B9\u099C\u09C7 \u09AD\u09BE\u0981\u099C \u09AA\u09DC\u09C7 \u09A8\u09BE \u0993 \u09A7\u09CB\u09DF\u09BE \u09B8\u09B9\u099C"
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
        "name": "\u0986\u09DF\u09C7\u09B6\u09BE \u09B8\u09BF\u09A6\u09CD\u09A6\u09BF\u0995\u09BE",
        "rating": 5,
        "date": "\u09E7 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0995\u09BE\u09AA\u09DC\u099F\u09BE \u0996\u09C1\u09AC\u0987 \u09B8\u09AB\u099F \u098F\u09AC\u0982 \u09AB\u09B2\u09BF\u0982 \u09A6\u09BE\u09B0\u09C1\u09A3\u0964"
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
    "banglaName": "\u09B8\u09CD\u09AA\u09CB\u09B0\u09CD\u099F\u09B8 \u09B0\u09BE\u09A8\u09BF\u0982 \u09B8\u09CD\u09A8\u09BF\u0995\u09BE\u09B0\u09CD\u09B8 \u099C\u09C1\u09A4\u09BE",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 127,
    "discountPercent": 18,
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09A6\u09CC\u09DC\u09BE\u09A8\u09CB, \u099C\u09BF\u09AE \u0993 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u09B8\u09CD\u09AA\u09CB\u09B0\u09CD\u099F\u09BF \u09B2\u09C1\u0995\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A4\u09C8\u09B0\u09BF \u0995\u09C1\u09B6\u09A8 \u09B8\u09CB\u09B2\u09AF\u09C1\u0995\u09CD\u09A4 \u0985\u09CD\u09AF\u09BE\u09A5\u09B2\u09C7\u099F\u09BF\u0995 \u09B8\u09CD\u09A8\u09BF\u0995\u09BE\u09B0\u09CD\u09B8\u0964 \u09AC\u09BE\u09A4\u09BE\u09B8 \u099A\u09B2\u09BE\u099A\u09B2\u09AF\u09CB\u0997\u09CD\u09AF \u09AE\u09C7\u09B6 \u0986\u09AA\u09BE\u09B0 \u09AA\u09BE\u0995\u09C7 \u09B0\u09BE\u0996\u09C7 \u0998\u09BE\u09AE\u09AE\u09C1\u0995\u09CD\u09A4\u0964",
    "benefits": [
      "\u09B6\u0995-\u0985\u09CD\u09AF\u09BE\u09AC\u099C\u09B0\u09CD\u09AC\u09BF\u0982 \u0987\u09AD\u09BE \u0995\u09C1\u09B6\u09A8 \u09B8\u09CB\u09B2",
      "\u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF-\u09B8\u09CD\u09B2\u09BF\u09AA \u0997\u09CD\u09B0\u09BF\u09AA \u0993 \u09B9\u09BE\u09B2\u0995\u09BE \u0993\u099C\u09A8",
      "\u09B0\u09BE\u09A8\u09BF\u0982 \u0993 \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09AF\u09BC\u09BE\u09B2 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09A6\u09B0\u09CD\u09B6"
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
        "name": "\u09B8\u09BE\u09AC\u09CD\u09AC\u09BF\u09B0 \u09B9\u09CB\u09B8\u09C7\u09A8",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0996\u09C1\u09AC\u0987 \u09B9\u09BE\u09B2\u0995\u09BE \u0986\u09B0 \u09A6\u09CC\u09DC\u09BE\u09A8\u09CB\u09B0 \u099C\u09A8\u09CD\u09AF \u09A6\u09BE\u09B0\u09C1\u09A3\u0964"
      }
    ],
    "stock": 82,
    "sku": "ASBI-DRESS-SHOE",
    "barcode": "880844807554"
  },
  {
    "id": "dress-shoes-white-sneaker-59",
    "name": "Classic White Casual Leather Sneakers",
    "banglaName": "\u09B9\u09CB\u09AF\u09BC\u09BE\u0987\u099F \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09AF\u09BC\u09BE\u09B2 \u09B8\u09CD\u09A8\u09BF\u0995\u09BE\u09B0\u09CD\u09B8",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 143,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u099C\u09BF\u09A8\u09CD\u09B8, \u099A\u09BF\u09A8\u09CB \u09AC\u09BE \u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09AF\u09BC\u09BE\u09B2 \u0986\u0989\u099F\u09AB\u09BF\u099F\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AE\u09BE\u09A8\u09BE\u09A8\u09B8\u0987 \u09AE\u09BF\u09A8\u09BF\u09AE\u09BE\u09B2\u09BF\u09B8\u09CD\u099F \u09B9\u09CB\u09AF\u09BC\u09BE\u0987\u099F \u09B8\u09CD\u09A8\u09BF\u0995\u09BE\u09B0\u09CD\u09B8\u0964 \u09A8\u09B0\u09AE \u0987\u09A8\u09B8\u09CB\u09B2 \u09B8\u09BE\u09B0\u09BE\u09A6\u09BF\u09A8 \u09B9\u09BE\u0981\u099F\u09B2\u09C7\u0993 \u09AA\u09BE \u09AC\u09CD\u09AF\u09A5\u09BE \u09B9\u09A4\u09C7 \u09A6\u09C7\u09DF \u09A8\u09BE\u0964",
    "benefits": [
      "\u09B8\u09B9\u099C\u09C7 \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0\u09AF\u09CB\u0997\u09CD\u09AF \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0986\u09AA\u09BE\u09B0",
      "\u09B8\u09AB\u099F \u09AE\u09C7\u09AE\u09CB\u09B0\u09BF \u09AB\u09CB\u09AE \u0987\u09A8\u09B8\u09CB\u09B2",
      "\u098F\u09AD\u09BE\u09B0\u0997\u09CD\u09B0\u09BF\u09A8 \u09B9\u09CB\u09AF\u09BC\u09BE\u0987\u099F \u09B8\u09CD\u099F\u09BE\u0987\u09B2"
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
        "name": "\u09AE\u09BE\u09B6\u09B0\u09BE\u09AB\u09BF \u0986\u09B9\u09AE\u09C7\u09A6",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09A1\u09CD\u09B0\u09C7\u09B8\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u0996\u09C1\u09AC \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0 \u09AE\u09BE\u09A8\u09BE\u09DF\u0964"
      }
    ],
    "stock": 88,
    "sku": "ASBI-DRESS-SHOE",
    "barcode": "880724575603"
  },
  {
    "id": "dress-shoes-running-60",
    "name": "Lightweight Breathable Walking Shoes",
    "banglaName": "\u09B9\u09BE\u09B2\u0995\u09BE \u0993 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09AF\u09BC\u0995 \u0993\u09AF\u09BC\u09BE\u0995\u09BF\u0982 \u099C\u09C1\u09A4\u09BE",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 68,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B8\u0995\u09BE\u09B2\u09C7\u09B0 \u09B9\u09BE\u0981\u099F\u09BE\u09B9\u09BE\u0981\u099F\u09BF, \u099F\u09CD\u09B0\u09BE\u09AD\u09C7\u09B2\u09BF\u0982 \u0993 \u09A6\u09C0\u09B0\u09CD\u0998\u0995\u09CD\u09B7\u09A3 \u09A6\u09BE\u0981\u09DC\u09BF\u09DF\u09C7 \u09A5\u09BE\u0995\u09BE\u09B0 \u0995\u09BE\u099C\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u0993\u09DF\u09BE\u0995\u09BF\u0982 \u09B6\u09C1\u0964",
    "benefits": [
      "\u0986\u09B2\u09CD\u099F\u09CD\u09B0\u09BE-\u09B2\u09BE\u0987\u099F\u0993\u09DF\u09C7\u099F \u09AB\u09CD\u09B2\u09C7\u0995\u09CD\u09B8\u09BF\u09AC\u09B2 \u09B8\u09CB\u09B2",
      "\u09AC\u09CD\u09B0\u09BF\u09A6\u09C7\u09AC\u09B2 \u09A8\u09BF\u099F\u09C7\u09A1 \u0986\u09AA\u09BE\u09B0",
      "\u09A6\u09C0\u09B0\u09CD\u0998\u09B8\u09CD\u09A5\u09BE\u09AF\u09BC\u09C0 \u09B8\u09C7\u09B2\u09BE\u0987"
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
        "name": "\u0995\u09BE\u09AE\u09B0\u09C1\u099C\u09CD\u099C\u09BE\u09AE\u09BE\u09A8",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09BE\u09AC\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0995\u09BF\u09A8\u09C7\u099B\u09BF, \u0989\u09A8\u09BF \u0996\u09C1\u09AC \u0986\u09B0\u09BE\u09AE \u09AA\u09C7\u09DF\u09C7\u099B\u09C7\u09A8\u0964"
      }
    ],
    "stock": 67,
    "sku": "ASBI-DRESS-SHOE",
    "barcode": "880574107361"
  },
  {
    "id": "dress-shoes-black-leather-61",
    "name": "Classic Black Formal Leather Shoes",
    "banglaName": "\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u09AB\u09B0\u09AE\u09BE\u09B2 \u09B2\u09C7\u09A6\u09BE\u09B0 \u099C\u09C1\u09A4\u09BE",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 89,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1629937757554-84e1271f0507?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1629937757554-84e1271f0507?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09E7\u09E6\u09E6% \u0996\u09BE\u0981\u099F\u09BF \u0997\u09B0\u09C1\u09B0 \u099A\u09BE\u09AE\u09DC\u09BE\u09DF \u09A4\u09C8\u09B0\u09BF \u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u09AB\u09B0\u09AE\u09BE\u09B2 \u099C\u09C1\u09A4\u09BE\u0964 \u0985\u09AB\u09BF\u09B8, \u0995\u09B0\u09CD\u09AA\u09CB\u09B0\u09C7\u099F \u09AE\u09BF\u099F\u09BF\u0982 \u0993 \u0985\u09A8\u09C1\u09B7\u09CD\u09A0\u09BE\u09A8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AA\u09BE\u09B0\u09AB\u09C7\u0995\u09CD\u099F\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u099C\u09C7\u09A8\u09C1\u0987\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u0986\u09AA\u09BE\u09B0 \u0993 \u09B2\u09BE\u0987\u09A8\u09BF\u0982",
      "\u09AE\u099C\u09AC\u09C1\u09A4 \u09B0\u09BE\u09AC\u09BE\u09B0 \u0986\u0989\u099F\u09B8\u09CB\u09B2",
      "\u0985\u09AB\u09BF\u09B8 \u0993 \u09AA\u09BE\u09B0\u09CD\u099F\u09BF\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u09B2\u09BF\u0997\u09CD\u09AF\u09BE\u09A8\u09CD\u099F \u09B2\u09C1\u0995"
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
        "name": "\u09AE\u09CB\u09B8\u09CD\u09A4\u09AB\u09BE \u0995\u09BE\u09AE\u09BE\u09B2",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0986\u09B8\u09B2 \u099A\u09BE\u09AE\u09DC\u09BE\u09B0 \u099C\u09C1\u09A4\u09BE, \u09AB\u09BF\u09A8\u09BF\u09B6\u09BF\u0982 \u0996\u09C1\u09AC \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0\u0964"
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
    "banglaName": "\u09AC\u09CD\u09B0\u09BE\u0989\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u09B2\u09CB\u09AB\u09BE\u09B0\u09CD\u09B8 \u099C\u09C1\u09A4\u09BE",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 71,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1595388710140-e7b90300ec73?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1595388710140-e7b90300ec73?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B9\u09BE\u09A4\u09C7 \u09B8\u09C7\u09B2\u09BE\u0987 \u0995\u09B0\u09BE \u09AC\u09CD\u09B0\u09BE\u0989\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u09B2\u09CB\u09AB\u09BE\u09B0\u09CD\u09B8\u0964 \u09AA\u09BE\u099E\u09CD\u099C\u09BE\u09AC\u09BF \u09AC\u09BE \u099A\u09BF\u09A8\u09CB \u09AA\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09B0\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u0993 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995\u0964",
    "benefits": [
      "\u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u0995\u09CD\u09B0\u09BE\u09AB\u099F\u09C7\u09A1 \u09B8\u09AB\u099F \u09B2\u09C7\u09A6\u09BE\u09B0",
      "\u09B8\u09CD\u09B2\u09BF\u09AA-\u0985\u09A8 \u0987\u099C\u09BF \u0993\u09DF\u09CD\u09AF\u09BE\u09B0 \u09A1\u09BF\u099C\u09BE\u0987\u09A8",
      "\u09A6\u09C0\u09B0\u09CD\u0998\u09A6\u09BF\u09A8 \u099F\u09C7\u0995\u09B8\u0987"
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
        "name": "\u0986\u09A6\u09A8\u09BE\u09A8 \u09B6\u09BE\u0995\u09BF\u09B2",
        "rating": 5,
        "date": "\u09EC \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AA\u09BE\u099E\u09CD\u099C\u09BE\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09B0\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09A6\u09BE\u09B0\u09C1\u09A3 \u09B9\u09DF\u09C7\u099B\u09C7\u0964"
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
    "banglaName": "\u09AE\u09BF\u09A8\u09BF\u09AE\u09BE\u09B2\u09BF\u09B8\u09CD\u099F \u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u098F\u09A8\u09BE\u09B2\u0997 \u0998\u09DC\u09BF",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 98,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B8\u09CD\u09B2\u09BF\u09AE \u09A1\u09BE\u09DF\u09BE\u09B2 \u0993 \u099C\u09BE\u09AA\u09BE\u09A8\u09BF\u099C \u0995\u09CB\u09DF\u09BE\u09B0\u09CD\u099F\u099C \u09AE\u09C1\u09AD\u09AE\u09C7\u09A8\u09CD\u099F \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u09AE\u09BF\u09A8\u09BF\u09AE\u09BE\u09B2\u09BF\u09B8\u09CD\u099F \u09B0\u09BF\u09B8\u09CD\u099F\u0993\u09DF\u09BE\u099A\u0964 \u09AB\u09B0\u09AE\u09BE\u09B2 \u098F\u09AC\u0982 \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09DF\u09BE\u09B2 \u0989\u09AD\u09DF \u09AA\u09CB\u09B6\u09BE\u0995\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7\u0987 \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u09AE\u09BE\u09A8\u09BE\u09DF\u0964",
    "benefits": [
      "\u09B8\u09A0\u09BF\u0995 \u09B8\u09AE\u09DF\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u099C\u09BE\u09AA\u09BE\u09A8\u09BF\u099C \u0995\u09CB\u09DF\u09BE\u09B0\u09CD\u099F\u099C \u09AE\u09C1\u09AD\u09AE\u09C7\u09A8\u09CD\u099F",
      "\u0993\u09DF\u09BE\u099F\u09BE\u09B0 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u099F \u0993 \u09B8\u09CD\u0995\u09CD\u09B0\u09CD\u09AF\u09BE\u099A-\u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7\u09C0 \u0997\u09CD\u09B2\u09BE\u09B8",
      "\u0997\u09BF\u09AB\u099F \u09AC\u0995\u09CD\u09B8 \u09B8\u09B9 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF"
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
        "name": "\u0986\u09B8\u09BF\u09AB \u09AE\u09BE\u09B9\u09AE\u09C1\u09A6",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0996\u09C1\u09AC\u0987 \u09B8\u09CD\u09B2\u09BF\u09AE \u098F\u09AC\u0982 \u098F\u09B2\u09BF\u0997\u09CD\u09AF\u09BE\u09A8\u09CD\u099F \u09B2\u09C1\u0995\u09C7\u09B0 \u0998\u09DC\u09BF\u0964"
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
    "banglaName": "\u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u0995\u09CD\u09B0\u09CB\u09A8\u09CB\u0997\u09CD\u09B0\u09BE\u09AB \u09B9\u09BE\u09A4\u0998\u09DC\u09BF",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 76,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1792552728426-01971d490df1?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1792552728426-01971d490df1?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AE\u09BE\u09B2\u09CD\u099F\u09BF-\u09AB\u09BE\u0982\u09B6\u09A8 \u0995\u09CD\u09B0\u09CB\u09A8\u09CB\u0997\u09CD\u09B0\u09BE\u09AB \u09A1\u09BE\u09DF\u09BE\u09B2 \u0993 \u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2 \u099A\u09C7\u0987\u09A8 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u09B9\u09BE\u09A4\u0998\u09DC\u09BF\u0964 \u09AC\u09CD\u09AF\u0995\u09CD\u09A4\u09BF\u09A4\u09CD\u09AC\u09C7 \u09AF\u09CB\u0997 \u0995\u09B0\u09C7 \u0986\u09AD\u09BF\u099C\u09BE\u09A4\u09CD\u09AF\u09C7\u09B0 \u099B\u09CB\u0981\u09DF\u09BE\u0964",
    "benefits": [
      "\u09AE\u09B0\u09BF\u099A\u09BE\u09B0\u09CB\u09A7\u09C0 \u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2 \u0995\u09C7\u09B8 \u0993 \u09AC\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1",
      "\u09A1\u09C7\u099F \u0993 \u0995\u09CD\u09B0\u09CB\u09A8\u09CB\u0997\u09CD\u09B0\u09BE\u09AB \u09B8\u09BE\u09AC-\u09A1\u09BE\u09DF\u09BE\u09B2",
      "\u09E9\u09E6 \u09AE\u09BF\u099F\u09BE\u09B0 \u0993\u09DF\u09BE\u099F\u09BE\u09B0 \u09AA\u09CD\u09B0\u09C1\u09AB"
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
        "name": "\u09B6\u09B0\u09BF\u09AB\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B9\u09BE\u09A4\u09C7 \u09A6\u09BF\u09B2\u09C7 \u0985\u09A8\u09C7\u0995 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09AB\u09BF\u09B2 \u09B9\u09DF\u0964"
      }
    ],
    "stock": 20,
    "sku": "ASBI-ACC-WATCH-",
    "barcode": "880360135747"
  },
  {
    "id": "acc-watch-leather-strap-65",
    "name": "Vintage Brown Leather Strap Watch",
    "banglaName": "\u09AD\u09BF\u09A8\u09CD\u099F\u09C7\u099C \u09B2\u09C7\u09A6\u09BE\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA \u0998\u09DC\u09BF",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 62,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1793274678255-cb5569427c88?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1793274678255-cb5569427c88?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B8\u09AB\u099F \u099C\u09C7\u09A8\u09C1\u0987\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA \u0993 \u09AD\u09BF\u09A8\u09CD\u099F\u09C7\u099C \u09B0\u09CB\u09AE\u09BE\u09A8 \u09A1\u09BE\u09DF\u09BE\u09B2\u09C7\u09B0 \u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u0998\u09DC\u09BF\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u0985\u09AB\u09BF\u09B8 \u0993 \u0986\u09A1\u09CD\u09A1\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u099A\u09AE\u09CE\u0995\u09BE\u09B0\u0964",
    "benefits": [
      "\u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u099A\u09BE\u09AE\u09DC\u09BE\u09B0 \u09AC\u09C7\u09B2\u09CD\u099F",
      "\u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF-\u0997\u09CD\u09B2\u09C7\u09DF\u09BE\u09B0 \u09AE\u09BF\u09A8\u09BE\u09B0\u09C7\u09B2 \u0997\u09CD\u09B2\u09BE\u09B8",
      "\u09E7 \u09AC\u099B\u09B0\u09C7\u09B0 \u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u0993\u09DF\u09BE\u09B0\u09C7\u09A8\u09CD\u099F\u09BF"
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
        "name": "\u09B0\u09BE\u09B9\u09BE\u09A4 \u0995\u09AC\u09BF\u09B0",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09C7\u09B2\u09CD\u099F\u099F\u09BE \u0996\u09C1\u09AC \u09A8\u09B0\u09AE, \u09B9\u09BE\u09A4\u09C7 \u09AA\u09B0\u09A4\u09C7 \u0986\u09B0\u09BE\u09AE\u0964"
      }
    ],
    "stock": 25,
    "sku": "ASBI-ACC-WATCH-",
    "barcode": "880715617622"
  },
  {
    "id": "acc-watch-black-dial-66",
    "name": "Executive Black Dial Quartz Watch",
    "banglaName": "\u098F\u0995\u09CD\u09B8\u09BF\u0995\u09BF\u0989\u099F\u09BF\u09AD \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u09A1\u09BE\u09DF\u09BE\u09B2 \u0998\u09DC\u09BF",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 84,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1777457900943-7fd2f7c42529?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1777457900943-7fd2f7c42529?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AE\u09CD\u09AF\u09BE\u099F \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u09A1\u09BE\u09DF\u09BE\u09B2 \u0993 \u09B8\u09CD\u09B2\u09BF\u09AE \u09AE\u09C7\u099F\u09BE\u09B2 \u09AC\u09A1\u09BF\u09B0 \u098F\u0995\u09CD\u09B8\u09BF\u0995\u09BF\u0989\u099F\u09BF\u09AD \u0998\u09DC\u09BF\u0964 \u09B8\u09CD\u09AF\u09C1\u099F \u09AC\u09BE \u09AB\u09B0\u09AE\u09BE\u09B2 \u09B6\u09BE\u09B0\u09CD\u099F\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09A6\u09BE\u09B0\u09C1\u09A3 \u09AE\u09BE\u09A8\u09BE\u09DF\u0964",
    "benefits": [
      "\u09AE\u09CD\u09AF\u09BE\u099F \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u09AB\u09BF\u09A8\u09BF\u09B6\u09BF\u0982 \u0993 \u09B2\u09C1\u09AE\u09BF\u09A8\u09BE\u09B8 \u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09B8",
      "\u09B9\u09BE\u09B2\u0995\u09BE \u0993\u099C\u09A8 \u0993 \u099F\u09C7\u0995\u09B8\u0987 \u09AC\u09BF\u09B2\u09CD\u09A1",
      "\u0989\u09AA\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09A6\u09B0\u09CD\u09B6"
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
        "name": "\u09AE\u09BE\u09B9\u09AC\u09C1\u09AC \u0986\u09B2\u09AE",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u09A1\u09BE\u09DF\u09BE\u09B2\u099F\u09BE \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u09A6\u09C7\u0996\u09A4\u09C7\u0964"
      }
    ],
    "stock": 22,
    "sku": "ASBI-ACC-WATCH-",
    "barcode": "880316163822"
  },
  {
    "id": "acc-watch-rosegold-67",
    "name": "Women's Rose Gold Mesh Wristwatch",
    "banglaName": "\u0989\u0987\u09AE\u09C7\u09A8\u09CD\u09B8 \u09B0\u09CB\u099C \u0997\u09CB\u09B2\u09CD\u09A1 \u0998\u09DC\u09BF",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 79,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1772949399823-dcd1678fcce7?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1772949399823-dcd1678fcce7?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09A8\u09BE\u09B0\u09C0\u09A6\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AC\u09BF\u09B6\u09C7\u09B7\u09AD\u09BE\u09AC\u09C7 \u09A1\u09BF\u099C\u09BE\u0987\u09A8 \u0995\u09B0\u09BE \u09B0\u09CB\u099C \u0997\u09CB\u09B2\u09CD\u09A1 \u09AE\u09C7\u09B6 \u09B8\u09CD\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA\u09C7\u09B0 \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u09B9\u09BE\u09A4\u0998\u09DC\u09BF\u0964 \u09B6\u09BE\u09DC\u09BF, \u0995\u09C1\u09B0\u09CD\u09A4\u09BF \u09AC\u09BE \u0993\u09DF\u09C7\u09B8\u09CD\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09AC \u09A1\u09CD\u09B0\u09C7\u09B8\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7\u0987 \u09AE\u09BE\u09A8\u09BE\u09A8\u09B8\u0987\u0964",
    "benefits": [
      "\u0985\u09CD\u09AF\u09BE\u09A1\u099C\u09BE\u09B8\u09CD\u099F\u09C7\u09AC\u09B2 \u09AE\u09CD\u09AF\u09BE\u0997\u09A8\u09C7\u099F\u09BF\u0995 \u09AE\u09C7\u09B6 \u09B8\u09CD\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA",
      "\u0995\u09BE\u09B2\u09BE\u09B0 \u09AB\u09C7\u09A1-\u09AA\u09CD\u09B0\u09C1\u09AB \u09B0\u09CB\u099C \u0997\u09CB\u09B2\u09CD\u09A1 \u0995\u09CB\u099F\u09BF\u0982",
      "\u09B9\u09BE\u09B2\u0995\u09BE \u0993 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995"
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
        "name": "\u09B2\u09BE\u09AE\u09BF\u09DF\u09BE \u09A4\u09BE\u09AC\u09BE\u09B8\u09B8\u09C1\u09AE",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0997\u09BF\u09AB\u099F \u09A6\u09C7\u0993\u09DF\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09BF\u09DF\u09C7\u099B\u09BF\u09B2\u09BE\u09AE, \u0996\u09C1\u09AC \u09AA\u099B\u09A8\u09CD\u09A6 \u0995\u09B0\u09C7\u099B\u09C7\u0964"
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
    "banglaName": "\u0993\u09DF\u09BE\u099F\u09BE\u09B0\u09AA\u09CD\u09B0\u09C1\u09AB \u09B2\u09CD\u09AF\u09BE\u09AA\u099F\u09AA \u09AC\u09CD\u09AF\u09BE\u0995\u09AA\u09CD\u09AF\u09BE\u0995",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 135,
    "discountPercent": 16,
    "image": "https://images.unsplash.com/photo-1523469202498-5aca1ea1184b?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1523469202498-5aca1ea1184b?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09E7\u09EB.\u09EC \u0987\u099E\u09CD\u099A\u09BF \u09B2\u09CD\u09AF\u09BE\u09AA\u099F\u09AA \u0995\u09AE\u09CD\u09AA\u09BE\u09B0\u09CD\u099F\u09AE\u09C7\u09A8\u09CD\u099F, \u0987\u0989\u098F\u09B8\u09AC\u09BF \u099A\u09BE\u09B0\u09CD\u099C\u09BF\u0982 \u09AA\u09CB\u09B0\u09CD\u099F \u098F\u09AC\u0982 \u0993\u09DF\u09BE\u099F\u09BE\u09B0\u09AA\u09CD\u09B0\u09C1\u09AB \u0985\u0995\u09CD\u09B8\u09AB\u09CB\u09B0\u09CD\u09A1 \u0995\u09BE\u09AA\u09DC\u09C7\u09B0 \u0986\u09A7\u09C1\u09A8\u09BF\u0995 \u09AC\u09CD\u09AF\u09BE\u0995\u09AA\u09CD\u09AF\u09BE\u0995\u0964 \u0985\u09AB\u09BF\u09B8, \u09AD\u09BE\u09B0\u09CD\u09B8\u09BF\u099F\u09BF \u0993 \u099F\u09CD\u09B0\u09BE\u09AD\u09C7\u09B2\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09B8\u09C7\u09B0\u09BE\u0964",
    "benefits": [
      "\u09AC\u09C3\u09B7\u09CD\u099F\u09BF \u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7\u09C0 \u0993\u09DF\u09BE\u099F\u09BE\u09B0\u09AA\u09CD\u09B0\u09C1\u09AB \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995",
      "\u09AA\u09CD\u09AF\u09BE\u09A1\u09C7\u09A1 \u09B2\u09CD\u09AF\u09BE\u09AA\u099F\u09AA \u09B8\u09CD\u09B2\u09BF\u09AD \u0993 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u09AC\u09CD\u09AF\u09BE\u0995 \u09B8\u09BE\u09AA\u09CB\u09B0\u09CD\u099F",
      "\u098F\u0995\u09CD\u09B8\u099F\u09BE\u09B0\u09CD\u09A8\u09BE\u09B2 \u0987\u0989\u098F\u09B8\u09AC\u09BF \u099A\u09BE\u09B0\u09CD\u099C\u09BF\u0982 \u09AA\u09CB\u09B0\u09CD\u099F"
    ],
    "variants": [
      {
        "size": '25L (15.6" Laptop)',
        "price": 1550,
        "originalPrice": 1850,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "\u09B8\u09BE\u09DF\u09C7\u09AE \u099A\u09CC\u09A7\u09C1\u09B0\u09C0",
        "rating": 5,
        "date": "\u09E7 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B2\u09CD\u09AF\u09BE\u09AA\u099F\u09AA \u0993 \u09AC\u0987\u09AA\u09A4\u09CD\u09B0 \u09A8\u09BF\u09DF\u09C7 \u09AF\u09BE\u09A4\u09BE\u09DF\u09BE\u09A4\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0996\u09C1\u09AC \u09AE\u099C\u09AC\u09C1\u09A4\u0964"
      }
    ],
    "stock": 35,
    "sku": "ASBI-ACC-BAG-LA",
    "barcode": "880537917586"
  },
  {
    "id": "acc-bag-leather-tote-69",
    "name": "Women's Classic Leather Tote Handbag",
    "banglaName": "\u0989\u0987\u09AE\u09C7\u09A8\u09CD\u09B8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u099F\u09CB\u099F \u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09AC\u09CD\u09AF\u09BE\u0997",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 94,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0989\u099A\u09CD\u099A\u09AE\u09BE\u09A8\u09C7\u09B0 \u09AA\u09BF\u0987\u0989 \u09B2\u09C7\u09A6\u09BE\u09B0 \u0993 \u09AA\u09CD\u09B0\u09B6\u09B8\u09CD\u09A4 \u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u099C\u09BE\u09DF\u0997\u09BE\u09B8\u09B9 \u09A8\u09BE\u09B0\u09C0\u09A6\u09C7\u09B0 \u098F\u09B2\u09BF\u0997\u09CD\u09AF\u09BE\u09A8\u09CD\u099F \u099F\u09CB\u099F \u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09AC\u09CD\u09AF\u09BE\u0997\u0964 \u0985\u09AB\u09BF\u09B8 \u0993 \u09B6\u09AA\u09BF\u0982\u09DF\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u09B8\u0999\u09CD\u0997\u09C0\u0964",
    "benefits": [
      "\u09B8\u09AB\u099F \u0993 \u099F\u09C7\u0995\u09B8\u0987 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09B2\u09C7\u09A6\u09BE\u09B0 \u09AB\u09BF\u09A8\u09BF\u09B6",
      "\u09AE\u09BE\u09B2\u09CD\u099F\u09BF\u09AA\u09B2 \u099C\u09BF\u09AA\u09BE\u09B0 \u09AA\u0995\u09C7\u099F \u0993 \u099F\u09CD\u09AF\u09BE\u09AC\u09B2\u09C7\u099F \u09B8\u09CD\u09B2\u09BF\u09AD",
      "\u09AE\u099C\u09AC\u09C1\u09A4 \u09B6\u09CB\u09B2\u09CD\u09A1\u09BE\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA"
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
        "name": "\u09A4\u09BE\u09B9\u09BF\u09DF\u09BE \u09A8\u09C2\u09B0",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0996\u09C1\u09AC\u0987 \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0 \u0993 \u09AA\u09CD\u09B0\u09B6\u09B8\u09CD\u09A4 \u09AC\u09CD\u09AF\u09BE\u0997\u0964"
      }
    ],
    "stock": 26,
    "sku": "ASBI-ACC-BAG-LE",
    "barcode": "880102423270"
  },
  {
    "id": "acc-bag-travel-backpack-70",
    "name": "Outdoor Multi-Pocket Travel Backpack",
    "banglaName": "\u0986\u0989\u099F\u09A1\u09CB\u09B0 \u099F\u09CD\u09B0\u09BE\u09AD\u09C7\u09B2 \u09AC\u09CD\u09AF\u09BE\u0995\u09AA\u09CD\u09AF\u09BE\u0995",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 67,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09E9\u09EB \u09B2\u09BF\u099F\u09BE\u09B0 \u09A7\u09BE\u09B0\u09A3\u0995\u09CD\u09B7\u09AE\u09A4\u09BE\u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8 \u09AE\u09BE\u09B2\u09CD\u099F\u09BF-\u09AA\u0995\u09C7\u099F \u099F\u09CD\u09B0\u09BE\u09AD\u09C7\u09B2 \u09AC\u09CD\u09AF\u09BE\u0995\u09AA\u09CD\u09AF\u09BE\u0995\u0964 \u09AD\u09CD\u09B0\u09AE\u09A3 \u0993 \u099F\u09CD\u09AF\u09C1\u09B0\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09E8-\u09E9 \u09A6\u09BF\u09A8\u09C7\u09B0 \u0995\u09BE\u09AA\u09DC \u0993 \u09AA\u09CD\u09B0\u09DF\u09CB\u099C\u09A8\u09C0\u09DF \u099C\u09BF\u09A8\u09BF\u09B8 \u09B8\u09B9\u099C\u09C7\u0987 \u09B0\u09BE\u0996\u09BE \u09AF\u09BE\u09DF\u0964",
    "benefits": [
      "\u09AC\u09DC \u09E9\u09EB \u09B2\u09BF\u099F\u09BE\u09B0 \u0995\u09CD\u09AF\u09BE\u09AA\u09BE\u09B8\u09BF\u099F\u09BF",
      "\u09B9\u09C7\u09AD\u09BF-\u09A1\u09BF\u0989\u099F\u09BF \u099C\u09BF\u09AA\u09BE\u09B0 \u0993 \u0993\u09DF\u09BE\u099F\u09BE\u09B0-\u09B0\u09C7\u09AA\u09C7\u09B2\u09C7\u09A8\u09CD\u099F \u0995\u09CB\u099F\u09BF\u0982",
      "\u09AC\u09CD\u09B0\u09BF\u09A6\u09C7\u09AC\u09B2 \u09AE\u09C7\u09B8 \u09B6\u09CB\u09B2\u09CD\u09A1\u09BE\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA"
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
        "name": "\u09B9\u09BE\u09AC\u09BF\u09AC\u09C1\u09B0 \u09B0\u09B9\u09AE\u09BE\u09A8",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B8\u09BE\u099C\u09C7\u0995 \u099F\u09CD\u09AF\u09C1\u09B0\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09C7\u099B\u09BF, \u09A6\u09BE\u09B0\u09C1\u09A3 \u09AC\u09CD\u09AF\u09BE\u0997\u0964"
      }
    ],
    "stock": 20,
    "sku": "ASBI-ACC-BAG-TR",
    "barcode": "880417514554"
  },
  {
    "id": "acc-bag-crossbody-71",
    "name": "Stylish Leather Crossbody Sling Bag",
    "banglaName": "\u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u09B2\u09C7\u09A6\u09BE\u09B0 \u0995\u09CD\u09B0\u09B8\u09AC\u09A1\u09BF \u09AC\u09CD\u09AF\u09BE\u0997",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 58,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1495091932580-1e3d65691a5d?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1495091932580-1e3d65691a5d?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AB\u09CB\u09A8, \u0993\u09DF\u09BE\u09B2\u09C7\u099F, \u099A\u09BE\u09AC\u09BF \u0993 \u09AA\u09BE\u0993\u09DF\u09BE\u09B0 \u09AC\u09CD\u09AF\u09BE\u0982\u0995 \u09AC\u09B9\u09A8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0995\u09AE\u09AA\u09CD\u09AF\u09BE\u0995\u09CD\u099F \u0993 \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u0995\u09CD\u09B0\u09B8\u09AC\u09A1\u09BF \u09B8\u09CD\u09B2\u09BF\u0982 \u09AC\u09CD\u09AF\u09BE\u0997\u0964",
    "benefits": [
      "\u09B9\u09BE\u09B2\u0995\u09BE \u0993 \u09B8\u09B9\u099C\u09C7 \u09AC\u09B9\u09A8\u09AF\u09CB\u0997\u09CD\u09AF",
      "\u0985\u09CD\u09AF\u09BE\u09A1\u099C\u09BE\u09B8\u09CD\u099F\u09C7\u09AC\u09B2 \u0995\u09CD\u09B0\u09B8\u09AC\u09A1\u09BF \u09B8\u09CD\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA",
      "\u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF-\u09B8\u09CD\u0995\u09CD\u09B0\u09CD\u09AF\u09BE\u099A \u09B2\u09C7\u09A6\u09BE\u09B0 \u099F\u09C7\u0995\u09CD\u09B8\u099A\u09BE\u09B0"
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
        "name": "\u09A8\u09BE\u09AB\u09BF\u09B8\u09BE \u09A4\u09BE\u09B8\u09A8\u09BF\u09AE",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09A1\u09C7\u0987\u09B2\u09BF \u0987\u0989\u099C\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0996\u09C1\u09AC \u0995\u09BF\u0989\u099F \u0993 \u0995\u09BE\u099C\u09C7\u09B0\u0964"
      }
    ],
    "stock": 30,
    "sku": "ASBI-ACC-BAG-CR",
    "barcode": "880243863332"
  },
  {
    "id": "acc-bag-office-briefcase-72",
    "name": "Executive Leather Office Bag",
    "banglaName": "\u0985\u09AB\u09BF\u09B8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0 \u09AC\u09CD\u09AF\u09BE\u0997",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 63,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1567357244786-35edb9b5e9a9?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1567357244786-35edb9b5e9a9?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0995\u09B0\u09CD\u09AA\u09CB\u09B0\u09C7\u099F \u0993 \u0985\u09AB\u09BF\u09B8\u09BF\u09DF\u09BE\u09B2 \u0995\u09BE\u099C\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09B2\u09CD\u09AF\u09BE\u09AA\u099F\u09AA \u0993 \u09A1\u0995\u09C1\u09AE\u09C7\u09A8\u09CD\u099F\u09B8 \u09AC\u09B9\u09A8\u09C7\u09B0 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09B2\u09C7\u09A6\u09BE\u09B0 \u09AE\u09C7\u09B8\u09C7\u099E\u09CD\u099C\u09BE\u09B0 \u09AC\u09CD\u09AF\u09BE\u0997\u0964",
    "benefits": [
      "\u09E7\u09EB \u0987\u099E\u09CD\u099A\u09BF \u09B2\u09CD\u09AF\u09BE\u09AA\u099F\u09AA \u0993 \u09AB\u09BE\u0987\u09B2 \u09B9\u09CB\u09B2\u09CD\u09A1\u09BE\u09B0",
      "\u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2 \u0993 \u09A1\u09BF\u099F\u09BE\u099A\u09C7\u09AC\u09B2 \u09B6\u09CB\u09B2\u09CD\u09A1\u09BE\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA",
      "\u09AA\u09CD\u09B0\u09AB\u09C7\u09B6\u09A8\u09BE\u09B2 \u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09AB\u09BF\u09A8\u09BF\u09B6"
    ],
    "variants": [
      {
        "size": '15" Briefcase',
        "price": 2350,
        "originalPrice": 2760,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "\u09A4\u09CC\u09B9\u09BF\u09A6\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "date": "\u09E7 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
        "comment": "\u0985\u09AB\u09BF\u09B8\u09C7 \u09A8\u09BF\u09DF\u09C7 \u09AF\u09BE\u0993\u09DF\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0996\u09C1\u09AC \u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1\u0964"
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
    "banglaName": "\u0996\u09BE\u0981\u099F\u09BF \u099A\u09BE\u09AE\u09DC\u09BE\u09B0 \u09AA\u09C1\u09B0\u09C1\u09B7\u09A6\u09C7\u09B0 \u09AE\u09BE\u09A8\u09BF\u09AC\u09CD\u09AF\u09BE\u0997",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 115,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1579014135336-204aa2f9a7b5?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1579014135336-204aa2f9a7b5?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09E7\u09E6\u09E6% \u0996\u09BE\u0981\u099F\u09BF \u0997\u09B0\u09C1\u09B0 \u099A\u09BE\u09AE\u09DC\u09BE\u09DF \u09A4\u09C8\u09B0\u09BF \u09B8\u09CD\u09B2\u09BF\u09AE \u09AC\u09BE\u0987-\u09AB\u09CB\u09B2\u09CD\u09A1 \u09AE\u09BE\u09A8\u09BF\u09AC\u09CD\u09AF\u09BE\u0997\u0964 \u09EE\u099F\u09BF \u0995\u09BE\u09B0\u09CD\u09A1 \u09B8\u09CD\u09B2\u099F, \u09E8\u099F\u09BF \u09A8\u09CB\u099F \u0995\u09AE\u09CD\u09AA\u09BE\u09B0\u09CD\u099F\u09AE\u09C7\u09A8\u09CD\u099F \u0993 \u0986\u09B0\u098F\u09AB\u0986\u0987\u09A1\u09BF \u09AA\u09CD\u09B0\u09CB\u099F\u09C7\u0995\u09B6\u09A8 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u09AB\u09C1\u09B2-\u0997\u09CD\u09B0\u09C7\u0987\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0",
      "RFID \u0995\u09BE\u09B0\u09CD\u09A1 \u09AA\u09CD\u09B0\u09CB\u099F\u09C7\u0995\u09B6\u09A8 \u09AA\u09CD\u09B0\u09AF\u09C1\u0995\u09CD\u09A4\u09BF",
      "\u0997\u09BF\u09AB\u099F \u09AC\u0995\u09CD\u09B8 \u09B8\u09B9 \u09AA\u09CD\u09AF\u09BE\u0995\u09BF\u0982"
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
        "name": "\u0986\u09B0\u09BF\u09AB\u09C1\u09B0 \u09B0\u09B9\u09AE\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u099A\u09BE\u09AE\u09DC\u09BE\u099F\u09BE \u0986\u09B8\u09B2, \u09B9\u09BE\u09A4\u09C7 \u09A8\u09BF\u09B2\u09C7\u0987 \u09AC\u09CB\u099D\u09BE \u09AF\u09BE\u09DF\u0964"
      }
    ],
    "stock": 45,
    "sku": "ASBI-ACC-WALLET",
    "barcode": "880373232513"
  },
  {
    "id": "acc-sunglasses-aviator-74",
    "name": "Polarized UV400 Aviator Sunglasses",
    "banglaName": "\u09AA\u09CB\u09B2\u09BE\u09B0\u09BE\u0987\u099C\u09A1 \u098F\u09AD\u09BF\u09AF\u09BC\u09C7\u099F\u09B0 \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 82,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u099A\u09CB\u0996\u0995\u09C7 \u09B0\u09CB\u09A6\u09C7\u09B0 \u0995\u09CD\u09B7\u09A4\u09BF\u0995\u09B0 UV \u09B0\u09B6\u09CD\u09AE\u09BF \u09A5\u09C7\u0995\u09C7 \u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BF\u09A4 \u09B0\u09BE\u0996\u09A4\u09C7 \u09AA\u09CB\u09B2\u09BE\u09B0\u09BE\u0987\u099C\u09A1 \u09B2\u09C7\u09A8\u09CD\u09B8\u09AF\u09C1\u0995\u09CD\u09A4 \u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u098F\u09AD\u09BF\u09AF\u09BC\u09C7\u099F\u09B0 \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8\u0964 \u09A1\u09CD\u09B0\u09BE\u0987\u09AD\u09BF\u0982 \u0993 \u0986\u0989\u099F\u09A1\u09CB\u09B0\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09B8\u09C7\u09B0\u09BE\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% UV400 \u09AA\u09CD\u09B0\u09CB\u099F\u09C7\u0995\u09B6\u09A8 \u0993 \u09AA\u09CB\u09B2\u09BE\u09B0\u09BE\u0987\u099C\u09A1 \u09B2\u09C7\u09A8\u09CD\u09B8",
      "\u09B9\u09BE\u09B2\u0995\u09BE \u09AE\u09C7\u099F\u09BE\u09B2 \u09AB\u09CD\u09B0\u09C7\u09AE",
      "\u09B9\u09BE\u09B0\u09CD\u09A1 \u0995\u09C7\u09B8 \u0993 \u0995\u09CD\u09B2\u09BF\u09A8\u09BF\u0982 \u0995\u09CD\u09B2\u09A5 \u09AB\u09CD\u09B0\u09BF"
    ],
    "variants": [
      {
        "size": "Standard Fit",
        "price": 850,
        "originalPrice": 1e3,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "\u09B8\u09BE\u09B2\u09AE\u09BE\u09A8 \u09B6\u09BE\u09B9",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09BE\u0987\u0995 \u099A\u09BE\u09B2\u09BE\u09A8\u09CB\u09B0 \u09B8\u09AE\u09DF \u09B0\u09CB\u09A6\u09C7\u09B0 \u099D\u09B2\u0995 \u098F\u0995\u09A6\u09AE \u0986\u099F\u0995\u09BE\u09DF\u0964"
      }
    ],
    "stock": 40,
    "sku": "ASBI-ACC-SUNGLA",
    "barcode": "880467465517"
  },
  {
    "id": "acc-sunglasses-classic-75",
    "name": "Retro Square UV Protection Sunglasses",
    "banglaName": "\u09B0\u09C7\u099F\u09CD\u09B0\u09CB \u09B8\u09CD\u0995\u09AF\u09BC\u09BE\u09B0 \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 56,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1584036553516-bf83210aa16c?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1584036553516-bf83210aa16c?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0986\u09A7\u09C1\u09A8\u09BF\u0995 \u09B0\u09C7\u099F\u09CD\u09B0\u09CB \u09B8\u09CD\u0995\u09AF\u09BC\u09BE\u09B0 \u09AB\u09CD\u09B0\u09C7\u09AE\u09C7\u09B0 \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8, \u09AF\u09BE \u099B\u09C7\u09B2\u09C7 \u0993 \u09AE\u09C7\u09DF\u09C7 \u0989\u09AD\u09DF\u09C7\u09B0 \u099A\u09C7\u09B9\u09BE\u09B0\u09BE\u09A4\u09C7\u0987 \u099A\u09AE\u09CE\u0995\u09BE\u09B0 \u09AE\u09BE\u09A8\u09BF\u09DF\u09C7 \u09AF\u09BE\u09DF\u0964",
    "benefits": [
      "\u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF-\u09B0\u09BF\u09AB\u09CD\u09B2\u09C7\u0995\u09CD\u099F\u09BF\u09AD UV400 \u09B2\u09C7\u09A8\u09CD\u09B8",
      "\u099F\u09C7\u0995\u09B8\u0987 \u0985\u09CD\u09AF\u09BE\u09B8\u09BF\u099F\u09C7\u099F \u09AB\u09CD\u09B0\u09C7\u09AE",
      "\u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u09AA\u09CD\u09B0\u09CB\u099F\u09C7\u0995\u09CD\u099F\u09BF\u09AD \u09AA\u09BE\u0989\u099A \u09B8\u09B9"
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
        "name": "\u09A4\u09BE\u09A8\u099C\u09BF\u09AE \u0986\u09B9\u09AE\u09C7\u09A6",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0996\u09C1\u09AC\u0987 \u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u09B2\u09C1\u0995 \u09A6\u09C7\u09DF\u0964"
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
    "banglaName": "\u09B0\u09AF\u09BC\u09CD\u09AF\u09BE\u09B2 \u0989\u09A6 \u0993 \u09AE\u09BE\u09B8\u09CD\u0995 \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 109,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1744367848791-90dd0fcafd66?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1744367848791-90dd0fcafd66?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u098F\u09B0\u09BE\u09AC\u09BF\u09DF\u09BE\u09A8 \u0989\u09A6, \u0985\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09BE\u09B0 \u0993 \u09B9\u09CB\u09DF\u09BE\u0987\u099F \u09AE\u09BE\u09B8\u09CD\u0995\u09C7\u09B0 \u09AE\u09BF\u09B6\u09CD\u09B0\u09A3\u09C7 \u09A4\u09C8\u09B0\u09BF \u09A6\u09C0\u09B0\u09CD\u0998\u09B8\u09CD\u09A5\u09BE\u09DF\u09C0 \u09B0\u09BE\u099C\u0995\u09C0\u09DF \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE\u0964 \u098F\u0995\u09AC\u09BE\u09B0 \u09B8\u09CD\u09AA\u09CD\u09B0\u09C7 \u0995\u09B0\u09B2\u09C7 \u09E7\u09E8-\u09E7\u09EC \u0998\u09A3\u09CD\u099F\u09BE \u0998\u09CD\u09B0\u09BE\u09A3 \u09B8\u09CD\u09A5\u09BE\u09DF\u09C0 \u09A5\u09BE\u0995\u09C7\u0964",
    "benefits": [
      "\u09E7\u09E8+ \u0998\u09A3\u09CD\u099F\u09BE \u09B8\u09CD\u09A5\u09BE\u09DF\u09C0 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09B8\u09C1\u09AC\u09BE\u09B8",
      "\u0985\u09CD\u09AF\u09BE\u09B2\u0995\u09CB\u09B9\u09B2-\u09AB\u09CD\u09B0\u09BF \u0993 \u09A4\u09CD\u09AC\u0995\u09AC\u09BE\u09A8\u09CD\u09A7\u09AC \u09AB\u09B0\u09CD\u09AE\u09C1\u09B2\u09BE",
      "\u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u0997\u09CD\u09B2\u09BE\u09B8 \u09AC\u09CB\u09A4\u09B2"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 1290,
        "originalPrice": 1520,
        "stock": 30
      },
      {
        "size": "\u09E7\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 2250,
        "originalPrice": 2650,
        "stock": 18
      }
    ],
    "reviews": [
      {
        "name": "\u099C\u09C1\u09A8\u09BE\u09DF\u09C7\u09A6 \u0986\u09B2 \u09B9\u09BE\u09AC\u09BF\u09AC",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0998\u09CD\u09B0\u09BE\u09A3\u099F\u09BE \u098F\u0995\u09A6\u09AE \u09B0\u09BE\u099C\u0995\u09C0\u09DF \u098F\u09AC\u0982 \u0985\u09A8\u09C7\u0995\u0995\u09CD\u09B7\u09A3 \u09A5\u09BE\u0995\u09C7\u0964"
      }
    ],
    "stock": 48,
    "sku": "ASBI-ACC-PERFUM",
    "barcode": "880379668252"
  },
  {
    "id": "acc-perfume-signature-77",
    "name": "Classic Fresh Aqua Eau de Parfum",
    "banglaName": "\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09AB\u09CD\u09B0\u09C7\u09B6 \u0985\u09CD\u09AF\u09BE\u0995\u09C1\u09AF\u09BC\u09BE \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE",
    "category": "accessories",
    "categoryBangla": "\u09AC\u09CD\u09AF\u09BE\u0997, \u0998\u09DC\u09BF \u0993 \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u09B8\u09C7\u09B8\u09B0\u09BF\u099C",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 77,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1784822041170-a4268e371062?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1784822041170-a4268e371062?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B8\u09A4\u09C7\u099C \u09B8\u09BE\u0987\u099F\u09CD\u09B0\u09BE\u09B8, \u09B8\u09BF \u09AC\u09CD\u09B0\u09BF\u099C \u0993 \u0989\u09A1\u09BF \u09A8\u09CB\u099F\u09C7\u09B0 \u09B8\u09AE\u09A8\u09CD\u09AC\u09DF\u09C7 \u09A4\u09C8\u09B0\u09BF \u09AB\u09CD\u09B0\u09C7\u09B6 \u0985\u09CD\u09AF\u09BE\u0995\u09C1\u09DF\u09BE \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u0985\u09AB\u09BF\u09B8 \u0993 \u0997\u09B0\u09AE\u09C7\u09B0 \u09A6\u09BF\u09A8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AA\u09BE\u09B0\u09AB\u09C7\u0995\u09CD\u099F\u0964",
    "benefits": [
      "\u09B0\u09BF\u09AB\u09CD\u09B0\u09C7\u09B6\u09BF\u0982 \u0993 \u09AE\u09C3\u09A6\u09C1 \u0985\u09AD\u09BF\u099C\u09BE\u09A4 \u0998\u09CD\u09B0\u09BE\u09A3",
      "\u0989\u099A\u09CD\u099A \u0995\u09A8\u09B8\u09C7\u09A8\u099F\u09CD\u09B0\u09C7\u09B6\u09A8\u09C7\u09B0 Eau de Parfum",
      "\u0995\u09BE\u09AA\u09DC\u09C7 \u09A6\u09BE\u0997 \u09AB\u09C7\u09B2\u09C7 \u09A8\u09BE"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 1450,
        "originalPrice": 1650,
        "stock": 28
      },
      {
        "size": "\u09E7\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 2490,
        "originalPrice": 2850,
        "stock": 15
      }
    ],
    "reviews": [
      {
        "name": "\u09AB\u09DF\u09B8\u09BE\u09B2 \u09AE\u09BE\u09B9\u09AE\u09C1\u09A6",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0985\u09AB\u09BF\u09B8\u09C7 \u09AF\u09BE\u0993\u09DF\u09BE\u09B0 \u0986\u0997\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09BF, \u0996\u09C1\u09AC \u09AB\u09CD\u09B0\u09C7\u09B6 \u09B2\u09BE\u0997\u09C7\u0964"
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
    "banglaName": "\u099A\u09BE\u09B0\u0995\u09CB\u09B2 \u09A1\u09BF\u09AA \u0995\u09CD\u09B2\u09BF\u09A8 \u09AB\u09C7\u09B8\u0993\u09DF\u09BE\u09B6",
    "category": "personalcare",
    "categoryBangla": "\u09AC\u09BF\u0989\u099F\u09BF \u0993 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 92,
    "discountPercent": 15,
    "image": "https://plus.unsplash.com/premium_photo-1679046948909-ab47e96082e7?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://plus.unsplash.com/premium_photo-1679046948909-ab47e96082e7?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0985\u09CD\u09AF\u09BE\u0995\u09CD\u099F\u09BF\u09AD\u09C7\u099F\u09C7\u09A1 \u09AC\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09C1 \u099A\u09BE\u09B0\u0995\u09CB\u09B2 \u0993 \u09A8\u09BF\u09AE \u098F\u0995\u09CD\u09B8\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u0995\u09CD\u099F \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u09A1\u09BF\u09AA \u0995\u09CD\u09B2\u09BF\u09A8\u099C\u09BF\u0982 \u09AB\u09C7\u09B8\u0993\u09DF\u09BE\u09B6\u0964 \u09AE\u09C1\u0996\u09C7\u09B0 \u0985\u09A4\u09BF\u09B0\u09BF\u0995\u09CD\u09A4 \u09A4\u09C7\u09B2, \u09A7\u09C1\u09B2\u09BE\u09AC\u09BE\u09B2\u09BF \u0993 \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995\u09B9\u09C7\u09A1\u09B8 \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7\u0964",
    "benefits": [
      "\u09B2\u09CB\u09AE\u0995\u09C2\u09AA\u09C7\u09B0 \u0997\u09AD\u09C0\u09B0 \u09A5\u09C7\u0995\u09C7 \u09AE\u09DF\u09B2\u09BE \u0993 \u09A4\u09C7\u09B2 \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u0995\u09B0\u09C7",
      "\u09AA\u09CD\u09AF\u09BE\u09B0\u09BE\u09AC\u09C7\u09A8 \u0993 \u09B8\u09BE\u09B2\u09AB\u09C7\u099F \u09AE\u09C1\u0995\u09CD\u09A4 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A6 \u09AB\u09B0\u09CD\u09AE\u09C1\u09B2\u09BE",
      "\u09B8\u09AC \u09A7\u09B0\u09A8\u09C7\u09B0 \u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0989\u09AA\u09AF\u09CB\u0997\u09C0"
    ],
    "variants": [
      {
        "size": "\u09E7\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 320,
        "originalPrice": 380,
        "stock": 45
      },
      {
        "size": "\u09E8\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 580,
        "originalPrice": 680,
        "stock": 25
      }
    ],
    "reviews": [
      {
        "name": "\u09B8\u09BE\u09AC\u09CD\u09AC\u09BF\u09B0 \u0986\u09B9\u09AE\u09C7\u09A6",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AE\u09C1\u0996 \u098F\u0995\u09A6\u09AE \u09AB\u09CD\u09B0\u09C7\u09B6 \u0993 \u09A4\u09C7\u09B2\u09AE\u09C1\u0995\u09CD\u09A4 \u09B0\u09BE\u0996\u09C7\u0964"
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
    "banglaName": "\u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8 \u09B8\u09BF \u09AC\u09CD\u09B0\u09BE\u0987\u099F\u09C7\u09A8\u09BF\u0982 \u09AB\u09C7\u09B8\u0993\u09DF\u09BE\u09B6",
    "category": "personalcare",
    "categoryBangla": "\u09AC\u09BF\u0989\u099F\u09BF \u0993 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 84,
    "discountPercent": 12,
    "image": "https://plus.unsplash.com/premium_photo-1674739375749-7efe56fc8bbb?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://plus.unsplash.com/premium_photo-1674739375749-7efe56fc8bbb?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8-\u09B8\u09BF \u0993 \u0985\u09B0\u09C7\u099E\u09CD\u099C \u09AA\u09BF\u09B2 \u098F\u0995\u09CD\u09B8\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u0995\u09CD\u099F \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u099C\u09C7\u09B2 \u09AB\u09C7\u09B8\u0993\u09DF\u09BE\u09B6\u0964 \u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u09B0\u09CB\u09A6\u09C7 \u09AA\u09CB\u09DC\u09BE \u0995\u09BE\u09B2\u099A\u09C7 \u09AD\u09BE\u09AC \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0989\u099C\u09CD\u099C\u09CD\u09AC\u09B2\u09A4\u09BE \u09AB\u09BF\u09B0\u09BF\u09DF\u09C7 \u0986\u09A8\u09C7\u0964",
    "benefits": [
      "\u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u0989\u099C\u09CD\u099C\u09CD\u09AC\u09B2\u09A4\u09BE \u09AC\u09BE\u09DC\u09BE\u09DF \u0993 \u09A6\u09BE\u0997 \u09B9\u09BE\u09B2\u0995\u09BE \u0995\u09B0\u09C7",
      "\u09A4\u09CD\u09AC\u0995 \u09B6\u09C1\u09B7\u09CD\u0995 \u09A8\u09BE \u0995\u09B0\u09C7\u0987 \u09AE\u09DF\u09C7\u09B6\u09CD\u099A\u09BE\u09B0 \u09A7\u09B0\u09C7 \u09B0\u09BE\u0996\u09C7",
      "\u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u0995\u09C7\u09AE\u09BF\u0995\u09CD\u09AF\u09BE\u09B2 \u0993 \u09AC\u09CD\u09B2\u09BF\u099A \u09AE\u09C1\u0995\u09CD\u09A4"
    ],
    "variants": [
      {
        "size": "\u09E7\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 350,
        "originalPrice": 400,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "\u09AE\u09BF\u09AE \u0986\u0995\u09CD\u09A4\u09BE\u09B0",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09C7 \u09B8\u09CD\u0995\u09BF\u09A8 \u0985\u09A8\u09C7\u0995 \u0997\u09CD\u09B2\u09CB \u0995\u09B0\u099B\u09C7\u0964"
      }
    ],
    "stock": 40,
    "sku": "ASBI-CARE-FACEW",
    "barcode": "880308554111"
  },
  {
    "id": "care-facewash-teatree-80",
    "name": "Tea Tree Oil Control Face Wash",
    "banglaName": "\u099F\u09BF \u099F\u09CD\u09B0\u09BF \u0985\u09CD\u09AF\u09BE\u0995\u09A8\u09C7 \u0995\u09A8\u09CD\u099F\u09CD\u09B0\u09CB\u09B2 \u09AB\u09C7\u09B8\u0993\u09DF\u09BE\u09B6",
    "category": "personalcare",
    "categoryBangla": "\u09AC\u09BF\u0989\u099F\u09BF \u0993 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 69,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0985\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B2\u09BF\u09DF\u09BE\u09A8 \u099F\u09BF \u099F\u09CD\u09B0\u09BF \u0985\u09DF\u09C7\u09B2 \u0993 \u09B8\u09CD\u09AF\u09BE\u09B2\u09BF\u09B8\u09BF\u09B2\u09BF\u0995 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF-\u0985\u09CD\u09AF\u09BE\u0995\u09A8\u09C7 \u09AB\u09C7\u09B8\u0993\u09DF\u09BE\u09B6\u0964 \u09AC\u09CD\u09B0\u09A3 \u0993 \u09B0\u200D\u09CD\u09AF\u09BE\u09B6 \u0995\u09AE\u09BE\u09A4\u09C7 \u09A6\u09BE\u09B0\u09C1\u09A3 \u0995\u09BE\u09B0\u09CD\u09AF\u0995\u09B0\u0964",
    "benefits": [
      "\u09AC\u09CD\u09B0\u09A3 \u0993 \u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u09AA\u09CD\u09B0\u09A6\u09BE\u09B9 \u0995\u09AE\u09BE\u09DF",
      "\u0985\u09A4\u09BF\u09B0\u09BF\u0995\u09CD\u09A4 \u09B8\u09BF\u09AC\u09BE\u09AE \u09A8\u09BF\u09DF\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3 \u0995\u09B0\u09C7",
      "\u09A6\u09C8\u09A8\u09A8\u09CD\u09A6\u09BF\u09A8 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AE\u09C3\u09A6\u09C1 \u09AB\u09B0\u09CD\u09AE\u09C1\u09B2\u09BE"
    ],
    "variants": [
      {
        "size": "\u09E7\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 340,
        "originalPrice": 380,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "\u09A4\u09BE\u09A8\u099C\u09BF\u09B2\u09BE \u09B9\u0995",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09CD\u09B0\u09A3\u09C7\u09B0 \u09B8\u09AE\u09B8\u09CD\u09AF\u09BE \u0985\u09A8\u09C7\u0995\u099F\u09BE\u0987 \u0995\u09AE\u09C7 \u0997\u09C7\u099B\u09C7\u0964"
      }
    ],
    "stock": 35,
    "sku": "ASBI-CARE-FACEW",
    "barcode": "880420953167"
  },
  {
    "id": "care-facewash-honey-81",
    "name": "Organic Honey & Oat Gentle Face Wash",
    "banglaName": "\u09AE\u09A7\u09C1 \u0993 \u0993\u099F\u09B8 \u099C\u09C7\u09A8\u09CD\u099F\u09B2 \u09AB\u09C7\u09B8\u0993\u09DF\u09BE\u09B6",
    "category": "personalcare",
    "categoryBangla": "\u09AC\u09BF\u0989\u099F\u09BF \u0993 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 57,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0996\u09BE\u0981\u099F\u09BF \u09AE\u09A7\u09C1 \u0993 \u0993\u099F\u09AE\u09BF\u09B2\u09C7\u09B0 \u09A8\u09BF\u09B0\u09CD\u09AF\u09BE\u09B8\u09C7 \u09A4\u09C8\u09B0\u09BF \u09B8\u09C7\u09A8\u09CD\u09B8\u09BF\u099F\u09BF\u09AD \u0993 \u09B6\u09C1\u09B7\u09CD\u0995 \u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AE\u09CB\u09B2\u09BE\u09DF\u09C7\u09AE \u09AB\u09C7\u09B8\u0993\u09DF\u09BE\u09B6\u0964",
    "benefits": [
      "\u09B6\u09C1\u09B7\u09CD\u0995 \u0993 \u09B8\u0982\u09AC\u09C7\u09A6\u09A8\u09B6\u09C0\u09B2 \u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09A6\u09B0\u09CD\u09B6",
      "\u09A4\u09CD\u09AC\u0995\u0995\u09C7 \u09A8\u09B0\u09AE \u0993 \u0995\u09CB\u09AE\u09B2 \u09B0\u09BE\u0996\u09C7",
      "\u09B8\u09CB\u09AA-\u09AB\u09CD\u09B0\u09BF \u0993 \u09AA\u09BF\u098F\u0987\u099A \u09AC\u09CD\u09AF\u09BE\u09B2\u09C7\u09A8\u09CD\u09B8\u09A1"
    ],
    "variants": [
      {
        "size": "\u09E7\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 310,
        "originalPrice": 350,
        "stock": 38
      }
    ],
    "reviews": [
      {
        "name": "\u09AB\u09BE\u09B0\u09B9\u09BE\u09A8\u09BE \u0987\u09DF\u09BE\u09B8\u09AE\u09BF\u09A8",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AE\u09C1\u0996 \u09A7\u09CB\u09DF\u09BE\u09B0 \u09AA\u09B0 \u098F\u0995\u09A6\u09AE \u099F\u09BE\u09A8 \u09A7\u09B0\u09C7 \u09A8\u09BE\u0964"
      }
    ],
    "stock": 38,
    "sku": "ASBI-CARE-FACEW",
    "barcode": "880777075238"
  },
  {
    "id": "care-shampoo-herbal-82",
    "name": "Herbal Amla & Shikakai Anti-Hairfall Shampoo",
    "banglaName": "\u09B9\u09BE\u09B0\u09CD\u09AC\u09BE\u09B2 \u0986\u09AE\u09B2\u09BE \u0993 \u09B6\u09BF\u0995\u09BE\u0995\u09BE\u0987 \u09B6\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA\u09C1",
    "category": "personalcare",
    "categoryBangla": "\u09AC\u09BF\u0989\u099F\u09BF \u0993 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 103,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1713434638446-13b4a15b728e?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1713434638446-13b4a15b728e?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0986\u09AE\u09B2\u0995\u09BF, \u09B6\u09BF\u0995\u09BE\u0995\u09BE\u0987, \u09B0\u09BF\u09A0\u09BE \u0993 \u09AD\u09C3\u0999\u09CD\u0997\u09B0\u09BE\u099C\u09C7\u09B0 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09A8\u09BF\u09B0\u09CD\u09AF\u09BE\u09B8\u09C7 \u09A4\u09C8\u09B0\u09BF \u09B8\u09BE\u09B2\u09AB\u09C7\u099F-\u09AE\u09C1\u0995\u09CD\u09A4 \u09B9\u09BE\u09B0\u09CD\u09AC\u09BE\u09B2 \u09B6\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA\u09C1\u0964 \u099A\u09C1\u09B2 \u09AA\u09DC\u09BE \u09B0\u09CB\u09A7 \u0995\u09B0\u09C7 \u099A\u09C1\u09B2\u0995\u09C7 \u0995\u09B0\u09C7 \u0998\u09A8 \u0993 \u09AE\u099C\u09AC\u09C1\u09A4\u0964",
    "benefits": [
      "\u099A\u09C1\u09B2 \u09AA\u09DC\u09BE \u0995\u09AE\u09BE\u09DF \u0993 \u0997\u09CB\u09DC\u09BE \u09B6\u0995\u09CD\u09A4 \u0995\u09B0\u09C7",
      "\u0996\u09C1\u09B6\u0995\u09BF \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7 \u0993 \u099A\u09C1\u09B2 \u09B8\u09BF\u09B2\u09CD\u0995\u09BF \u09B0\u09BE\u0996\u09C7",
      "SLS \u098F\u09AC\u0982 \u09AA\u09CD\u09AF\u09BE\u09B0\u09BE\u09AC\u09C7\u09A8 \u09AE\u09C1\u0995\u09CD\u09A4"
    ],
    "variants": [
      {
        "size": "\u09E8\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 420,
        "originalPrice": 495,
        "stock": 40
      },
      {
        "size": "\u09EA\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 780,
        "originalPrice": 920,
        "stock": 20
      }
    ],
    "reviews": [
      {
        "name": "\u09B0\u09BF\u09AA\u09BE \u0986\u0995\u09CD\u09A4\u09BE\u09B0",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u099A\u09C1\u09B2 \u09AA\u09DC\u09BE \u0985\u09A8\u09C7\u0995 \u0995\u09AE\u09C7\u099B\u09C7 \u098F\u09AC\u0982 \u099A\u09C1\u09B2 \u09AC\u09C7\u09B6 \u099D\u09B0\u099D\u09B0\u09C7 \u09A5\u09BE\u0995\u09C7\u0964"
      }
    ],
    "stock": 60,
    "sku": "ASBI-CARE-SHAMP",
    "barcode": "880593325517"
  },
  {
    "id": "care-shampoo-onion-83",
    "name": "Red Onion & Black Seed Hair Growth Shampoo",
    "banglaName": "\u09AA\u09C7\u0981\u09AF\u09BC\u09BE\u099C \u0993 \u0995\u09BE\u09B2\u09CB\u099C\u09BF\u09B0\u09BE \u09B6\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA\u09C1",
    "category": "personalcare",
    "categoryBangla": "\u09AC\u09BF\u0989\u099F\u09BF \u0993 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 88,
    "discountPercent": 14,
    "image": "https://plus.unsplash.com/premium_photo-1670537994863-5ad53a3214e0?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://plus.unsplash.com/premium_photo-1670537994863-5ad53a3214e0?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B2\u09BE\u09B2 \u09AA\u09C7\u0981\u09DF\u09BE\u099C\u09C7\u09B0 \u09B8\u09BE\u09B2\u09AB\u09BE\u09B0 \u0993 \u0995\u09BE\u09B2\u09CB\u099C\u09BF\u09B0\u09BE \u09A4\u09C7\u09B2\u09C7\u09B0 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u0997\u09C1\u09A3\u09C7 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u09B9\u09C7\u09DF\u09BE\u09B0 \u0997\u09CD\u09B0\u09CB\u09A5 \u09B6\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA\u09C1\u0964 \u09A8\u09A4\u09C1\u09A8 \u099A\u09C1\u09B2 \u0997\u099C\u09BE\u09A4\u09C7 \u0993 \u099A\u09C1\u09B2\u09C7\u09B0 \u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF \u09AB\u09C7\u09B0\u09BE\u09A4\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995\u0964",
    "benefits": [
      "\u09A8\u09A4\u09C1\u09A8 \u099A\u09C1\u09B2 \u0997\u099C\u09BE\u09A4\u09C7 \u09B8\u09BE\u09B9\u09BE\u09AF\u09CD\u09AF \u0995\u09B0\u09C7",
      "\u099A\u09C1\u09B2\u09C7\u09B0 \u0986\u0997\u09BE \u09AB\u09BE\u099F\u09BE \u09B0\u09CB\u09A7 \u0995\u09B0\u09C7",
      "\u0995\u09CB\u09A8\u09CB \u09A4\u09C0\u09AC\u09CD\u09B0 \u0997\u09A8\u09CD\u09A7 \u09A8\u09C7\u0987"
    ],
    "variants": [
      {
        "size": "\u09E8\u09EB\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 450,
        "originalPrice": 525,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "\u09A8\u09BE\u0988\u09AE\u09BE \u09B8\u09C1\u09B2\u09A4\u09BE\u09A8\u09BE",
        "rating": 5,
        "date": "\u09EC \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09A6\u09BE\u09B0\u09C1\u09A3 \u09B6\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA\u09C1, \u099A\u09C1\u09B2 \u09AC\u09C7\u09B6 \u09A8\u09B0\u09AE \u09B9\u09DF\u0964"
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
    "banglaName": "\u09B0\u09CB\u099C\u09AE\u09C7\u09B0\u09BF \u0993 \u0986\u09AE\u09A8\u09CD\u09A1 \u09B9\u09C7\u09DF\u09BE\u09B0 \u0985\u09DF\u09C7\u09B2",
    "category": "personalcare",
    "categoryBangla": "\u09AC\u09BF\u0989\u099F\u09BF \u0993 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 95,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1630077318421-5ceace7f0676?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1630077318421-5ceace7f0676?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0995\u09CB\u09B2\u09CD\u09A1-\u09AA\u09CD\u09B0\u09C7\u09B8\u09A1 \u09B0\u09CB\u099C\u09AE\u09C7\u09B0\u09BF \u098F\u09B8\u09C7\u09A8\u09B6\u09BF\u09DF\u09BE\u09B2 \u0985\u09DF\u09C7\u09B2, \u09B8\u09C1\u0987\u099F \u0986\u09AE\u09A8\u09CD\u09A1 \u0993 \u09A8\u09BE\u09B0\u09BF\u0995\u09C7\u09B2 \u09A4\u09C7\u09B2\u09C7\u09B0 \u09AE\u09BF\u09B6\u09CD\u09B0\u09A3\u0964 \u099A\u09C1\u09B2\u09C7\u09B0 \u09AB\u09B2\u09BF\u0995\u09B2 \u09B8\u0995\u09CD\u09B0\u09BF\u09DF \u0995\u09B0\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u099A\u09C1\u09B2 \u09AC\u09DC \u0995\u09B0\u09A4\u09C7 \u09B8\u09BE\u09B9\u09BE\u09AF\u09CD\u09AF \u0995\u09B0\u09C7\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0996\u09BE\u0981\u099F\u09BF \u09AD\u09C7\u09B7\u099C \u09A4\u09C7\u09B2\u09C7\u09B0 \u09B8\u09AE\u09A8\u09CD\u09AC\u09DF",
      "\u09AE\u09BE\u09A5\u09BE\u09B0 \u09A4\u09CD\u09AC\u0995\u09C7 \u09B0\u0995\u09CD\u09A4 \u09B8\u099E\u09CD\u099A\u09BE\u09B2\u09A8 \u09AC\u09BE\u09DC\u09BE\u09DF",
      "\u09B9\u09BE\u09B2\u0995\u09BE \u0993 \u099A\u099F\u099A\u099F\u09C7 \u09AD\u09BE\u09AC\u09B9\u09C0\u09A8"
    ],
    "variants": [
      {
        "size": "\u09E7\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 390,
        "originalPrice": 460,
        "stock": 40
      },
      {
        "size": "\u09E8\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 740,
        "originalPrice": 870,
        "stock": 22
      }
    ],
    "reviews": [
      {
        "name": "\u09B6\u09BE\u09AE\u09C0\u09AE\u09BE \u0986\u0995\u09CD\u09A4\u09BE\u09B0",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09C7\u09AC\u09BF \u09B9\u09C7\u09DF\u09BE\u09B0 \u0997\u099C\u09BE\u099A\u09CD\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u09A4\u09C7\u09B2\u0964"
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
    "banglaName": "\u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8 \u09B8\u09BF \u0997\u09CD\u09B2\u09CB \u09B8\u09BF\u09B0\u09BE\u09AE",
    "category": "personalcare",
    "categoryBangla": "\u09AC\u09BF\u0989\u099F\u09BF \u0993 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 76,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1583931858330-2971be4211ba?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1583931858330-2971be4211ba?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B9\u09BE\u09DF\u09BE\u09B2\u09C1\u09B0\u09A8\u09BF\u0995 \u0985\u09CD\u09AF\u09BE\u09B8\u09BF\u09A1 \u0993 \u09E8\u09E6% \u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8-\u09B8\u09BF \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u09AB\u09C7\u09B8 \u09B8\u09BF\u09B0\u09BE\u09AE\u0964 \u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u09AC\u09B2\u09BF\u09B0\u09C7\u0996\u09BE \u0993 \u0995\u09BE\u09B2\u099A\u09C7 \u09A6\u09BE\u0997 \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7 \u09A4\u09BE\u09B0\u09C1\u09A3\u09CD\u09AF \u09A7\u09B0\u09C7 \u09B0\u09BE\u0996\u09C7\u0964",
    "benefits": [
      "\u0995\u09CB\u09B2\u09BE\u099C\u09C7\u09A8 \u0989\u09CE\u09AA\u09BE\u09A6\u09A8 \u09AC\u09BE\u09DC\u09BE\u09DF \u0993 \u09A4\u09CD\u09AC\u0995 \u099F\u09BE\u09A8\u099F\u09BE\u09A8 \u0995\u09B0\u09C7",
      "\u0997\u09AD\u09C0\u09B0 \u09B9\u09BE\u0987\u09A1\u09CD\u09B0\u09C7\u09B6\u09A8 \u0993 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0997\u09CD\u09B2\u09CB",
      "\u09A6\u09CD\u09B0\u09C1\u09A4 \u09A4\u09CD\u09AC\u0995\u09C7 \u09AE\u09BF\u09B6\u09C7 \u09AF\u09BE\u09DF"
    ],
    "variants": [
      {
        "size": "\u09E9\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 550,
        "originalPrice": 650,
        "stock": 30
      }
    ],
    "reviews": [
      {
        "name": "\u0985\u09B0\u09CD\u09AA\u09BF\u09A4\u09BE \u09B8\u09C7\u09A8",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09A6\u09C1\u0987 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u0987 \u09A6\u09BE\u0997 \u0985\u09A8\u09C7\u0995\u099F\u09BE \u09B9\u09BE\u09B2\u0995\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964"
      }
    ],
    "stock": 30,
    "sku": "ASBI-CARE-SERUM",
    "barcode": "880914852509"
  },
  {
    "id": "care-sunscreen-spf50-86",
    "name": "Broad Spectrum Matte Sunscreen SPF 50+",
    "banglaName": "\u09AE\u09CD\u09AF\u09BE\u099F \u09B8\u09BE\u09A8\u09B8\u09CD\u0995\u09CD\u09B0\u09BF\u09A8 SPF 50+",
    "category": "personalcare",
    "categoryBangla": "\u09AC\u09BF\u0989\u099F\u09BF \u0993 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 82,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1640269974484-bdde0af439ef?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1640269974484-bdde0af439ef?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0995\u09CB\u09A8\u09CB \u09B9\u09CB\u09DF\u09BE\u0987\u099F \u0995\u09BE\u09B8\u09CD\u099F \u099B\u09BE\u09DC\u09BE \u0986\u09B2\u09CD\u099F\u09CD\u09B0\u09BE-\u09B2\u09BE\u0987\u099F \u09AE\u09CD\u09AF\u09BE\u099F \u09B8\u09BE\u09A8\u09B8\u09CD\u0995\u09CD\u09B0\u09BF\u09A8\u0964 UVA \u0993 UVB \u09B0\u09B6\u09CD\u09AE\u09BF \u09A5\u09C7\u0995\u09C7 \u09A4\u09CD\u09AC\u0995\u0995\u09C7 \u09EE \u0998\u09A3\u09CD\u099F\u09BE \u09AA\u09B0\u09CD\u09AF\u09A8\u09CD\u09A4 \u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BE \u09A6\u09C7\u09DF\u0964",
    "benefits": [
      "\u09A8\u09CB \u09B9\u09CB\u09DF\u09BE\u0987\u099F \u0995\u09BE\u09B8\u09CD\u099F \u0993 \u09A8\u09A8-\u0997\u09CD\u09B0\u09BF\u099C\u09BF \u09AB\u09B0\u09CD\u09AE\u09C1\u09B2\u09BE",
      "SPF 50+ PA++++ \u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BE",
      "\u0998\u09BE\u09AE \u0993 \u09AA\u09BE\u09A8\u09BF \u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7\u09C0"
    ],
    "variants": [
      {
        "size": "\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 480,
        "originalPrice": 545,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "\u09B8\u09C1\u09AE\u09BE\u0987\u09DF\u09BE \u09AC\u09BF\u09A8\u09A4\u09C7",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u098F\u0995\u09A6\u09AE \u09B9\u09BE\u09B2\u0995\u09BE \u0993 \u0985\u09DF\u09C7\u09B2\u09BF \u09AB\u09BF\u09B2 \u09B9\u09DF \u09A8\u09BE\u0964"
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
    "banglaName": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09AC\u09BF\u09DF\u09BE\u09B0\u09CD\u09A1 \u0997\u09CD\u09B0\u09CB\u09A5 \u0985\u09DF\u09C7\u09B2",
    "category": "personalcare",
    "categoryBangla": "\u09AC\u09BF\u0989\u099F\u09BF \u0993 \u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 61,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1673350963997-fc802e774580?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1673350963997-fc802e774580?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0986\u09B0\u09CD\u0997\u09BE\u09A8 \u0985\u09DF\u09C7\u09B2, \u099C\u09CB\u099C\u09CB\u09AC\u09BE \u0985\u09DF\u09C7\u09B2 \u0993 \u09B8\u09BF\u09A1\u09BE\u09B0\u0989\u09A1 \u09A8\u09BF\u09B0\u09CD\u09AF\u09BE\u09B8\u09C7 \u09A4\u09C8\u09B0\u09BF \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09AC\u09BF\u09DF\u09BE\u09B0\u09CD\u09A1 \u0985\u09DF\u09C7\u09B2\u0964 \u09A6\u09BE\u09DC\u09BF \u09A8\u09B0\u09AE, \u0998\u09A8 \u0993 \u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09BF\u09AF\u09C1\u0995\u09CD\u09A4 \u09B0\u09BE\u0996\u09C7\u0964",
    "benefits": [
      "\u09A6\u09BE\u09DC\u09BF\u09B0 \u09B0\u09C1\u0995\u09CD\u09B7\u09A4\u09BE \u0993 \u099A\u09C1\u09B2\u0995\u09BE\u09A8\u09BF \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7",
      "\u09E7\u09E6\u09E6% \u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u0995\u09CB\u09B2\u09CD\u09A1-\u09AA\u09CD\u09B0\u09C7\u09B8\u09A1 \u0985\u09DF\u09C7\u09B2",
      "\u09AE\u09B8\u09C3\u09A3 \u0993 \u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF\u0995\u09B0 \u09A6\u09BE\u09DC\u09BF \u09AC\u09C3\u09A6\u09CD\u09A7\u09BF\u09A4\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995"
    ],
    "variants": [
      {
        "size": "\u09E9\u09E6 \u09AE\u09BF\u09B2\u09BF",
        "price": 360,
        "originalPrice": 400,
        "stock": 32
      }
    ],
    "reviews": [
      {
        "name": "\u099C\u09CB\u09AC\u09BE\u09DF\u09C7\u09B0 \u09B9\u09CB\u09B8\u09C7\u09A8",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B8\u09C1\u09A8\u09CD\u09A6\u09B0 \u0989\u09A1\u09BF \u0998\u09CD\u09B0\u09BE\u09A3, \u09A6\u09BE\u09DC\u09BF \u0996\u09C1\u09AC \u09B8\u09AB\u099F \u09A5\u09BE\u0995\u09C7\u0964"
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
    "banglaName": "\u09A8\u09A8-\u09B8\u09CD\u099F\u09BF\u0995 \u0997\u09CD\u09B0\u09BE\u09A8\u09BE\u0987\u099F \u09AB\u09CD\u09B0\u09BE\u0987\u0982 \u09AA\u09CD\u09AF\u09BE\u09A8",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 114,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1592156328757-ae2941276b2c?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1592156328757-ae2941276b2c?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "PFOA-\u09AE\u09C1\u0995\u09CD\u09A4 \u099C\u09BE\u09B0\u09CD\u09AE\u09BE\u09A8 \u0997\u09CD\u09B0\u09BE\u09A8\u09BE\u0987\u099F \u0995\u09CB\u099F\u09BF\u0982\u09AF\u09C1\u0995\u09CD\u09A4 \u09E8\u09EC \u09B8\u09C7\u09AE\u09BF \u09A8\u09A8-\u09B8\u09CD\u099F\u09BF\u0995 \u09AB\u09CD\u09B0\u09BE\u0987\u0982 \u09AA\u09CD\u09AF\u09BE\u09A8\u0964 \u0996\u09C1\u09AC \u0995\u09AE \u09A4\u09C7\u09B2\u09C7 \u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF\u0995\u09B0 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0997\u09CD\u09AF\u09BE\u09B8 \u0993 \u0987\u09A8\u09CD\u09A1\u09BE\u0995\u09B6\u09A8 \u0989\u09AD\u09DF \u099A\u09C1\u09B2\u09BE\u09DF \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09AF\u09CB\u0997\u09CD\u09AF\u0964",
    "benefits": [
      "\u09EB-\u09B2\u09C7\u09DF\u09BE\u09B0 \u09A1\u09BE\u0987-\u0995\u09BE\u09B8\u09CD\u099F \u0997\u09CD\u09B0\u09BE\u09A8\u09BE\u0987\u099F \u09A8\u09A8-\u09B8\u09CD\u099F\u09BF\u0995 \u0995\u09CB\u099F\u09BF\u0982",
      "\u0997\u09CD\u09AF\u09BE\u09B8 \u0993 \u0987\u09A8\u09CD\u09A1\u09BE\u0995\u09B6\u09A8 \u0995\u09C1\u0995\u09BE\u09B0 \u0995\u09AE\u09CD\u09AA\u09CD\u09AF\u09BE\u099F\u09BF\u09AC\u09B2",
      "\u09B9\u09BF\u099F-\u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u099F \u09AC\u09BE\u0995\u09C7\u09B2\u09BE\u0987\u099F \u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2"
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
        "name": "\u09B0\u09C7\u09B9\u09BE\u09A8\u09BE \u09AA\u09BE\u09B0\u09AD\u09C0\u09A8",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AE\u09BE\u099B \u09AD\u09BE\u099C\u09BF \u098F\u0995\u09A6\u09AE\u0987 \u09B2\u09C7\u0997\u09C7 \u09AF\u09BE\u09DF \u09A8\u09BE, \u09A6\u09BE\u09B0\u09C1\u09A3 \u09AA\u09CD\u09AF\u09BE\u09A8\u0964"
      }
    ],
    "stock": 43,
    "sku": "ASBI-HOME-PAN-G",
    "barcode": "880447368494"
  },
  {
    "id": "home-cookware-set-89",
    "name": "5-Piece Copper Base Cookware Set",
    "banglaName": "\u09EB-\u09AA\u09BF\u09B8 \u0995\u09AA\u09BE\u09B0 \u09AC\u09C7\u09B8 \u0995\u09C1\u0995\u0993\u09DF\u09CD\u09AF\u09BE\u09B0 \u09B8\u09C7\u099F",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 68,
    "discountPercent": 16,
    "image": "https://images.unsplash.com/photo-1705591937119-f7d178b60887?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1705591937119-f7d178b60887?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09A8\u09A4\u09C1\u09A8 \u09B8\u0982\u09B8\u09BE\u09B0 \u09AC\u09BE \u0986\u09A7\u09C1\u09A8\u09BF\u0995 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09EB-\u09AA\u09BF\u09B8\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u0995\u09AA\u09BE\u09B0-\u09AC\u09C7\u09B8 \u0995\u09C1\u0995\u0993\u09DF\u09CD\u09AF\u09BE\u09B0 \u09B8\u09C7\u099F\u0964 \u09A6\u09CD\u09B0\u09C1\u09A4 \u0993 \u09B8\u09AE\u09BE\u09A8\u09AD\u09BE\u09AC\u09C7 \u09A4\u09BE\u09AA \u099B\u09DC\u09BF\u09DF\u09C7 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE \u09B8\u09B9\u099C \u0995\u09B0\u09C7\u0964",
    "benefits": [
      "\u0995\u09DC\u09BE\u0987, \u09B8\u09B8\u09AA\u09CD\u09AF\u09BE\u09A8, \u09AB\u09CD\u09B0\u09BE\u0987\u09AA\u09CD\u09AF\u09BE\u09A8 \u0993 \u0997\u09CD\u09B2\u09BE\u09B8 \u09A2\u09BE\u0995\u09A8\u09BE \u09B8\u09B9 \u09EB \u09AA\u09BF\u09B8",
      "\u09A4\u09BE\u09AA \u09B8\u09BE\u09B6\u09CD\u09B0\u09DF\u09C0 \u0995\u09AA\u09BE\u09B0-\u09AC\u09C7\u09B8 \u09A4\u09B2\u09BE",
      "\u09B8\u09B9\u099C\u09C7 \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0\u09AF\u09CB\u0997\u09CD\u09AF"
    ],
    "variants": [
      {
        "size": "5-Piece Full Set",
        "price": 4200,
        "originalPrice": 5e3,
        "stock": 12
      }
    ],
    "reviews": [
      {
        "name": "\u09B6\u09BF\u09B0\u09BF\u09A8 \u0986\u0995\u09CD\u09A4\u09BE\u09B0",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09BF\u09DF\u09C7\u09A4\u09C7 \u0997\u09BF\u09AB\u099F \u09A6\u09C7\u0993\u09DF\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09BF\u09DF\u09C7\u099B\u09BF\u09B2\u09BE\u09AE, \u09B8\u09AC\u09BE\u0987 \u09AA\u099B\u09A8\u09CD\u09A6 \u0995\u09B0\u09C7\u099B\u09C7\u0964"
      }
    ],
    "stock": 12,
    "sku": "ASBI-HOME-COOKW",
    "barcode": "880496541636"
  },
  {
    "id": "home-pan-castiron-90",
    "name": "Heavy Duty Cast Iron Skillet Pan",
    "banglaName": "\u09B9\u09C7\u09AD\u09BF \u09A1\u09BF\u0989\u099F\u09BF \u0995\u09BE\u09B8\u09CD\u099F \u0986\u09AF\u09BC\u09B0\u09A8 \u09AA\u09CD\u09AF\u09BE\u09A8",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 53,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1696777540160-b0004f3d5db4?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1696777540160-b0004f3d5db4?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AA\u09CD\u09B0\u09BF-\u09B8\u09BF\u099C\u09A8\u09A1 \u0995\u09BE\u09B8\u09CD\u099F \u0986\u09AF\u09BC\u09B0\u09A8 \u09B8\u09CD\u0995\u09BF\u09B2\u09C7\u099F \u09AA\u09CD\u09AF\u09BE\u09A8\u0964 \u0995\u09CB\u09A8\u09CB \u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u0995\u09CB\u099F\u09BF\u0982 \u099B\u09BE\u09DC\u09BE\u0987 \u0986\u099C\u09C0\u09AC\u09A8 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09AF\u09CB\u0997\u09CD\u09AF \u0993 \u0996\u09BE\u09AC\u09BE\u09B0\u09C7 \u0986\u09DF\u09B0\u09A8 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF \u09AF\u09CB\u0997\u09BE\u09DF\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0995\u09C7\u09AE\u09BF\u0995\u09CD\u09AF\u09BE\u09B2-\u09AB\u09CD\u09B0\u09BF \u09AA\u09BF\u0993\u09B0 \u0995\u09BE\u09B8\u09CD\u099F \u0986\u09AF\u09BC\u09B0\u09A8",
      "\u09B8\u09CD\u099F\u09C7\u0995, \u09AA\u09B0\u09CB\u099F\u09BE \u0993 \u09AD\u09BE\u099C\u09BE\u09AA\u09CB\u09DC\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09B8\u09C7\u09B0\u09BE",
      "\u09AA\u09CD\u09B0\u099C\u09A8\u09CD\u09AE\u09C7\u09B0 \u09AA\u09B0 \u09AA\u09CD\u09B0\u099C\u09A8\u09CD\u09AE \u099F\u09C7\u0995\u09B8\u0987"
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
        "name": "\u09A4\u09BE\u09A8\u099C\u09BF\u09B2 \u0995\u09B0\u09BF\u09AE",
        "rating": 5,
        "date": "\u09E7 \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9 \u0986\u0997\u09C7",
        "comment": "\u0985\u09A8\u09C7\u0995 \u09AD\u09BE\u09B0\u09BF \u0993 \u09AE\u099C\u09AC\u09C1\u09A4 \u0986\u09B8\u09B2 \u09B2\u09CB\u09B9\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u0964"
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
    "banglaName": "\u09E7\u09E8-\u09AA\u09BF\u09B8 \u09B8\u09BF\u09B0\u09BE\u09AE\u09BF\u0995 \u09A1\u09BF\u09A8\u09BE\u09B0 \u09B8\u09C7\u099F",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 79,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1760124056943-eb64936d3d2a?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1760124056943-eb64936d3d2a?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0985\u09A4\u09BF\u09A5\u09BF \u0986\u09AA\u09CD\u09AF\u09BE\u09DF\u09A8 \u0993 \u09A1\u09BE\u0987\u09A8\u09BF\u0982 \u099F\u09C7\u09AC\u09BF\u09B2\u09C7\u09B0 \u09B6\u09CB\u09AD\u09BE \u09AC\u09BE\u09DC\u09BE\u09A4\u09C7 \u09AB\u09CD\u09B2\u09CB\u09B0\u09BE\u09B2 \u09A1\u09BF\u099C\u09BE\u0987\u09A8\u09C7\u09B0 \u09E7\u09E8-\u09AA\u09BF\u09B8 \u09B9\u09BE\u0987-\u0997\u09CD\u09B0\u09C7\u09A1 \u09B8\u09BF\u09B0\u09BE\u09AE\u09BF\u0995 \u09AA\u09CD\u09B2\u09C7\u099F \u0993 \u09AC\u09BE\u099F\u09BF \u09B8\u09C7\u099F\u0964",
    "benefits": [
      "\u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u0993\u09DF\u09C7\u09AD \u0993 \u09A1\u09BF\u09B6\u0993\u09DF\u09BE\u09B6\u09BE\u09B0 \u09B8\u09C7\u09AB",
      "\u09B8\u09CD\u0995\u09CD\u09B0\u09CD\u09AF\u09BE\u099A-\u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7\u09C0 \u0997\u09CD\u09B2\u09C7\u099C\u09A1 \u09AB\u09BF\u09A8\u09BF\u09B6",
      "\u09EC\u099F\u09BF \u09AA\u09CD\u09B2\u09C7\u099F + \u09EC\u099F\u09BF \u09AC\u09BE\u099F\u09BF\u09B0 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09B8\u09C7\u099F"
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
        "name": "\u09A8\u09BE\u099C\u09AE\u09C1\u09A8 \u09A8\u09BE\u09B9\u09BE\u09B0",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C\u09BF\u0982 \u0996\u09C1\u09AC \u09A8\u09BF\u09B0\u09BE\u09AA\u09A6 \u099B\u09BF\u09B2, \u098F\u0995\u099F\u09BF\u0993 \u09AD\u09BE\u0999\u09C7\u09A8\u09BF\u0964"
      }
    ],
    "stock": 15,
    "sku": "ASBI-HOME-DINNE",
    "barcode": "880357019222"
  },
  {
    "id": "home-mug-ceramic-92",
    "name": "Handcrafted Matte Ceramic Coffee Mug",
    "banglaName": "\u09B8\u09BF\u09B0\u09BE\u09AE\u09BF\u0995 \u0995\u09AB\u09BF \u09AE\u0997 \u09B8\u09C7\u099F",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 64,
    "discountPercent": 10,
    "image": "https://images.unsplash.com/photo-1488381397757-59d6261610f4?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1488381397757-59d6261610f4?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u099A\u09BE \u0993 \u0995\u09AB\u09BF \u09AA\u09CD\u09B0\u09C7\u09AE\u09C0\u09A6\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09C7\u09B2\u09AF\u09C1\u0995\u09CD\u09A4 \u09AE\u09CD\u09AF\u09BE\u099F \u09AB\u09BF\u09A8\u09BF\u09B6 \u09B8\u09BF\u09B0\u09BE\u09AE\u09BF\u0995 \u09AE\u0997\u0964 \u0985\u09AB\u09BF\u09B8 \u09A1\u09C7\u09B8\u09CD\u0995 \u09AC\u09BE \u09B8\u0995\u09BE\u09B2\u09C7\u09B0 \u099A\u09BE\u09DF\u09C7\u09B0 \u09A6\u09BE\u09B0\u09C1\u09A3 \u09B8\u0999\u09CD\u0997\u09C0\u0964",
    "benefits": [
      "\u09E9\u09EB\u09E6 \u09AE\u09BF\u09B2\u09BF \u0986\u09A6\u09B0\u09CD\u09B6 \u09B8\u09BE\u0987\u099C",
      "\u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u0993\u09DF\u09C7\u09AD \u09B8\u09C7\u09AB \u0993 \u09B2\u09C7\u09A1-\u09AB\u09CD\u09B0\u09BF",
      "\u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF-\u09B8\u09CD\u09B2\u09BF\u09AA \u09AE\u09CD\u09AF\u09BE\u099F \u099F\u09C7\u0995\u09CD\u09B8\u099A\u09BE\u09B0"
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
        "name": "\u0986\u09AB\u09B8\u09BE\u09A8\u09BE \u09AE\u09BF\u09AE\u09BF",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AE\u0997\u0997\u09C1\u09B2\u09CB \u09B9\u09BE\u09A4\u09C7 \u09A7\u09B0\u09A4\u09C7 \u0996\u09C1\u09AC \u09AD\u09BE\u09B2\u09CB \u09B2\u09BE\u0997\u09C7\u0964"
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
    "banglaName": "\u09AD\u09CD\u09AF\u09BE\u0995\u09C1\u09AF\u09BC\u09BE\u09AE \u0987\u09A8\u09B8\u09C1\u09B2\u09C7\u099F\u09C7\u09A1 \u09AA\u09BE\u09A8\u09BF\u09B0 \u09AC\u09CB\u09A4\u09B2",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 132,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1789925941122-8162d3628b47?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1789925941122-8162d3628b47?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AB\u09C1\u09A1-\u0997\u09CD\u09B0\u09C7\u09A1 \u09E9\u09E6\u09EA \u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2\u09C7\u09B0 \u09A1\u09BE\u09AC\u09B2-\u0993\u09DF\u09BE\u09B2 \u09AD\u09CD\u09AF\u09BE\u0995\u09C1\u09DF\u09BE\u09AE \u09AC\u09CB\u09A4\u09B2\u0964 \u09AA\u09BE\u09A8\u09BF \u09E7\u09E8 \u0998\u09A3\u09CD\u099F\u09BE \u0997\u09B0\u09AE \u098F\u09AC\u0982 \u09E8\u09EA \u0998\u09A3\u09CD\u099F\u09BE \u09A0\u09BE\u09A8\u09CD\u09A1\u09BE \u09B0\u09BE\u0996\u09C7\u0964",
    "benefits": [
      "\u09E7\u09EE/\u09EE \u09AB\u09C1\u09A1-\u0997\u09CD\u09B0\u09C7\u09A1 \u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2 (BPA Free)",
      "\u09E7\u09E6\u09E6% \u09B2\u09BF\u0995\u09AA\u09CD\u09B0\u09C1\u09AB \u0993 \u0998\u09BE\u09AE-\u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7\u09C0 \u09AC\u09A1\u09BF",
      "\u0985\u09AB\u09BF\u09B8, \u099C\u09BF\u09AE \u0993 \u09B8\u09CD\u0995\u09C1\u09B2\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AA\u09BE\u09B0\u09AB\u09C7\u0995\u09CD\u099F"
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
        "name": "\u09AE\u09BE\u09B9\u09BF\u09B0 \u09AB\u09DF\u09B8\u09BE\u09B2",
        "rating": 5,
        "date": "\u09E7 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B8\u09BE\u09B0\u09BE\u09A6\u09BF\u09A8 \u09A0\u09BE\u09A8\u09CD\u09A1\u09BE \u09AA\u09BE\u09A8\u09BF \u098F\u0995\u09A6\u09AE \u09AC\u09B0\u09AB \u09A0\u09BE\u09A8\u09CD\u09A1\u09BE \u09A5\u09BE\u0995\u09C7\u0964"
      }
    ],
    "stock": 75,
    "sku": "ASBI-HOME-BOTTL",
    "barcode": "880461912555"
  },
  {
    "id": "home-bottle-led-flask-94",
    "name": "Smart Temperature LED Thermos Flask",
    "banglaName": "\u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u099F\u09C7\u09AE\u09CD\u09AA\u09BE\u09B0\u09C7\u099A\u09BE\u09B0 \u09A5\u09BE\u09B0\u09CD\u09AE\u09CB\u09B8 \u09AB\u09CD\u09B2\u09BE\u09B8\u09CD\u0995",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 98,
    "discountPercent": 18,
    "image": "https://images.unsplash.com/photo-1778854228596-13eb0ef50fc0?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1778854228596-13eb0ef50fc0?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09A2\u09BE\u0995\u09A8\u09BE\u09DF \u098F\u09B2\u0987\u09A1\u09BF \u099F\u09BE\u099A \u099F\u09C7\u09AE\u09CD\u09AA\u09BE\u09B0\u09C7\u099A\u09BE\u09B0 \u09A1\u09BF\u09B8\u09AA\u09CD\u09B2\u09C7 \u09AF\u09C1\u0995\u09CD\u09A4 \u09EB\u09E6\u09E6 \u09AE\u09BF\u09B2\u09BF \u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u09A5\u09BE\u09B0\u09CD\u09AE\u09CB\u09B8 \u09AB\u09CD\u09B2\u09BE\u09B8\u09CD\u0995\u0964 \u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u099A\u09BE \u09AC\u09BE \u09AA\u09BE\u09A8\u09BF\u09B0 \u09A4\u09BE\u09AA\u09AE\u09BE\u09A4\u09CD\u09B0\u09BE \u09B8\u09B9\u099C\u09C7\u0987 \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09DF\u0964",
    "benefits": [
      "\u099F\u09BE\u099A-\u09B8\u09C7\u09A8\u09CD\u09B8\u09B0 \u09A1\u09BF\u099C\u09BF\u099F\u09BE\u09B2 \u099F\u09C7\u09AE\u09CD\u09AA\u09BE\u09B0\u09C7\u099A\u09BE\u09B0 \u09A1\u09BF\u09B8\u09AA\u09CD\u09B2\u09C7",
      "\u09AD\u09C7\u09A4\u09B0\u09C7 \u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2 \u099F\u09BF \u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u0987\u09A8\u09BE\u09B0",
      "\u09E7\u09E8 \u0998\u09A3\u09CD\u099F\u09BE \u09B9\u099F/\u0995\u09CB\u09B2\u09CD\u09A1 \u0987\u09A8\u09B8\u09C1\u09B2\u09C7\u09B6\u09A8"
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
        "name": "\u09B8\u09BE\u0995\u09BF\u09AC \u0986\u09B2 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0985\u09AB\u09BF\u09B8\u09C7\u09B0 \u09A1\u09C7\u09B8\u09CD\u0995\u09C7 \u09B0\u09BE\u0996\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09A6\u09BE\u09B0\u09C1\u09A3 \u09AB\u09CD\u09B2\u09BE\u09B8\u09CD\u0995\u0964"
      }
    ],
    "stock": 50,
    "sku": "ASBI-HOME-BOTTL",
    "barcode": "880291523454"
  },
  {
    "id": "home-bottle-sports-95",
    "name": "Leakproof Matte Sports Water Bottle 1L",
    "banglaName": "\u09B8\u09CD\u09AA\u09CB\u09B0\u09CD\u099F\u09B8 \u0993\u09DF\u09BE\u099F\u09BE\u09B0 \u09AC\u09CB\u09A4\u09B2 \u09E7 \u09B2\u09BF\u099F\u09BE\u09B0",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 74,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1669293020268-3112a1f69eec?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1669293020268-3112a1f69eec?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u099C\u09BF\u09AE, \u09B8\u09BE\u0987\u0995\u09CD\u09B2\u09BF\u0982 \u0993 \u09B9\u09BE\u0987\u0995\u09BF\u0982\u09DF\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0993\u09DF\u09BE\u09A8-\u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1 \u09AB\u09CD\u09B2\u09BF\u09AA-\u099F\u09AA \u09A2\u09BE\u0995\u09A8\u09BE\u09B8\u09B9 \u09E7 \u09B2\u09BF\u099F\u09BE\u09B0 \u09AE\u09CD\u09AF\u09BE\u099F \u09AB\u09BF\u09A8\u09BF\u09B6 \u09B8\u09CD\u09AA\u09CB\u09B0\u09CD\u099F\u09B8 \u09AC\u09CB\u09A4\u09B2\u0964",
    "benefits": [
      "BPA-\u09AB\u09CD\u09B0\u09BF \u099F\u09CD\u09B0\u09BE\u0987\u099F\u09BE\u09A8 \u0993 \u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09AE\u09CD\u09AF\u09BE\u099F\u09C7\u09B0\u09BF\u09DF\u09BE\u09B2",
      "\u099F\u09BE\u0987\u09AE \u09AE\u09BE\u09B0\u09CD\u0995\u09BE\u09B0 \u0993 \u0995\u09CD\u09AF\u09BE\u09B0\u09BF \u09B2\u09C1\u09AA",
      "\u09AB\u09C1\u099F\u09CB \u09AC\u09BE \u09B2\u09BF\u0995 \u09B9\u0993\u09DF\u09BE\u09B0 \u09AD\u09DF \u09A8\u09C7\u0987"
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
        "name": "\u0987\u09AB\u09A4\u09C7\u0996\u09BE\u09B0 \u09A8\u09BE\u09AC\u09BF\u09B2",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u099C\u09BF\u09AE\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0996\u09C1\u09AC \u09AD\u09BE\u09B2\u09CB\u0964"
      }
    ],
    "stock": 40,
    "sku": "ASBI-HOME-BOTTL",
    "barcode": "880960595199"
  },
  {
    "id": "home-mug-travel-96",
    "name": "Insulated Stainless Steel Travel Coffee Mug",
    "banglaName": "\u099F\u09CD\u09B0\u09BE\u09AD\u09C7\u09B2 \u0995\u09AB\u09BF \u09AE\u0997",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 59,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1469570348996-2360676bf827?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1469570348996-2360676bf827?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0997\u09BE\u09DC\u09BF\u09B0 \u0995\u09BE\u09AA \u09B9\u09CB\u09B2\u09CD\u09A1\u09BE\u09B0 \u0993 \u0985\u09AB\u09BF\u09B8 \u09AC\u09CD\u09AF\u09BE\u0997\u09C7 \u09B8\u09B9\u099C\u09C7 \u09AC\u09B9\u09A8\u09AF\u09CB\u0997\u09CD\u09AF \u09B8\u09CD\u09AA\u09BF\u09B2-\u09AA\u09CD\u09B0\u09C1\u09AB \u0987\u09A8\u09B8\u09C1\u09B2\u09C7\u099F\u09C7\u09A1 \u099F\u09CD\u09B0\u09BE\u09AD\u09C7\u09B2 \u0995\u09AB\u09BF \u09AE\u0997\u0964",
    "benefits": [
      "\u09EC-\u09EE \u0998\u09A3\u09CD\u099F\u09BE \u0995\u09AB\u09BF \u09AC\u09BE \u099A\u09BE \u0997\u09B0\u09AE \u09B0\u09BE\u0996\u09C7",
      "\u09B8\u09BF\u09B2\u09BF\u0995\u09A8 \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF-\u09B8\u09CD\u09B2\u09BF\u09AA \u0997\u09CD\u09B0\u09BF\u09AA",
      "\u09B8\u09B9\u099C\u09C7 \u0996\u09CB\u09B2\u09BE \u0993 \u09A7\u09CB\u09DF\u09BE \u09AF\u09BE\u09DF"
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
        "name": "\u09B0\u09BE\u09AB\u09BF\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AF\u09BE\u09A4\u09BE\u09DF\u09BE\u09A4\u09C7\u09B0 \u09AA\u09A5\u09C7 \u0995\u09AB\u09BF \u0997\u09B0\u09AE \u09A5\u09BE\u0995\u09C7\u0964"
      }
    ],
    "stock": 35,
    "sku": "ASBI-HOME-MUG-T",
    "barcode": "880565165239"
  },
  {
    "id": "home-lunchbox-steel-97",
    "name": "3-Compartment Stainless Steel Lunch Box",
    "banglaName": "\u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2 \u09B2\u09BE\u099E\u09CD\u099A \u09AC\u0995\u09CD\u09B8",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 87,
    "discountPercent": 15,
    "image": "https://plus.unsplash.com/premium_photo-1663100091589-3606b27215fc?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://plus.unsplash.com/premium_photo-1663100091589-3606b27215fc?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09E9\u099F\u09BF \u0986\u09B2\u09BE\u09A6\u09BE \u0985\u0982\u09B6\u09AF\u09C1\u0995\u09CD\u09A4 \u09AB\u09C1\u09A1-\u0997\u09CD\u09B0\u09C7\u09A1 \u09E9\u09E6\u09EA \u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2\u09C7\u09B0 \u09B2\u09BF\u0995\u09AA\u09CD\u09B0\u09C1\u09AB \u09B2\u09BE\u099E\u09CD\u099A \u09AC\u0995\u09CD\u09B8\u0964 \u0985\u09AB\u09BF\u09B8, \u09B8\u09CD\u0995\u09C1\u09B2 \u0993 \u0995\u09B2\u09C7\u099C\u09C7\u09B0 \u099F\u09BF\u09AB\u09BF\u09A8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09A6\u09B0\u09CD\u09B6\u0964",
    "benefits": [
      "\u09B8\u09BF\u09B2\u09BF\u0995\u09A8 \u09B8\u09BF\u09B2\u09AF\u09C1\u0995\u09CD\u09A4 \u09E7\u09E6\u09E6% \u09B2\u09BF\u0995\u09AA\u09CD\u09B0\u09C1\u09AB \u09A2\u09BE\u0995\u09A8\u09BE",
      "\u0996\u09BE\u09AC\u09BE\u09B0 \u0986\u09B2\u09BE\u09A6\u09BE \u0993 \u09B8\u09A4\u09C7\u099C \u09B0\u09BE\u0996\u09C7",
      "\u099A\u09BE\u09AE\u099A \u0993 \u09AB\u09B0\u09CD\u0995 \u0987\u09A8\u09AC\u09BF\u09B2\u09CD\u099F"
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
        "name": "\u09A4\u09BE\u09A8\u099C\u09BF\u09AE\u09BE \u0986\u0995\u09CD\u09A4\u09BE\u09B0",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09BE\u099A\u09CD\u099A\u09BE\u09A6\u09C7\u09B0 \u09B8\u09CD\u0995\u09C1\u09B2\u09C7\u09B0 \u099F\u09BF\u09AB\u09BF\u09A8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A6\u09BE\u09B0\u09C1\u09A3\u0964"
      }
    ],
    "stock": 30,
    "sku": "ASBI-HOME-LUNCH",
    "barcode": "880185461231"
  },
  {
    "id": "home-bedsheet-cotton-98",
    "name": "King Size 100% Cotton Bedsheet Set",
    "banglaName": "\u0995\u09BF\u0982 \u09B8\u09BE\u0987\u099C \u0995\u099F\u09A8 \u09AC\u09C7\u09A1\u09B6\u09BF\u099F \u09B8\u09C7\u099F",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 105,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1550252225-69800809ba78?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1550252225-69800809ba78?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09E9\u09E6\u09E6 \u09A5\u09CD\u09B0\u09C7\u09A1 \u0995\u09BE\u0989\u09A8\u09CD\u099F\u09C7\u09B0 \u09E7\u09E6\u09E6% \u0996\u09BE\u0981\u099F\u09BF \u09B8\u09C1\u09A4\u09BF \u0995\u09BF\u0982 \u09B8\u09BE\u0987\u099C \u09AC\u09BF\u099B\u09BE\u09A8\u09BE\u09B0 \u099A\u09BE\u09A6\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09E8\u099F\u09BF \u09AE\u09CD\u09AF\u09BE\u099A\u09BF\u0982 \u09AC\u09BE\u09B2\u09BF\u09B6\u09C7\u09B0 \u0995\u09AD\u09BE\u09B0\u0964 \u09A8\u09B0\u09AE, \u09A0\u09BE\u09A8\u09CD\u09A1\u09BE \u0993 \u09B0\u0999 \u09AA\u09BE\u0995\u09BE\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0996\u09BE\u0981\u099F\u09BF \u0995\u099F\u09A8 \u0993 \u09AC\u09BE\u09A4\u09BE\u09B8 \u099A\u09B2\u09BE\u099A\u09B2\u09AF\u09CB\u0997\u09CD\u09AF",
      "\u09ED.\u09EB x \u09EE.\u09EB \u09AB\u09C1\u099F \u0995\u09BF\u0982 \u09B8\u09BE\u0987\u099C + \u09E8\u099F\u09BF \u09AC\u09BE\u09B2\u09BF\u09B6\u09C7\u09B0 \u0995\u09AD\u09BE\u09B0",
      "\u09A7\u09CB\u09DF\u09BE\u09B0 \u09AA\u09B0 \u09B0\u0999 \u0993\u09A0\u09C7 \u09A8\u09BE \u09AC\u09BE \u0997\u09C1\u099F\u09BF \u09AC\u09BE\u0981\u09A7\u09C7 \u09A8\u09BE"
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
        "name": "\u09B8\u09BE\u09B2\u09AE\u09BE \u09AC\u09C7\u0997\u09AE",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u099A\u09BE\u09A6\u09B0\u09C7\u09B0 \u0995\u09BE\u09AA\u09DC \u0996\u09C1\u09AC \u09A8\u09B0\u09AE \u098F\u09AC\u0982 \u09B8\u09BE\u0987\u099C \u098F\u0995\u09A6\u09AE \u09A0\u09BF\u0995 \u0986\u099B\u09C7\u0964"
      }
    ],
    "stock": 28,
    "sku": "ASBI-HOME-BEDSH",
    "barcode": "880624080578"
  },
  {
    "id": "home-pillow-memory-99",
    "name": "Orthopedic Memory Foam Sleeping Pillow",
    "banglaName": "\u09AE\u09C7\u09AE\u09CB\u09B0\u09BF \u09AB\u09CB\u09AE \u09AC\u09BE\u09B2\u09BF\u09B6",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 82,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1691256676366-370303d55b61?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1691256676366-370303d55b61?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0998\u09BE\u09DC \u0993 \u0995\u09BE\u0981\u09A7\u09C7\u09B0 \u09AC\u09CD\u09AF\u09A5\u09BE \u0989\u09AA\u09B6\u09AE\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995 \u0995\u09A8\u099F\u09CD\u09AF\u09C1\u09B0\u09A1 \u0985\u09B0\u09CD\u09A5\u09CB\u09AA\u09C7\u09A1\u09BF\u0995 \u09AE\u09C7\u09AE\u09CB\u09B0\u09BF \u09AB\u09CB\u09AE \u09AC\u09BE\u09B2\u09BF\u09B6\u0964 \u09AA\u09CD\u09B0\u09B6\u09BE\u09A8\u09CD\u09A4\u09BF\u09B0 \u0998\u09C1\u09AE\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u09B8\u09BE\u09AA\u09CB\u09B0\u09CD\u099F \u09A6\u09C7\u09DF\u0964",
    "benefits": [
      "\u09B9\u09BE\u0987-\u09A1\u09C7\u09A8\u09B8\u09BF\u099F\u09BF \u09B8\u09CD\u09B2\u09CB-\u09B0\u09BF\u09AC\u09BE\u0989\u09A8\u09CD\u09A1 \u09AE\u09C7\u09AE\u09CB\u09B0\u09BF \u09AB\u09CB\u09AE",
      "\u09A7\u09CB\u09DF\u09BE\u09AF\u09CB\u0997\u09CD\u09AF \u09AC\u09CD\u09B0\u09BF\u09A6\u09C7\u09AC\u09B2 \u099C\u09BF\u09AA\u09BE\u09B0 \u0995\u09AD\u09BE\u09B0",
      "\u09B8\u09BE\u09B0\u09CD\u09AD\u09BE\u0987\u0995\u09BE\u09B2 \u0993 \u0998\u09BE\u09DC\u09C7\u09B0 \u09AC\u09CD\u09AF\u09A5\u09BE \u0995\u09AE\u09BE\u09A4\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995"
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
        "name": "\u09A1\u09BE. \u09AB\u09DF\u09B8\u09BE\u09B2 \u0986\u09B9\u09AE\u09C7\u09A6",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0998\u09BE\u09DC\u09C7\u09B0 \u09AC\u09CD\u09AF\u09A5\u09BE\u09DF \u0985\u09A8\u09C7\u0995 \u0986\u09B0\u09BE\u09AE \u09AA\u09BE\u099A\u09CD\u099B\u09BF\u0964"
      }
    ],
    "stock": 25,
    "sku": "ASBI-HOME-PILLO",
    "barcode": "880193378166"
  },
  {
    "id": "home-pillow-hotel-100",
    "name": "Soft Microfiber Hotel Quality Pillow Pair",
    "banglaName": "\u09E8\u099F\u09BF \u09B8\u09AB\u099F \u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u09AB\u09BE\u0987\u09AC\u09BE\u09B0 \u09AC\u09BE\u09B2\u09BF\u09B6",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 66,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1630660664869-c9d3cc676880?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1630660664869-c9d3cc676880?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AA\u09BE\u0981\u099A \u09A4\u09BE\u09B0\u0995\u09BE \u09B9\u09CB\u099F\u09C7\u09B2 \u09AE\u09BE\u09A8\u09C7\u09B0 \u09E8\u099F\u09BF \u09B8\u09C1\u09AA\u09BE\u09B0-\u09B8\u09AB\u099F \u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u09AB\u09BE\u0987\u09AC\u09BE\u09B0 \u09AC\u09BE\u09B2\u09BF\u09B6\u09C7\u09B0 \u09B8\u09C7\u099F\u0964 \u09B9\u09BE\u0987\u09AA\u09CB\u0985\u09CD\u09AF\u09BE\u09B2\u09BE\u09B0\u09CD\u099C\u09C7\u09A8\u09BF\u0995 \u0993 \u09AE\u09C7\u09B6\u09BF\u09A8\u09C7 \u09A7\u09CB\u09DF\u09BE\u09AF\u09CB\u0997\u09CD\u09AF\u0964",
    "benefits": [
      "\u09E7 \u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0 \u09E8\u099F\u09BF \u09AA\u09C2\u09B0\u09CD\u09A3 \u09B8\u09BE\u0987\u099C\u09C7\u09B0 \u09AC\u09BE\u09B2\u09BF\u09B6",
      "\u09A1\u09BE\u09B8\u09CD\u099F-\u09AE\u09BE\u0987\u099F \u0993 \u0985\u09CD\u09AF\u09BE\u09B2\u09BE\u09B0\u09CD\u099C\u09BF \u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7\u09C0 \u09AB\u09BE\u0987\u09AC\u09BE\u09B0",
      "\u09AB\u09CD\u09B2\u09BE\u09AB\u09BF \u0993 \u09A6\u09C0\u09B0\u09CD\u0998\u09A6\u09BF\u09A8 \u09B6\u09C7\u09AA \u09A7\u09B0\u09C7 \u09B0\u09BE\u0996\u09C7"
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
        "name": "\u09B0\u09C1\u09AE\u09BE\u09A8\u09BE \u09B9\u0995",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0996\u09C1\u09AC\u0987 \u09A4\u09C1\u09B2\u09A4\u09C1\u09B2\u09C7 \u098F\u09AC\u0982 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995\u0964"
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
    "banglaName": "\u09A8\u09B0\u09CD\u09A1\u09BF\u0995 \u0989\u09A1\u09C7\u09A8 \u099F\u09C7\u09AC\u09BF\u09B2 \u09B2\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 71,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1632244189802-05ddea4709ec?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1632244189802-05ddea4709ec?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AC\u09C7\u09A1\u09B0\u09C1\u09AE \u09AC\u09BE \u09B8\u09CD\u099F\u09BE\u09A1\u09BF \u09B0\u09C1\u09AE\u09C7\u09B0 \u09B8\u09CC\u09A8\u09CD\u09A6\u09B0\u09CD\u09AF \u09AC\u09BE\u09DC\u09BE\u09A4\u09C7 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0995\u09BE\u09A0\u09C7\u09B0 \u09AC\u09C7\u09B8 \u0993 \u09B2\u09BF\u09A8\u09C7\u09A8 \u09B6\u09C7\u09A1\u09C7\u09B0 \u09A8\u09B0\u09CD\u09A1\u09BF\u0995 \u09AC\u09C7\u09A1\u09B8\u09BE\u0987\u09A1 \u099F\u09C7\u09AC\u09BF\u09B2 \u09B2\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA\u0964",
    "benefits": [
      "\u099A\u09CB\u0996\u09C7\u09B0 \u0986\u09B0\u09BE\u09AE\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0993\u09DF\u09BE\u09B0\u09CD\u09AE \u0985\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09BF\u09DF\u09C7\u09A8\u09CD\u099F \u09B2\u09BE\u0987\u099F",
      "\u09B8\u09B2\u09BF\u09A1 \u0989\u09A1 \u09AC\u09C7\u09B8 \u0993 \u09B2\u09BF\u09A8\u09C7\u09A8 \u09AB\u09C7\u09AC\u09CD\u09B0\u09BF\u0995 \u09B6\u09C7\u09A1",
      "E27 \u09AC\u09BE\u09B2\u09CD\u09AC \u0993 \u09AA\u09C1\u09B6-\u09AC\u09BE\u099F\u09A8 \u09B8\u09C1\u0987\u099A \u09B8\u09B9"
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
        "name": "\u09A4\u09CC\u09B8\u09BF\u09AB \u09AE\u09BE\u09B9\u09AC\u09C1\u09AC",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B0\u09C1\u09AE\u09C7\u09B0 \u09B2\u09C1\u0995\u099F\u09BE\u0987 \u09AC\u09A6\u09B2\u09C7 \u0997\u09C7\u099B\u09C7\u0964"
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
    "banglaName": "\u09A4\u09C1\u09B0\u09CD\u0995\u09BF \u09B8\u09AB\u099F \u09AD\u09C7\u09B2\u09AD\u09C7\u099F \u099C\u09BE\u09DF\u09A8\u09BE\u09AE\u09BE\u099C",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE, \u0995\u09BF\u099A\u09C7\u09A8 \u0993 \u09B2\u09BF\u09AD\u09BF\u0982",
    "isBestSeller": false,
    "rating": 5,
    "reviewsCount": 119,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1768152859503-084ed0e5507d?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1768152859503-084ed0e5507d?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09A4\u09C1\u09B0\u09B8\u09CD\u0995\u09C7\u09B0 \u09AE\u09CB\u09B2\u09BE\u09DF\u09C7\u09AE \u0993 \u09AA\u09CD\u09AF\u09BE\u09A1\u09C7\u09A1 \u09AD\u09C7\u09B2\u09AD\u09C7\u099F \u099C\u09BE\u09DF\u09A8\u09BE\u09AE\u09BE\u099C\u0964 \u09B9\u09BE\u0981\u099F\u09C1\u09B0 \u0986\u09B0\u09BE\u09AE\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A4\u09BF\u09B0\u09BF\u0995\u09CD\u09A4 \u0995\u09C1\u09B6\u09A8\u09AF\u09C1\u0995\u09CD\u09A4 \u0993 \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF-\u09B8\u09CD\u09B2\u09BF\u09AA \u09AC\u09CD\u09AF\u09BE\u0995\u09BF\u0982 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7\u0964",
    "benefits": [
      "\u09B8\u09AB\u099F \u09AA\u09CD\u09AF\u09BE\u09A1\u09C7\u09A1 \u09AD\u09C7\u09B2\u09AD\u09C7\u099F, \u09B9\u09BE\u0981\u099F\u09C1\u09A4\u09C7 \u09AC\u09CD\u09AF\u09A5\u09BE \u09B9\u09DF \u09A8\u09BE",
      "\u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF-\u09B8\u09CD\u09B2\u09BF\u09AA \u09AC\u09C7\u09B8, \u09AE\u09C7\u099D\u09C7\u09A4\u09C7 \u09AA\u09BF\u099B\u09B2\u09C7 \u09AF\u09BE\u09DF \u09A8\u09BE",
      "\u0989\u09AA\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u099A\u09AE\u09CE\u0995\u09BE\u09B0"
    ],
    "variants": [
      {
        "size": "115x70cm Standard",
        "price": 850,
        "originalPrice": 1e3,
        "stock": 40
      }
    ],
    "reviews": [
      {
        "name": "\u0986\u09AC\u09CD\u09A6\u09C1\u09B2\u09CD\u09B2\u09BE\u09B9 \u0986\u09B2 \u09AE\u09BE\u09AE\u09C1\u09A8",
        "rating": 5,
        "date": "\u09E7 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AE\u09BE-\u09AC\u09BE\u09AC\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09BF\u09DF\u09C7\u099B\u09BF, \u09A8\u09BE\u09AE\u09BE\u099C \u09AA\u09DC\u09C7 \u0996\u09C1\u09AC \u0986\u09B0\u09BE\u09AE \u09AA\u09BE\u099A\u09CD\u099B\u09C7\u09A8\u0964"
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
    "banglaName": "\u0993\u09AF\u09BC\u09CD\u09AF\u09BE\u09B0\u09B2\u09C7\u09B8 \u09AC\u09CD\u09B2\u09C1\u099F\u09C1\u09A5 \u0987\u09DF\u09BE\u09B0\u09AC\u09BE\u09A1\u09B8",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 148,
    "discountPercent": 18,
    "image": "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0985\u09CD\u09AF\u09BE\u0995\u09CD\u099F\u09BF\u09AD \u09A8\u09DF\u09C7\u099C \u0995\u09CD\u09AF\u09BE\u09A8\u09CD\u09B8\u09C7\u09B2\u09C7\u09B6\u09A8 (ANC) \u0993 \u09AC\u09CD\u09B2\u09C1\u099F\u09C1\u09A5 \u09EB.\u09E9 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u09AA\u09CD\u09B0\u09CB \u0993\u09DF\u09CD\u09AF\u09BE\u09B0\u09B2\u09C7\u09B8 \u0987\u09DF\u09BE\u09B0\u09AC\u09BE\u09A1\u09B8\u0964 \u09E9\u09E6 \u0998\u09A3\u09CD\u099F\u09BE \u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u09AC\u09CD\u09AF\u09BE\u0995\u0986\u09AA \u0993 \u0995\u09CD\u09B0\u09BF\u09B8\u09CD\u099F\u09BE\u09B2 \u0995\u09CD\u09B2\u09BF\u09DF\u09BE\u09B0 \u0995\u09B2\u09BF\u0982 \u09B8\u09BE\u0989\u09A8\u09CD\u09A1\u0964",
    "benefits": [
      "\u09E9\u09EBdB \u0985\u09CD\u09AF\u09BE\u0995\u09CD\u099F\u09BF\u09AD \u09A8\u09DF\u09C7\u099C \u0995\u09CD\u09AF\u09BE\u09A8\u09CD\u09B8\u09C7\u09B2\u09C7\u09B6\u09A8",
      "\u09E9\u09E6 \u0998\u09A3\u09CD\u099F\u09BE \u099F\u09CB\u099F\u09BE\u09B2 \u09AA\u09CD\u09B2\u09C7-\u099F\u09BE\u0987\u09AE \u0993 \u099F\u09BE\u0987\u09AA-\u09B8\u09BF \u09AB\u09BE\u09B8\u09CD\u099F \u099A\u09BE\u09B0\u09CD\u099C\u09BF\u0982",
      "IPX5 \u0993\u09DF\u09BE\u099F\u09BE\u09B0 \u0993 \u0998\u09BE\u09AE \u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7\u09C0"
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
        "name": "\u09B0\u09BE\u09AB\u09BF\u0989\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "date": "\u09E7 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09C7\u09B8 \u0993 \u0995\u09B2 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u098F\u0987 \u09A6\u09BE\u09AE\u09C7 \u09B8\u09C7\u09B0\u09BE!"
      }
    ],
    "stock": 35,
    "sku": "ASBI-TECH-EARBU",
    "barcode": "880808216925"
  },
  {
    "id": "tech-earbuds-gaming-104",
    "name": "Low-Latency Gaming TWS Earbuds",
    "banglaName": "\u0997\u09C7\u09AE\u09BF\u0982 \u099F\u09BF\u09A1\u09AC\u09CD\u09B2\u09BF\u0989\u098F\u09B8 \u0987\u09DF\u09BE\u09B0\u09AC\u09BE\u09A1\u09B8",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 92,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09EA\u09EBms \u0986\u09B2\u09CD\u099F\u09CD\u09B0\u09BE \u09B2\u09CB-\u09B2\u09C7\u099F\u09C7\u09A8\u09CD\u09B8\u09BF \u0997\u09C7\u09AE\u09BF\u0982 \u09AE\u09CB\u09A1 \u0993 \u09A1\u09C1\u09DF\u09BE\u09B2 \u09AE\u09BE\u0987\u0995 ENC \u09AF\u09C1\u0995\u09CD\u09A4 \u099F\u09BF\u09A1\u09AC\u09CD\u09B2\u09BF\u0989\u098F\u09B8 \u0987\u09DF\u09BE\u09B0\u09AC\u09BE\u09A1\u09B8\u0964 \u0997\u09C7\u09AE\u09BF\u0982 \u0993 \u09AE\u09BF\u0989\u099C\u09BF\u0995 \u0989\u09AD\u09DF\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3\u0964",
    "benefits": [
      "\u09EA\u09EBms \u0997\u09C7\u09AE\u09BF\u0982 \u09B2\u09CB-\u09B2\u09C7\u099F\u09C7\u09A8\u09CD\u09B8\u09BF \u09AE\u09CB\u09A1",
      "\u099F\u09BE\u099A \u0995\u09A8\u09CD\u099F\u09CD\u09B0\u09CB\u09B2 \u0993 \u098F\u09B2\u0987\u09A1\u09BF \u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u0987\u09A8\u09CD\u09A1\u09BF\u0995\u09C7\u099F\u09B0",
      "\u09E8\u09EA \u0998\u09A3\u09CD\u099F\u09BE \u09AA\u09CD\u09B2\u09C7-\u099F\u09BE\u0987\u09AE"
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
        "name": "\u09B8\u09BE\u099C\u09CD\u099C\u09BE\u09A6 \u09B9\u09CB\u09B8\u09C7\u09A8",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AA\u09BE\u09AC\u099C\u09BF \u0993 \u09AB\u09CD\u09B0\u09BF \u09AB\u09BE\u09DF\u09BE\u09B0\u09C7 \u0995\u09CB\u09A8\u09CB \u09B8\u09BE\u0989\u09A8\u09CD\u09A1 \u09A1\u09BF\u09B2\u09C7 \u09A8\u09C7\u0987\u0964"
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
    "banglaName": "\u0993\u09AD\u09BE\u09B0-\u0987\u09AF\u09BC\u09BE\u09B0 \u0993\u09AF\u09BC\u09CD\u09AF\u09BE\u09B0\u09B2\u09C7\u09B8 \u09B9\u09C7\u09A1\u09AB\u09CB\u09A8",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 86,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1707167144717-683f1714939b?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1707167144717-683f1714939b?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B8\u09AB\u099F \u09AE\u09C7\u09AE\u09CB\u09B0\u09BF \u09AB\u09CB\u09AE \u0987\u09DF\u09BE\u09B0-\u0995\u09BE\u09AA \u0993 \u09EA\u09E6\u09AE\u09BF\u09AE\u09BF \u09A1\u09BE\u0987\u09A8\u09BE\u09AE\u09BF\u0995 \u09A1\u09CD\u09B0\u09BE\u0987\u09AD\u09BE\u09B0 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u0993\u09AD\u09BE\u09B0-\u0987\u09DF\u09BE\u09B0 \u09B9\u09C7\u09A1\u09AB\u09CB\u09A8\u0964 \u098F\u0995\u09AC\u09BE\u09B0 \u099A\u09BE\u09B0\u09CD\u099C\u09C7 \u099A\u09B2\u09C7 \u09EA\u09EB \u0998\u09A3\u09CD\u099F\u09BE\u0964",
    "benefits": [
      "\u09EA\u09EB \u0998\u09A3\u09CD\u099F\u09BE \u09B2\u0982-\u09B2\u09BE\u09B8\u09CD\u099F\u09BF\u0982 \u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF",
      "AUX \u0993 \u09AC\u09CD\u09B2\u09C1\u099F\u09C1\u09A5 \u09A1\u09C1\u09DF\u09BE\u09B2 \u09AE\u09CB\u09A1 \u09B8\u09BE\u09AA\u09CB\u09B0\u09CD\u099F",
      "\u0995\u09BE\u09A8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09B8\u09C1\u09AA\u09BE\u09B0 \u09B8\u09AB\u099F \u0995\u09C1\u09B6\u09A8"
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
        "name": "\u09A4\u09BE\u09A8\u09AD\u09C0\u09B0 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0985\u09A8\u09C7\u0995\u0995\u09CD\u09B7\u09A3 \u09AA\u09B0\u09C7 \u09A5\u09BE\u0995\u09B2\u09C7\u0993 \u0995\u09BE\u09A8\u09C7 \u09AC\u09CD\u09AF\u09A5\u09BE \u0995\u09B0\u09C7 \u09A8\u09BE\u0964"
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
    "banglaName": "\u09AA\u09CB\u09B0\u09CD\u099F\u09C7\u09AC\u09B2 \u09AC\u09CD\u09B2\u09C1\u099F\u09C1\u09A5 \u09B8\u09CD\u09AA\u09BF\u0995\u09BE\u09B0",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 104,
    "discountPercent": 16,
    "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09E9\u09EC\u09E6 \u09A1\u09BF\u0997\u09CD\u09B0\u09BF \u09A1\u09BF\u09AA \u09AC\u09C7\u09B8 \u09B8\u09BE\u0989\u09A8\u09CD\u09A1 \u0993 IPX7 \u0993\u09DF\u09BE\u099F\u09BE\u09B0\u09AA\u09CD\u09B0\u09C1\u09AB \u09B0\u09C7\u099F\u09BF\u0982\u09AF\u09C1\u0995\u09CD\u09A4 \u09AA\u09CB\u09B0\u09CD\u099F\u09C7\u09AC\u09B2 \u09AC\u09CD\u09B2\u09C1\u099F\u09C1\u09A5 \u09B8\u09CD\u09AA\u09BF\u0995\u09BE\u09B0\u0964 \u0986\u0989\u099F\u09A1\u09CB\u09B0 \u09AA\u09BF\u0995\u09A8\u09BF\u0995 \u0993 \u09B0\u09C1\u09AE\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09B8\u09C7\u09B0\u09BE\u0964",
    "benefits": [
      "\u09E8\u09E6 \u0993\u09DF\u09BE\u099F \u0995\u09CD\u09B0\u09BF\u09B8\u09CD\u099F\u09BE\u09B2 \u0995\u09CD\u09B2\u09BF\u09DF\u09BE\u09B0 \u09B8\u09CD\u099F\u09C7\u09B0\u09BF\u0993 \u09B8\u09BE\u0989\u09A8\u09CD\u09A1",
      "\u09E7\u09EC \u0998\u09A3\u09CD\u099F\u09BE \u098F\u0995\u099F\u09BE\u09A8\u09BE \u09AE\u09BF\u0989\u099C\u09BF\u0995 \u09AA\u09CD\u09B2\u09C7-\u099F\u09BE\u0987\u09AE",
      "\u099F\u09BF\u09A1\u09AC\u09CD\u09B2\u09BF\u0989\u098F\u09B8 \u09A1\u09C1\u09DF\u09BE\u09B2 \u09B8\u09CD\u09AA\u09BF\u0995\u09BE\u09B0 \u09AA\u09C7\u09DF\u09BE\u09B0\u09BF\u0982"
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
        "name": "\u09AE\u09C7\u09B9\u09C7\u09A6\u09C0 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u099B\u09CB\u099F \u09B9\u09B2\u09C7\u0993 \u09B8\u09BE\u0989\u09A8\u09CD\u09A1 \u0985\u09A8\u09C7\u0995 \u09B2\u09BE\u0989\u09A1 \u0993 \u0995\u09CD\u09B2\u09BF\u09DF\u09BE\u09B0\u0964"
      }
    ],
    "stock": 28,
    "sku": "ASBI-TECH-SPEAK",
    "barcode": "880740105100"
  },
  {
    "id": "tech-neckband-sport-107",
    "name": "40-Hour Battery Magnetic Neckband",
    "banglaName": "\u09AE\u09CD\u09AF\u09BE\u0997\u09A8\u09C7\u099F\u09BF\u0995 \u09AC\u09CD\u09B2\u09C1\u099F\u09C1\u09A5 \u09A8\u09C7\u0995\u09AC\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 112,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09E7\u09E6 \u09AE\u09BF\u09A8\u09BF\u099F \u099A\u09BE\u09B0\u09CD\u099C\u09C7 \u09E7\u09E6 \u0998\u09A3\u09CD\u099F\u09BE \u09AC\u09CD\u09AF\u09BE\u0995\u0986\u09AA \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u09AE\u09CD\u09AF\u09BE\u0997\u09A8\u09C7\u099F\u09BF\u0995 \u09AC\u09CD\u09B2\u09C1\u099F\u09C1\u09A5 \u09A8\u09C7\u0995\u09AC\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u0964 \u09A1\u09C1\u09DF\u09BE\u09B2 \u09AA\u09C7\u09DF\u09BE\u09B0\u09BF\u0982 \u0993 \u09AA\u09BE\u099E\u09CD\u099A\u09BF \u09AC\u09C7\u09B8 \u09B8\u09BE\u0989\u09A8\u09CD\u09A1\u0964",
    "benefits": [
      "\u09AE\u09CB\u099F \u09EA\u09E6 \u0998\u09A3\u09CD\u099F\u09BE \u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u09B2\u09BE\u0987\u09AB",
      "\u09AE\u09CD\u09AF\u09BE\u0997\u09A8\u09C7\u099F\u09BF\u0995 \u0985\u09A8/\u0985\u09AB \u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u09B8\u09C7\u09A8\u09CD\u09B8\u09B0",
      "\u09B8\u09CD\u09AA\u09CB\u09B0\u09CD\u099F\u09B8 \u0993 \u09AC\u09BE\u0987\u0995\u09BE\u09B0\u09A6\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09A6\u09B0\u09CD\u09B6"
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
        "name": "\u09B0\u09BE\u09B8\u09C7\u09A6 \u09AE\u09BF\u09DF\u09BE",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u099A\u09BE\u09B0\u09CD\u099C \u0985\u09A8\u09C7\u0995\u09A6\u09BF\u09A8 \u09A5\u09BE\u0995\u09C7, \u0995\u09B2 \u0995\u09A5\u09BE \u09B8\u09CD\u09AA\u09B7\u09CD\u099F \u09B6\u09CB\u09A8\u09BE \u09AF\u09BE\u09DF\u0964"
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
    "banglaName": "\u09E8\u09E6,\u09E6\u09E6\u09E6mAh \u09AB\u09BE\u09B8\u09CD\u099F \u09AA\u09BE\u0993\u09DF\u09BE\u09B0 \u09AC\u09CD\u09AF\u09BE\u0982\u0995",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 138,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1593259037198-c720f4420d7f?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1593259037198-c720f4420d7f?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09E8\u09E8.\u09EB \u0993\u09DF\u09BE\u099F \u09AA\u09BF\u09A1\u09BF \u0993 \u0995\u09C1\u0987\u0995 \u099A\u09BE\u09B0\u09CD\u099C \u09E9.\u09E6 \u09B8\u09BE\u09AA\u09CB\u09B0\u09CD\u099F\u09B8\u09B9 \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u09E8\u09E6,\u09E6\u09E6\u09E6mAh \u09B2\u09BF\u09A5\u09BF\u09DF\u09BE\u09AE-\u09AA\u09B2\u09BF\u09AE\u09BE\u09B0 \u09AA\u09BE\u0993\u09DF\u09BE\u09B0 \u09AC\u09CD\u09AF\u09BE\u0982\u0995\u0964 \u098F\u0995 \u09B8\u09BE\u09A5\u09C7 \u09E9\u099F\u09BF \u09A1\u09BF\u09AD\u09BE\u0987\u09B8 \u099A\u09BE\u09B0\u09CD\u099C \u0995\u09B0\u09BE \u09AF\u09BE\u09DF\u0964",
    "benefits": [
      "\u09E8\u09E6,\u09E6\u09E6\u09E6mAh \u09B0\u09BF\u09DF\u09C7\u09B2 \u0995\u09CD\u09AF\u09BE\u09AA\u09BE\u09B8\u09BF\u099F\u09BF \u0993 \u098F\u09B2\u0987\u09A1\u09BF \u09A1\u09BF\u09B8\u09AA\u09CD\u09B2\u09C7",
      "\u099F\u09BE\u0987\u09AA-\u09B8\u09BF \u0987\u09A8\u09AA\u09C1\u099F/\u0986\u0989\u099F\u09AA\u09C1\u099F + \u09E8\u099F\u09BF \u0987\u0989\u098F\u09B8\u09AC\u09BF \u09AA\u09CB\u09B0\u09CD\u099F",
      "\u0993\u09AD\u09BE\u09B0-\u09AD\u09CB\u09B2\u09CD\u099F\u09C7\u099C \u0993 \u09B6\u09B0\u09CD\u099F-\u09B8\u09BE\u09B0\u09CD\u0995\u09BF\u099F \u09AA\u09CD\u09B0\u09CB\u099F\u09C7\u0995\u09B6\u09A8"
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
        "name": "\u09A8\u09BE\u0988\u09AE \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0986\u09AE\u09BE\u09B0 \u09AB\u09CB\u09A8 \u09EA \u09AC\u09BE\u09B0\u09C7\u09B0 \u09AC\u09C7\u09B6\u09BF \u09AB\u09C1\u09B2 \u099A\u09BE\u09B0\u09CD\u099C \u09B9\u09DF\u0964"
      }
    ],
    "stock": 35,
    "sku": "ASBI-TECH-POWER",
    "barcode": "880931963177"
  },
  {
    "id": "tech-powerbank-slim-109",
    "name": "10000mAh MagSafe Wireless Power Bank",
    "banglaName": "\u09E7\u09E6,\u09E6\u09E6\u09E6mAh \u09B8\u09CD\u09B2\u09BF\u09AE \u09AA\u09BE\u0993\u09DF\u09BE\u09B0 \u09AC\u09CD\u09AF\u09BE\u0982\u0995",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 74,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09E7\u09EB \u0993\u09DF\u09BE\u099F \u09AE\u09CD\u09AF\u09BE\u0997\u09A8\u09C7\u099F\u09BF\u0995 \u0993\u09DF\u09CD\u09AF\u09BE\u09B0\u09B2\u09C7\u09B8 \u0993 \u09E8\u09E6 \u0993\u09DF\u09BE\u099F \u0995\u09C7\u09AC\u09B2 \u09AB\u09BE\u09B8\u09CD\u099F \u099A\u09BE\u09B0\u09CD\u099C\u09BF\u0982 \u09B8\u09BE\u09AA\u09CB\u09B0\u09CD\u099F\u09C7\u09A1 \u09AA\u0995\u09C7\u099F-\u09B8\u09BE\u0987\u099C \u09B8\u09CD\u09B2\u09BF\u09AE \u09AA\u09BE\u0993\u09DF\u09BE\u09B0 \u09AC\u09CD\u09AF\u09BE\u0982\u0995\u0964",
    "benefits": [
      "\u09B6\u0995\u09CD\u09A4\u09BF\u09B6\u09BE\u09B2\u09C0 \u09AE\u09CD\u09AF\u09BE\u0997\u09B8\u09C7\u09AB \u0993\u09DF\u09CD\u09AF\u09BE\u09B0\u09B2\u09C7\u09B8 \u099A\u09BE\u09B0\u09CD\u099C\u09BF\u0982",
      "\u09AA\u0995\u09C7\u099F\u09C7 \u09AC\u09B9\u09A8\u09AF\u09CB\u0997\u09CD\u09AF \u09AA\u09BE\u09A4\u09B2\u09BE \u0993 \u09B9\u09BE\u09B2\u0995\u09BE \u09AC\u09A1\u09BF",
      "\u0986\u0987\u09AB\u09CB\u09A8 \u0993 \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09CD\u09B0\u09DF\u09C7\u09A1 \u0989\u09AD\u09DF\u09C7\u09B0 \u0989\u09AA\u09AF\u09CB\u0997\u09C0"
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
        "name": "\u09B8\u09BE\u09AC\u09BF\u09A8\u09BE \u0987\u09DF\u09BE\u09B8\u09AE\u09BF\u09A8",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AC\u09CD\u09AF\u09BE\u0997\u09C7 \u0995\u09CD\u09AF\u09BE\u09B0\u09BF \u0995\u09B0\u09BE \u0996\u09C1\u09AC \u09B8\u09B9\u099C\u0964"
      }
    ],
    "stock": 30,
    "sku": "ASBI-TECH-POWER",
    "barcode": "880393899001"
  },
  {
    "id": "tech-charger-gan65w-110",
    "name": "65W GaN Dual-Port PD Fast Charger",
    "banglaName": "\u09EC\u09EB \u0993\u09DF\u09BE\u099F \u09AB\u09BE\u09B8\u09CD\u099F \u099A\u09BE\u09B0\u09CD\u099C\u09BE\u09B0",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 83,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B2\u09C7\u099F\u09C7\u09B8\u09CD\u099F GaN \u09AA\u09CD\u09B0\u09AF\u09C1\u0995\u09CD\u09A4\u09BF\u09B0 \u09EC\u09EB \u0993\u09DF\u09BE\u099F \u09AB\u09BE\u09B8\u09CD\u099F \u099A\u09BE\u09B0\u09CD\u099C\u09BE\u09B0\u0964 \u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F\u09AB\u09CB\u09A8, \u099F\u09CD\u09AF\u09BE\u09AC\u09B2\u09C7\u099F \u0993 \u09AE\u09CD\u09AF\u09BE\u0995\u09AC\u09C1\u0995/\u09B2\u09CD\u09AF\u09BE\u09AA\u099F\u09AA \u09A6\u09CD\u09B0\u09C1\u09A4 \u0993 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A6\u09C7 \u099A\u09BE\u09B0\u09CD\u099C \u0995\u09B0\u09C7\u0964",
    "benefits": [
      "\u09E8\u099F\u09BF \u099F\u09BE\u0987\u09AA-\u09B8\u09BF + \u09E7\u099F\u09BF \u0987\u0989\u098F\u09B8\u09AC\u09BF-\u098F \u09AA\u09CB\u09B0\u09CD\u099F",
      "\u0997\u09B0\u09AE \u09A8\u09BE \u09B9\u09DF\u09C7\u0987 \u09EC\u09EBW \u09AA\u09BF\u09A1\u09BF \u09AB\u09BE\u09B8\u09CD\u099F \u099A\u09BE\u09B0\u09CD\u099C",
      "\u0995\u09AE\u09AA\u09CD\u09AF\u09BE\u0995\u09CD\u099F \u09B8\u09BE\u0987\u099C \u0993 \u0993\u09AD\u09BE\u09B0-\u09B9\u09BF\u099F \u09AA\u09CD\u09B0\u09CB\u099F\u09C7\u0995\u09B6\u09A8"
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
        "name": "\u0986\u09B0\u09BE\u09AB\u09BE\u09A4 \u09B0\u09B9\u09AE\u09BE\u09A8",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09B2\u09CD\u09AF\u09BE\u09AA\u099F\u09AA \u0993 \u09AB\u09CB\u09A8 \u09A6\u09C1\u099F\u09CB\u0987 \u099A\u09BE\u09B0\u09CD\u099C \u0995\u09B0\u09A4\u09C7 \u09AA\u09BE\u09B0\u099B\u09BF\u0964"
      }
    ],
    "stock": 25,
    "sku": "ASBI-TECH-CHARG",
    "barcode": "880898276188"
  },
  {
    "id": "tech-cable-3in1-111",
    "name": "100W Braided 3-in-1 Fast Charging Cable",
    "banglaName": "\u09AC\u09CD\u09B0\u09C7\u0987\u09A1\u09C7\u09A1 \u09AB\u09BE\u09B8\u09CD\u099F \u099A\u09BE\u09B0\u09CD\u099C\u09BF\u0982 \u0995\u09C7\u09AC\u09B2",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 95,
    "discountPercent": 12,
    "image": "https://images.unsplash.com/photo-1760348213270-7cd00b8c3405?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1760348213270-7cd00b8c3405?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09A8\u09BE\u0987\u09B2\u09A8 \u09AC\u09CD\u09B0\u09C7\u0987\u09A1\u09C7\u09A1 \u09E7\u09E6\u09E6 \u0993\u09DF\u09BE\u099F \u09E9-\u0987\u09A8-\u09E7 \u09AB\u09BE\u09B8\u09CD\u099F \u099A\u09BE\u09B0\u09CD\u099C\u09BF\u0982 \u0995\u09C7\u09AC\u09B2 (Type-C, Lightning, Micro USB)\u0964 \u09B8\u09B9\u099C\u09C7 \u099B\u09BF\u0981\u09DC\u09C7 \u09AF\u09BE\u09DF \u09A8\u09BE \u0993 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09A1\u09C7\u099F\u09BE \u099F\u09CD\u09B0\u09BE\u09A8\u09CD\u09B8\u09AB\u09BE\u09B0 \u0995\u09B0\u09C7\u0964",
    "benefits": [
      "\u098F\u0995 \u0995\u09C7\u09AC\u09B2\u09C7 \u09B8\u09AC \u09A1\u09BF\u09AD\u09BE\u0987\u09B8 \u099A\u09BE\u09B0\u09CD\u099C (3-in-1)",
      "\u09E8\u09E6,\u09E6\u09E6\u09E6+ \u09AC\u09C7\u09A8\u09CD\u09A1 \u099F\u09C7\u09B8\u09CD\u099F\u09C7\u09A1 \u09AE\u099C\u09AC\u09C1\u09A4 \u0995\u09C7\u09AC\u09B2",
      "\u09E7.\u09EB \u09AE\u09BF\u099F\u09BE\u09B0 \u0986\u09A6\u09B0\u09CD\u09B6 \u09A6\u09C8\u09B0\u09CD\u0998\u09CD\u09AF"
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
        "name": "\u09B9\u09BE\u09B8\u09BF\u09AC\u09C1\u09B2 \u09B9\u0995",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0996\u09C1\u09AC \u09B6\u0995\u09CD\u09A4\u09AA\u09CB\u0995\u09CD\u09A4 \u0995\u09C7\u09AC\u09B2 \u0993 \u09AB\u09BE\u09B8\u09CD\u099F \u099A\u09BE\u09B0\u09CD\u099C \u09B9\u09DF\u0964"
      }
    ],
    "stock": 60,
    "sku": "ASBI-TECH-CABLE",
    "barcode": "880450099604"
  },
  {
    "id": "tech-powerstrip-usb-112",
    "name": "Multi-Port Surge Protector Power Strip",
    "banglaName": "\u09AE\u09BE\u09B2\u09CD\u099F\u09BF-\u09AA\u09CB\u09B0\u09CD\u099F \u09AA\u09BE\u0993\u09DF\u09BE\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u09AA",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 67,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1581558775369-0fe7925f0035?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1581558775369-0fe7925f0035?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09EA\u099F\u09BF \u0987\u0989\u09A8\u09BF\u09AD\u09BE\u09B0\u09CD\u09B8\u09BE\u09B2 \u098F\u09B8\u09BF \u09B8\u0995\u09C7\u099F \u0993 \u09E9\u099F\u09BF \u0987\u0989\u098F\u09B8\u09AC\u09BF \u09AA\u09CB\u09B0\u09CD\u099F\u09AF\u09C1\u0995\u09CD\u09A4 \u09AB\u09BE\u09DF\u09BE\u09B0-\u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A1\u09CD\u09AF\u09BE\u09A8\u09CD\u099F \u09B8\u09BE\u09B0\u09CD\u099C \u09AA\u09CD\u09B0\u09CB\u099F\u09C7\u0995\u09CD\u099F\u09B0 \u09AA\u09BE\u0993\u09DF\u09BE\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u09AA\u0964 \u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0, \u099F\u09BF\u09AD\u09BF \u0993 \u09B0\u09BE\u0989\u099F\u09BE\u09B0 \u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BE\u09DF \u09B8\u09C7\u09B0\u09BE\u0964",
    "benefits": [
      "\u09ED\u09EB\u09E6\xB0 \u09B8\u09C7\u09B2\u09B8\u09BF\u09DF\u09BE\u09B8 \u09AB\u09BE\u09DF\u09BE\u09B0-\u09AA\u09CD\u09B0\u09C1\u09AB \u09AA\u09BF\u09B8\u09BF \u09AC\u09A1\u09BF",
      "\u0987\u09A8\u09AC\u09BF\u09B2\u09CD\u099F \u09B8\u09BE\u09B0\u09CD\u099C \u09AA\u09CD\u09B0\u09CB\u099F\u09C7\u0995\u09B6\u09A8 \u0993 \u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0 \u09B8\u09C1\u0987\u099A",
      "\u09E8 \u09AE\u09BF\u099F\u09BE\u09B0 \u09B9\u09C7\u09AD\u09BF-\u09A1\u09BF\u0989\u099F\u09BF \u0995\u09AA\u09BE\u09B0 \u0995\u09C7\u09AC\u09B2"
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
        "name": "\u09B6\u09BE\u0995\u09BF\u09B2 \u0986\u09B9\u09AE\u09C7\u09A6",
        "rating": 5,
        "date": "\u09EC \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AA\u09BF\u09B8\u09BF \u09B8\u09C7\u099F\u0986\u09AA\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A6\u09BE\u09B0\u09C1\u09A3 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A6\u0964"
      }
    ],
    "stock": 32,
    "sku": "ASBI-TECH-POWER",
    "barcode": "880778841701"
  },
  {
    "id": "tech-hub-usbc-113",
    "name": "7-in-1 USB-C Multiport Hub Adapter",
    "banglaName": "\u09ED-\u0987\u09A8-\u09E7 \u0987\u0989\u098F\u09B8\u09AC\u09BF-\u09B8\u09BF \u09AE\u09BE\u09B2\u09CD\u099F\u09BF\u09AA\u09CB\u09B0\u09CD\u099F \u09B9\u09BE\u09AC",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 124,
    "discountPercent": 18,
    "image": "https://images.unsplash.com/photo-1760376789478-c1023d2dc007?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1760376789478-c1023d2dc007?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09B2\u09CD\u09AF\u09BE\u09AA\u099F\u09AA, \u09AE\u09CD\u09AF\u09BE\u0995\u09AC\u09C1\u0995 \u0993 \u099F\u09BE\u0987\u09AA-\u09B8\u09BF \u09AB\u09CB\u09A8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09EA\u0995\u09C7 \u098F\u0987\u099A\u09A1\u09BF\u098F\u09AE\u0986\u0987, \u09E9\u099F\u09BF \u0987\u0989\u098F\u09B8\u09AC\u09BF \u09E9.\u09E6 \u09AA\u09CB\u09B0\u09CD\u099F, \u09E7\u09E6\u09E6 \u0993\u09DF\u09BE\u099F \u09AA\u09BF\u09A1\u09BF \u099A\u09BE\u09B0\u09CD\u099C\u09BF\u0982 \u098F\u09AC\u0982 \u098F\u09B8\u09A1\u09BF \u0995\u09BE\u09B0\u09CD\u09A1 \u09B0\u09BF\u09A1\u09BE\u09B0\u09B8\u09B9 \u09ED-\u0987\u09A8-\u09E7 \u0985\u09CD\u09AF\u09BE\u09B2\u09C1\u09AE\u09BF\u09A8\u09BF\u09AF\u09BC\u09BE\u09AE \u09AE\u09BE\u09B2\u09CD\u099F\u09BF\u09AA\u09CB\u09B0\u09CD\u099F \u09B9\u09BE\u09AC\u0964",
    "benefits": [
      "4K HDMI \u0986\u0989\u099F\u09AA\u09C1\u099F \u0993 \u09EBGbps \u09A6\u09CD\u09B0\u09C1\u09A4 \u09A1\u09C7\u099F\u09BE \u099F\u09CD\u09B0\u09BE\u09A8\u09CD\u09B8\u09AB\u09BE\u09B0",
      "\u09E7\u09E6\u09E6 \u0993\u09DF\u09BE\u099F \u09AB\u09BE\u09B8\u09CD\u099F \u09AA\u09BF\u09A1\u09BF \u09AA\u09BE\u09B8-\u09A5\u09CD\u09B0\u09C1 \u099A\u09BE\u09B0\u09CD\u099C\u09BF\u0982",
      "\u099F\u09C7\u0995\u09B8\u0987 \u0985\u09CD\u09AF\u09BE\u09B2\u09C1\u09AE\u09BF\u09A8\u09BF\u09AF\u09BC\u09BE\u09AE \u0985\u09CD\u09AF\u09BE\u09B2\u09DF \u09AC\u09A1\u09BF"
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
        "name": "\u09A4\u09CC\u09B9\u09BF\u09A6 \u0986\u09B9\u09AE\u09C7\u09A6",
        "rating": 5,
        "date": "\u09E7 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AE\u09CD\u09AF\u09BE\u0995\u09AC\u09C1\u0995\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09A6\u09BE\u09B0\u09C1\u09A3 \u0995\u09BE\u099C \u0995\u09B0\u09C7, \u09AC\u09BF\u09B2\u09CD\u09A1 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u099A\u09AE\u09CE\u0995\u09BE\u09B0\u0964"
      }
    ],
    "stock": 25,
    "sku": "ASBI-TECH-HUB",
    "barcode": "880593629475"
  },
  {
    "id": "tech-mouse-wireless-114",
    "name": "Ergonomic Silent Wireless Mouse",
    "banglaName": "\u09B8\u09BE\u0987\u09B2\u09C7\u09A8\u09CD\u099F \u0993\u09DF\u09CD\u09AF\u09BE\u09B0\u09B2\u09C7\u09B8 \u09AE\u09BE\u0989\u09B8",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 79,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u0985\u09AB\u09BF\u09B8 \u0993 \u09B9\u09CB\u09AE \u0995\u09BE\u099C\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09BF\u0983\u09B6\u09AC\u09CD\u09A6 \u0995\u09CD\u09B2\u09BF\u0995 (Silent Click) \u098F\u09AC\u0982 \u09A1\u09C1\u09AF\u09BC\u09BE\u09B2 \u09AE\u09CB\u09A1 (Bluetooth + 2.4GHz USB) \u09B8\u09BE\u09AA\u09CB\u09B0\u09CD\u099F\u09AF\u09C1\u0995\u09CD\u09A4 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09AF\u09BC\u0995 \u09B0\u09BF\u099A\u09BE\u09B0\u09CD\u099C\u09C7\u09AC\u09B2 \u0993\u09DF\u09CD\u09AF\u09BE\u09B0\u09B2\u09C7\u09B8 \u09AE\u09BE\u0989\u09B8\u0964",
    "benefits": [
      "\u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09A8\u09BF\u0983\u09B6\u09AC\u09CD\u09A6 \u0995\u09CD\u09B2\u09BF\u0995 \u0993 \u09E7\u09EC\u09E6\u09E6/\u09E8\u09EA\u09E6\u09E6 DPI \u0985\u09CD\u09AF\u09BE\u09A1\u099C\u09BE\u09B8\u09CD\u099F\u09AE\u09C7\u09A8\u09CD\u099F",
      "\u099F\u09BE\u0987\u09AA-\u09B8\u09BF \u09B0\u09BF\u099A\u09BE\u09B0\u09CD\u099C\u09C7\u09AC\u09B2 \u09A6\u09C0\u09B0\u09CD\u0998\u09B8\u09CD\u09A5\u09BE\u09AF\u09BC\u09C0 \u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF",
      "\u09B9\u09BE\u09A4\u09C7\u09B0 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09AF\u09BC\u0995 \u098F\u09B0\u0997\u09CB\u09A8\u09AE\u09BF\u0995 \u09A1\u09BF\u099C\u09BE\u0987\u09A8"
    ],
    "variants": [
      {
        "size": "Matte Black",
        "price": 850,
        "originalPrice": 1e3,
        "stock": 35
      }
    ],
    "reviews": [
      {
        "name": "\u09A8\u09BE\u099C\u09AE\u09C1\u09B2 \u09B9\u09C1\u09A6\u09BE",
        "rating": 5,
        "date": "\u09EA \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0995\u09CD\u09B2\u09BF\u0995 \u098F\u0995\u09A6\u09AE \u09B8\u09BE\u0989\u09A8\u09CD\u09A1\u09B2\u09C7\u09B8 \u0993 \u09B9\u09BE\u09A4\u09C7 \u09A7\u09B0\u09A4\u09C7 \u0996\u09C1\u09AC \u0986\u09B0\u09BE\u09AE\u0964"
      }
    ],
    "stock": 35,
    "sku": "ASBI-TECH-MOUSE",
    "barcode": "880866478947"
  },
  {
    "id": "tech-kettle-steel-115",
    "name": "1.8L Stainless Steel Electric Kettle",
    "banglaName": "\u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09BF\u0995 \u0995\u09C7\u099F\u09B2\u09BF",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 116,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1603251871185-8f18ed9bc9f2?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1603251871185-8f18ed9bc9f2?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09E7\u09EB\u09E6\u09E6 \u0993\u09DF\u09BE\u099F \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09BF\u099F\u09BF\u0982 \u0995\u09CD\u09B7\u09AE\u09A4\u09BE\u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8 \u09E7.\u09EE \u09B2\u09BF\u099F\u09BE\u09B0 \u09AB\u09C1\u09A1-\u0997\u09CD\u09B0\u09C7\u09A1 \u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09BF\u0995 \u0995\u09C7\u099F\u09B2\u09BF\u0964 \u09AE\u09BE\u09A4\u09CD\u09B0 \u09E9 \u09AE\u09BF\u09A8\u09BF\u099F\u09C7 \u09AA\u09BE\u09A8\u09BF \u09AB\u09C1\u099F\u09BF\u09DF\u09C7 \u0985\u099F\u09CB-\u09B6\u09BE\u099F\u0985\u09AB \u09B9\u09DF\u0964",
    "benefits": [
      "\u0985\u099F\u09CB \u09B6\u09BE\u099F-\u0985\u09AB \u0993 \u09AC\u09DF\u09C7\u09B2-\u09A1\u09CD\u09B0\u09BE\u0987 \u09AA\u09CD\u09B0\u09CB\u099F\u09C7\u0995\u09B6\u09A8",
      "\u09E9\u09EC\u09E6\xB0 \u09B0\u09CB\u099F\u09C7\u099F\u09BF\u0982 \u0995\u09B0\u09CD\u09A1\u09B2\u09C7\u09B8 \u09AC\u09C7\u09B8",
      "\u099A\u09BE, \u0995\u09AB\u09BF \u0993 \u09AC\u09BE\u099A\u09CD\u099A\u09BE\u09A6\u09C7\u09B0 \u09A6\u09C1\u09A7 \u09A4\u09C8\u09B0\u09BF\u09A4\u09C7 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A6"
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
        "name": "\u09B0\u09CB\u0995\u09B8\u09BE\u09A8\u09BE \u0986\u0995\u09CD\u09A4\u09BE\u09B0",
        "rating": 5,
        "date": "\u09E8 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u0996\u09C1\u09AC \u09A6\u09CD\u09B0\u09C1\u09A4 \u09AA\u09BE\u09A8\u09BF \u0997\u09B0\u09AE \u09B9\u09DF, \u0985\u099F\u09CB \u0985\u09AB \u09AB\u09BE\u0982\u09B6\u09A8 \u09AD\u09BE\u09B2\u09CB \u0995\u09BE\u099C \u0995\u09B0\u09C7\u0964"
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
    "banglaName": "\u0997\u09CD\u09B2\u09BE\u09B8 \u098F\u09B2\u0987\u09A1\u09BF \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09BF\u0995 \u0995\u09C7\u099F\u09B2\u09BF",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 68,
    "discountPercent": 14,
    "image": "https://images.unsplash.com/photo-1650940925927-f4a30c930a4d?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1650940925927-f4a30c930a4d?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AC\u09CD\u09B2\u09C1 \u098F\u09B2\u0987\u09A1\u09BF \u0987\u09B2\u09C1\u09AE\u09BF\u09A8\u09C7\u09B6\u09A8 \u0993 \u09A4\u09BE\u09AA-\u09B8\u09B9\u09A8\u09B6\u09C0\u09B2 \u09AC\u09CB\u09B0\u09CB\u09B8\u09BF\u09B2\u09BF\u0995\u09C7\u099F \u0997\u09CD\u09B2\u09BE\u09B8\u09C7\u09B0 \u09E7.\u09ED \u09B2\u09BF\u099F\u09BE\u09B0 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09BF\u0995 \u0995\u09C7\u099F\u09B2\u09BF\u0964 \u0997\u09CD\u09B0\u09BF\u09A8 \u099F\u09BF \u0993 \u09B9\u09BE\u09B0\u09CD\u09AC\u09BE\u09B2 \u099F\u09BF \u09A4\u09C8\u09B0\u09BF\u09A4\u09C7 \u0985\u09A8\u09A8\u09CD\u09AF\u0964",
    "benefits": [
      "\u09B9\u09BF\u099F-\u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u099F \u09AC\u09CB\u09B0\u09CB\u09B8\u09BF\u09B2\u09BF\u0995\u09C7\u099F \u0997\u09CD\u09B2\u09BE\u09B8",
      "\u0986\u0995\u09B0\u09CD\u09B7\u09A3\u09C0\u09DF \u09AC\u09CD\u09B2\u09C1 \u098F\u09B2\u0987\u09A1\u09BF \u09B2\u09BE\u0987\u099F \u09B0\u09BF\u0982",
      "\u09E7\u09E6\u09E6% BPA-\u09AB\u09CD\u09B0\u09BF \u0993 \u09B8\u09B9\u099C \u0995\u09CD\u09B2\u09BF\u09A8\u09BF\u0982"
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
        "name": "\u09A4\u09BE\u09B9\u09AE\u09BF\u09A6 \u099A\u09CC\u09A7\u09C1\u09B0\u09C0",
        "rating": 5,
        "date": "\u09EB \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09A6\u09C7\u0996\u09A4\u09C7 \u09AF\u09C7\u09AE\u09A8 \u09B8\u09C1\u09A8\u09CD\u09A6\u09B0, \u0995\u09BE\u099C\u0993 \u09A4\u09C7\u09AE\u09A8 \u09AB\u09BE\u09B8\u09CD\u099F\u0964"
      }
    ],
    "stock": 22,
    "sku": "ASBI-TECH-KETTL",
    "barcode": "880448600981"
  },
  {
    "id": "tech-lamp-desk-led-117",
    "name": "Rechargeable Eye-Care LED Study Desk Lamp",
    "banglaName": "\u09B0\u09BF\u099A\u09BE\u09B0\u09CD\u099C\u09C7\u09AC\u09B2 \u098F\u09B2\u0987\u09A1\u09BF \u09A1\u09C7\u09B8\u09CD\u0995 \u09B2\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09A8\u09BF\u0995\u09CD\u09B8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 91,
    "discountPercent": 15,
    "image": "https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?auto=format&fit=crop&w=1600&q=90",
    "gallery": [
      "https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?auto=format&fit=crop&w=1600&q=90"
    ],
    "description": "\u09AB\u09CD\u09B2\u09BF\u0995\u09BE\u09B0-\u09AB\u09CD\u09B0\u09BF \u0986\u0987-\u0995\u09C7\u09DF\u09BE\u09B0 \u098F\u09B2\u0987\u09A1\u09BF \u09B0\u09BF\u099A\u09BE\u09B0\u09CD\u099C\u09C7\u09AC\u09B2 \u09A1\u09C7\u09B8\u09CD\u0995 \u09B2\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA\u0964 \u09E9\u099F\u09BF \u0995\u09BE\u09B2\u09BE\u09B0 \u09AE\u09CB\u09A1 \u0993 \u099F\u09BE\u099A \u09A1\u09BF\u09AE\u09BF\u0982 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE\u09B8\u09B9 \u09AA\u09DC\u09BE\u09B6\u09CB\u09A8\u09BE \u0993 \u09B2\u09CD\u09AF\u09BE\u09AA\u099F\u09AA \u0995\u09BE\u099C\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09A6\u09B0\u09CD\u09B6\u0964",
    "benefits": [
      "\u09E9\u09EC\u09E6\u09E6mAh \u09B0\u09BF\u099A\u09BE\u09B0\u09CD\u099C\u09C7\u09AC\u09B2 \u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF (\u09B2\u09CB\u09A1\u09B6\u09C7\u09A1\u09BF\u0982\u09DF\u09C7 \u09EE \u0998\u09A3\u09CD\u099F\u09BE \u09AC\u09CD\u09AF\u09BE\u0995\u0986\u09AA)",
      "\u09E9\u099F\u09BF \u09B2\u09BE\u0987\u099F \u09AE\u09CB\u09A1 (Warm, Natural, White)",
      "\u09AB\u09CB\u09B2\u09CD\u09A1\u09C7\u09AC\u09B2 \u0993 \u09AA\u09C7\u09A8-\u09B9\u09CB\u09B2\u09CD\u09A1\u09BE\u09B0 \u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1"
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
        "name": "\u09A4\u09BE\u09A8\u099C\u09BF\u09AE\u09C1\u09B2 \u09B9\u0995",
        "rating": 5,
        "date": "\u09E9 \u09A6\u09BF\u09A8 \u0986\u0997\u09C7",
        "comment": "\u09AA\u09DC\u09BE\u09B6\u09CB\u09A8\u09BE\u09B0 \u099F\u09C7\u09AC\u09BF\u09B2\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A6\u09BE\u09B0\u09C1\u09A3, \u0986\u09B2\u09CB \u099A\u09CB\u0996\u09C7 \u09B2\u09BE\u0997\u09C7 \u09A8\u09BE\u0964"
      }
    ],
    "stock": 35,
    "sku": "ASBI-TECH-LAMP-",
    "barcode": "880808540027"
  },
  {
    "id": "honey-comb-jar-118",
    "name": "Pure Honeycomb Raw Honey Jar",
    "banglaName": "\u099A\u09BE\u0995\u09B8\u09B9 \u0996\u09BE\u0981\u099F\u09BF \u09AE\u09A7\u09C1 (\u09B9\u09BE\u09A8\u09BF\u0995\u09AE\u09CD\u09AC \u099C\u09BE\u09B0)",
    "category": "honey",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u09AE\u09A7\u09C1",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 14,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Small_Honey_Jar_with_Honeycomb.jpg/1280px-Small_Honey_Jar_with_Honeycomb.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Small_Honey_Jar_with_Honeycomb.jpg/1280px-Small_Honey_Jar_with_Honeycomb.jpg"
    ],
    "description": "\u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u09AE\u09CC\u099A\u09BE\u0995\u09C7\u09B0 \u099F\u09C1\u0995\u09B0\u09BE\u09B8\u09B9 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0993 \u0985\u09AA\u09B0\u09BF\u09B6\u09CB\u09A7\u09BF\u09A4 \u0996\u09BE\u0981\u099F\u09BF \u09AE\u09A7\u09C1\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0996\u09BE\u0981\u099F\u09BF \u09AE\u09CC\u099A\u09BE\u0995\u09B8\u09B9 \u09AE\u09A7\u09C1",
      "\u0995\u09CB\u09A8\u09CB \u099A\u09BF\u09A8\u09BF \u09AC\u09BE \u09AA\u09CD\u09B0\u09BF\u099C\u09BE\u09B0\u09AD\u09C7\u099F\u09BF\u09AD \u09A8\u09C7\u0987",
      "\u09B0\u09CB\u0997 \u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7 \u0995\u09CD\u09B7\u09AE\u09A4\u09BE \u09AC\u09BE\u09DC\u09BE\u09DF"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 950,
        "originalPrice": 1120,
        "stock": 25,
        "sku": "ASBI-HON-231-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1820,
        "originalPrice": 2150,
        "stock": 25,
        "sku": "ASBI-HON-231-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-honey-comb-jar-118-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AC\u09C1\u09A8\u09CB \u09AB\u09C1\u09B2\u09C7\u09B0 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0995\u09BE\u0981\u099A\u09BE \u09AE\u09A7\u09C1",
    "category": "honey",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u09AE\u09A7\u09C1",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 15,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Raw_Honey_For_Sale_%28223971915%29.jpeg/1280px-Raw_Honey_For_Sale_%28223971915%29.jpeg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Raw_Honey_For_Sale_%28223971915%29.jpeg/1280px-Raw_Honey_For_Sale_%28223971915%29.jpeg"
    ],
    "description": "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AC\u09C1\u09A8\u09CB \u09AB\u09C1\u09B2 \u09A5\u09C7\u0995\u09C7 \u09B8\u0982\u0997\u09C3\u09B9\u09C0\u09A4 \u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09BF \u0993 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u0995\u09B0 \u0995\u09BE\u0981\u099A\u09BE \u09AE\u09A7\u09C1\u0964",
    "benefits": [
      "\u09B6\u09A4\u09AD\u09BE\u0997 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AC\u09C1\u09A8\u09CB \u09AB\u09C1\u09B2\u09C7\u09B0 \u09AE\u09A7\u09C1",
      "\u09B9\u099C\u09AE\u09B6\u0995\u09CD\u09A4\u09BF \u0993 \u098F\u09A8\u09BE\u09B0\u09CD\u099C\u09BF \u09AC\u09C3\u09A6\u09CD\u09A7\u09BF\u09A4\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 780,
        "originalPrice": 920,
        "stock": 26,
        "sku": "ASBI-HON-232-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1490,
        "originalPrice": 1750,
        "stock": 26,
        "sku": "ASBI-HON-232-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-honey-wildflower-119-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09AE\u09BE\u09A8\u09C1\u0995\u09BE \u09B0\u09BF\u099C\u09BE\u09B0\u09CD\u09AD \u09AE\u09A7\u09C1",
    "category": "honey",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u09AE\u09A7\u09C1",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 16,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Manuka_Honey_Examples.jpg/1280px-Manuka_Honey_Examples.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Manuka_Honey_Examples.jpg/1280px-Manuka_Honey_Examples.jpg"
    ],
    "description": "\u0989\u099A\u09CD\u099A \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF-\u0985\u0995\u09CD\u09B8\u09BF\u09A1\u09C7\u09A8\u09CD\u099F \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0997\u09CD\u09B0\u09C7\u09A1 \u09AE\u09BE\u09A8\u09C1\u0995\u09BE \u09B9\u09BE\u09A8\u09BF\u0964",
    "benefits": [
      "\u0989\u099A\u09CD\u099A \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF\u09AC\u09CD\u09AF\u09BE\u0995\u099F\u09C7\u09B0\u09BF\u09DF\u09BE\u09B2 \u0997\u09C1\u09A3\u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8",
      "\u0997\u09B2\u09BE \u09AC\u09CD\u09AF\u09A5\u09BE \u0993 \u09B8\u09B0\u09CD\u09A6\u09BF-\u0995\u09BE\u09B6\u09BF\u09A4\u09C7 \u0995\u09BE\u09B0\u09CD\u09AF\u0995\u09B0"
    ],
    "variants": [
      {
        "label": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 1650,
        "originalPrice": 1950,
        "stock": 27,
        "sku": "ASBI-HON-233-V1"
      },
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 3150,
        "originalPrice": 3700,
        "stock": 27,
        "sku": "ASBI-HON-233-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-honey-manuka-reserve-120-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0997\u09CB\u09B2\u09CD\u09A1\u09C7\u09A8 \u09B9\u09BE\u09B0\u09AD\u09C7\u09B8\u09CD\u099F \u09AB\u09CD\u09AF\u09BE\u09AE\u09BF\u09B2\u09BF \u09AE\u09A7\u09C1 (\u09E7 \u09B2\u09BF\u099F\u09BE\u09B0)",
    "category": "honey",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u09AE\u09A7\u09C1",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 17,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/1LitreHonig.jpg/1280px-1LitreHonig.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/1LitreHonig.jpg/1280px-1LitreHonig.jpg"
    ],
    "description": "\u09AA\u09B0\u09BF\u09AC\u09BE\u09B0\u09C7\u09B0 \u09A6\u09C8\u09A8\u09A8\u09CD\u09A6\u09BF\u09A8 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09B8\u09BE\u09B6\u09CD\u09B0\u09DF\u09C0 \u09E7 \u09B2\u09BF\u099F\u09BE\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u09AE\u09A7\u09C1\u09B0 \u099C\u09BE\u09B0\u0964",
    "benefits": [
      "\u09B2\u09CD\u09AF\u09BE\u09AC \u099F\u09C7\u09B8\u09CD\u099F\u09C7\u09A1 \u09B6\u09A4\u09AD\u09BE\u0997 \u0996\u09BE\u0981\u099F\u09BF",
      "\u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u099A\u09BE \u0993 \u09A8\u09BE\u09B6\u09A4\u09BE\u09B0 \u0986\u09A6\u09B0\u09CD\u09B6"
    ],
    "variants": [
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1450,
        "originalPrice": 1700,
        "stock": 28,
        "sku": "ASBI-HON-234-V1"
      },
      {
        "label": "\u09E8 \u0995\u09C7\u099C\u09BF",
        "price": 2790,
        "originalPrice": 3250,
        "stock": 28,
        "sku": "ASBI-HON-234-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-honey-golden-harvest-121-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0985\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09BE\u09B0 \u0995\u09AE\u09CD\u09AC \u0986\u09B0\u09CD\u099F\u09BF\u09B8\u09BE\u09A8 \u09AE\u09A7\u09C1",
    "category": "honey",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u09AE\u09A7\u09C1",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 18,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Small_Honey_Jar_with_Honeycomb_-_51329904367.jpg/1280px-Small_Honey_Jar_with_Honeycomb_-_51329904367.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Small_Honey_Jar_with_Honeycomb_-_51329904367.jpg/1280px-Small_Honey_Jar_with_Honeycomb_-_51329904367.jpg"
    ],
    "description": "\u09B8\u09CD\u09AC\u099A\u09CD\u099B \u0995\u09BE\u099A\u09C7\u09B0 \u099C\u09BE\u09B0\u09C7 \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09BF\u09A4 \u0996\u09BE\u0981\u099F\u09BF \u0985\u09CD\u09AF\u09BE\u09AE\u09CD\u09AC\u09BE\u09B0 \u09AE\u09A7\u09C1 \u0993 \u099A\u09BE\u0995\u09C7\u09B0 \u099F\u09C1\u0995\u09B0\u09BE\u0964",
    "benefits": [
      "\u0985\u09AA\u09B0\u09BF\u09B6\u09CB\u09A7\u09BF\u09A4 \u0993 \u0996\u09BE\u0981\u099F\u09BF \u09B8\u09CD\u09AC\u09BE\u09A6",
      "\u0997\u09BF\u09AB\u099F \u09A6\u09C7\u0993\u09DF\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0989\u09AA\u09AF\u09C1\u0995\u09CD\u09A4"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 890,
        "originalPrice": 1050,
        "stock": 29,
        "sku": "ASBI-HON-235-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1720,
        "originalPrice": 2e3,
        "stock": 29,
        "sku": "ASBI-HON-235-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-honey-amber-comb-122-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0998\u09B0\u09CB\u09DF\u09BE \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF\u09A4\u09C7 \u09A4\u09C8\u09B0\u09BF \u0996\u09BE\u0981\u099F\u09BF \u09A6\u09C7\u09B6\u09BF \u0998\u09BF",
    "category": "ghee",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u0998\u09BF",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 19,
    "discountPercent": 13,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Desi_ghee.JPG/1280px-Desi_ghee.JPG",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Desi_ghee.JPG/1280px-Desi_ghee.JPG"
    ],
    "description": "\u0997\u09B0\u09C1\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u09A6\u09C1\u09A7\u09C7\u09B0 \u09B8\u09B0 \u09A5\u09C7\u0995\u09C7 \u0990\u09A4\u09BF\u09B9\u09CD\u09AF\u09AC\u09BE\u09B9\u09C0 \u0998\u09B0\u09CB\u09DF\u09BE \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF\u09A4\u09C7 \u09A4\u09C8\u09B0\u09BF \u09A6\u09BE\u09A8\u09BE\u09A6\u09BE\u09B0 \u0998\u09BF\u0964",
    "benefits": [
      "\u09B6\u09A4\u09AD\u09BE\u0997 \u0996\u09BE\u0981\u099F\u09BF \u0997\u09B0\u09C1\u09B0 \u09A6\u09C1\u09A7\u09C7\u09B0 \u0998\u09BF",
      "\u09A6\u09BE\u09B0\u09C1\u09A3 \u0998\u09CD\u09B0\u09BE\u09A3 \u0993 \u09A6\u09BE\u09A8\u09BE\u09A6\u09BE\u09B0 \u099F\u09C7\u0995\u09CD\u09B8\u099A\u09BE\u09B0"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 1350,
        "originalPrice": 1550,
        "stock": 30,
        "sku": "ASBI-GHE-236-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 2600,
        "originalPrice": 2980,
        "stock": 30,
        "sku": "ASBI-GHE-236-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-ghee-desi-homemade-123-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AC\u09BF\u09B2\u09CB\u09A8\u09BE \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF\u09A4\u09C7 \u09A4\u09C8\u09B0\u09BF \u0996\u09BE\u0981\u099F\u09BF \u0997\u09BE\u0993\u09DF\u09BE \u0998\u09BF",
    "category": "ghee",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u0998\u09BF",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 20,
    "discountPercent": 14,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Pure_Ghee-Homemade-Maharashtra.jpg/1280px-Pure_Ghee-Homemade-Maharashtra.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Pure_Ghee-Homemade-Maharashtra.jpg/1280px-Pure_Ghee-Homemade-Maharashtra.jpg"
    ],
    "description": "\u09A6\u0987 \u09AE\u09A8\u09CD\u09A5\u09A8 \u0995\u09B0\u09C7 \u09AC\u09BF\u09B2\u09CB\u09A8\u09BE \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF\u09A4\u09C7 \u09A4\u09C8\u09B0\u09BF \u09B8\u09CB\u09A8\u09BE\u09B2\u09C0 \u09B0\u0999\u09C7\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u0997\u09BE\u0993\u09DF\u09BE \u0998\u09BF\u0964",
    "benefits": [
      "\u0995\u09CB\u09A8\u09CB \u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u09B0\u0999 \u09AC\u09BE \u09AB\u09CD\u09B2\u09C7\u09AD\u09BE\u09B0 \u09A8\u09C7\u0987",
      "\u09AA\u09CB\u09B2\u09BE\u0993, \u09AC\u09BF\u09B0\u09BF\u09DF\u09BE\u09A8\u09BF \u0993 \u09B9\u09BE\u09B2\u09C1\u09DF\u09BE\u09DF \u0985\u09A4\u09C1\u09B2\u09A8\u09C0\u09DF"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 1420,
        "originalPrice": 1650,
        "stock": 31,
        "sku": "ASBI-GHE-237-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 2750,
        "originalPrice": 3200,
        "stock": 31,
        "sku": "ASBI-GHE-237-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-ghee-maharashtra-pure-124-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0997\u09CB\u09B2\u09CD\u09A1\u09C7\u09A8 \u0995\u09CD\u09B2\u09CD\u09AF\u09BE\u09B0\u09BF\u09AB\u09BE\u09DF\u09C7\u09A1 \u0996\u09BE\u0981\u099F\u09BF \u09AC\u09BE\u099F\u09BE\u09B0 \u0998\u09BF",
    "category": "ghee",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u0998\u09BF",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 21,
    "discountPercent": 14,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Butterschmalz-3.jpg/1280px-Butterschmalz-3.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Butterschmalz-3.jpg/1280px-Butterschmalz-3.jpg"
    ],
    "description": "\u0989\u099A\u09CD\u099A \u09B8\u09CD\u09AE\u09CB\u0995 \u09AA\u09DF\u09C7\u09A8\u09CD\u099F\u09AF\u09C1\u0995\u09CD\u09A4 \u09B8\u09CB\u09A8\u09BE\u09B2\u09C0 \u0996\u09BE\u0981\u099F\u09BF \u0995\u09CD\u09B2\u09CD\u09AF\u09BE\u09B0\u09BF\u09AB\u09BE\u09DF\u09C7\u09A1 \u09AC\u09BE\u099F\u09BE\u09B0 \u0998\u09BF\u0964",
    "benefits": [
      "\u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF\u0995\u09B0 \u09AB\u09CD\u09AF\u09BE\u099F \u0993 \u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8 \u098F \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u09AD\u09BE\u099C\u09BE \u0993 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0989\u09AA\u09AF\u09C1\u0995\u09CD\u09A4"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 1290,
        "originalPrice": 1500,
        "stock": 32,
        "sku": "ASBI-GHE-238-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 2490,
        "originalPrice": 2900,
        "stock": 32,
        "sku": "ASBI-GHE-238-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-ghee-clarified-gold-125-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B0\u09DF\u09CD\u09AF\u09BE\u09B2 \u09B9\u09C7\u09B0\u09BF\u099F\u09C7\u099C \u0996\u09BE\u0981\u099F\u09BF \u0997\u09BE\u0993\u09DF\u09BE \u0998\u09BF",
    "category": "ghee",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u0998\u09BF",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 22,
    "discountPercent": 14,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Ghee_2.jpg/1280px-Ghee_2.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Ghee_2.jpg/1280px-Ghee_2.jpg"
    ],
    "description": "\u0989\u09A8\u09CD\u09A8\u09A4 \u09AE\u09BE\u09A8\u09C7\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u09A6\u09C1\u09A7 \u09A5\u09C7\u0995\u09C7 \u09A4\u09C8\u09B0\u09BF \u0990\u09A4\u09BF\u09B9\u09CD\u09AF\u09AC\u09BE\u09B9\u09C0 \u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09BF \u0997\u09BE\u0993\u09DF\u09BE \u0998\u09BF\u0964",
    "benefits": [
      "\u09B9\u099C\u09AE\u09AC\u09BE\u09A8\u09CD\u09A7\u09AC \u0993 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u0995\u09B0",
      "\u09AC\u09BF\u09B6\u09C1\u09A6\u09CD\u09A7\u09A4\u09BE\u09B0 \u09B6\u09A4\u09AD\u09BE\u0997 \u09A8\u09BF\u09B6\u09CD\u099A\u09DF\u09A4\u09BE"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 1380,
        "originalPrice": 1600,
        "stock": 33,
        "sku": "ASBI-GHE-239-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 2680,
        "originalPrice": 3100,
        "stock": 33,
        "sku": "ASBI-GHE-239-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-ghee-premium-jar-126-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09BE\u09A0\u09C7\u09B0 \u0998\u09BE\u09A8\u09BF\u09AD\u09BE\u0999\u09BE \u0996\u09BE\u0981\u099F\u09BF \u09B8\u09B0\u09BF\u09B7\u09BE\u09B0 \u09A4\u09C7\u09B2",
    "category": "oil",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u09A4\u09C7\u09B2",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 23,
    "discountPercent": 14,
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Dune_Aura_Mustard_oil_bottle_picture.jpg",
    "gallery": [
      "https://upload.wikimedia.org/wikipedia/commons/e/e1/Dune_Aura_Mustard_oil_bottle_picture.jpg"
    ],
    "description": "\u09A6\u09C7\u09B6\u09BF \u09B2\u09BE\u09B2 \u09B8\u09B0\u09BF\u09B7\u09BE \u09A5\u09C7\u0995\u09C7 \u0995\u09BE\u09A0\u09C7\u09B0 \u0998\u09BE\u09A8\u09BF\u09A4\u09C7 \u09AD\u09BE\u0999\u09BE \u099D\u09BE\u0981\u099D\u09BE\u09B2\u09CB \u0993 \u0996\u09BE\u0981\u099F\u09BF \u09B8\u09B0\u09BF\u09B7\u09BE\u09B0 \u09A4\u09C7\u09B2\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0995\u09CB\u09B2\u09CD\u09A1-\u09AA\u09CD\u09B0\u09C7\u09B8\u09A1 \u0993 \u0995\u09C7\u09AE\u09BF\u0995\u09CD\u09AF\u09BE\u09B2\u09AE\u09C1\u0995\u09CD\u09A4",
      "\u09AD\u09B0\u09CD\u09A4\u09BE, \u0986\u099A\u09BE\u09B0 \u0993 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09B8\u09C7\u09B0\u09BE"
    ],
    "variants": [
      {
        "label": "\u09E7 \u09B2\u09BF\u099F\u09BE\u09B0",
        "price": 420,
        "originalPrice": 490,
        "stock": 34,
        "sku": "ASBI-OIL-240-V1"
      },
      {
        "label": "\u09E8 \u09B2\u09BF\u099F\u09BE\u09B0",
        "price": 810,
        "originalPrice": 950,
        "stock": 34,
        "sku": "ASBI-OIL-240-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-oil-coldpress-mustard-127-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u098F\u0995\u09CD\u09B8\u099F\u09CD\u09B0\u09BE-\u09AD\u09BE\u09B0\u09CD\u099C\u09BF\u09A8 \u0985\u09B2\u09BF\u09AD \u0985\u09DF\u09C7\u09B2",
    "category": "oil",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u09A4\u09C7\u09B2",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 24,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Classic_Extra-Virgin_Olive_Oil.jpg/1280px-Classic_Extra-Virgin_Olive_Oil.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Classic_Extra-Virgin_Olive_Oil.jpg/1280px-Classic_Extra-Virgin_Olive_Oil.jpg"
    ],
    "description": "\u09AA\u09CD\u09B0\u09A5\u09AE \u0995\u09CB\u09B2\u09CD\u09A1-\u09AA\u09CD\u09B0\u09C7\u09B8 \u09A5\u09C7\u0995\u09C7 \u09B8\u0982\u0997\u09C3\u09B9\u09C0\u09A4 \u0996\u09BE\u0981\u099F\u09BF \u098F\u0995\u09CD\u09B8\u099F\u09CD\u09B0\u09BE-\u09AD\u09BE\u09B0\u09CD\u099C\u09BF\u09A8 \u099C\u09B2\u09AA\u09BE\u0987 \u09A4\u09C7\u09B2\u0964",
    "benefits": [
      "\u09B9\u09BE\u09B0\u09CD\u099F\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A4\u09CD\u09AF\u09A8\u09CD\u09A4 \u0989\u09AA\u0995\u09BE\u09B0\u09C0",
      "\u09B8\u09BE\u09B2\u09BE\u09A6, \u09B8\u09CD\u0995\u09BF\u09A8 \u0993 \u09B9\u09C7\u09DF\u09BE\u09B0 \u0995\u09C7\u09DF\u09BE\u09B0\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09AF\u09CB\u0997\u09CD\u09AF"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u09AE\u09BF.\u09B2\u09BF.",
        "price": 1150,
        "originalPrice": 1350,
        "stock": 35,
        "sku": "ASBI-OIL-241-V1"
      },
      {
        "label": "\u09E7 \u09B2\u09BF\u099F\u09BE\u09B0",
        "price": 2190,
        "originalPrice": 2550,
        "stock": 35,
        "sku": "ASBI-OIL-241-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-oil-extra-virgin-olive-128-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09AD\u09C2\u09AE\u09A7\u09CD\u09AF\u09B8\u09BE\u0997\u09B0\u09C0\u09DF \u0985\u09B2\u09BF\u09AD \u0985\u09DF\u09C7\u09B2",
    "category": "oil",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u09A4\u09C7\u09B2",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 25,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Eteo_organic_extra_virgin_olive_oil.jpg/1280px-Eteo_organic_extra_virgin_olive_oil.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Eteo_organic_extra_virgin_olive_oil.jpg/1280px-Eteo_organic_extra_virgin_olive_oil.jpg"
    ],
    "description": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u099C\u09B2\u09AA\u09BE\u0987 \u09AC\u09BE\u0997\u09BE\u09A8 \u09A5\u09C7\u0995\u09C7 \u09B8\u0982\u0997\u09C3\u09B9\u09C0\u09A4 \u09AC\u09BF\u09B6\u09C1\u09A6\u09CD\u09A7 \u0985\u09B2\u09BF\u09AD \u0985\u09DF\u09C7\u09B2\u0964",
    "benefits": [
      "\u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF-\u0985\u0995\u09CD\u09B8\u09BF\u09A1\u09C7\u09A8\u09CD\u099F \u0993 \u09AA\u09B2\u09BF\u09AB\u09C7\u09A8\u09B2 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u09B6\u09A4\u09AD\u09BE\u0997 \u09B0\u09BF\u09AB\u09BE\u0987\u09A8-\u09AE\u09C1\u0995\u09CD\u09A4"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u09AE\u09BF.\u09B2\u09BF.",
        "price": 1280,
        "originalPrice": 1500,
        "stock": 36,
        "sku": "ASBI-OIL-242-V1"
      },
      {
        "label": "\u09E7 \u09B2\u09BF\u099F\u09BE\u09B0",
        "price": 2450,
        "originalPrice": 2850,
        "stock": 36,
        "sku": "ASBI-OIL-242-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-oil-organic-olive-129-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0996\u09BE\u0981\u099F\u09BF \u0995\u09BE\u09A0\u09AC\u09BE\u09A6\u09BE\u09AE\u09C7\u09B0 \u09A4\u09C7\u09B2 (\u0986\u09AE\u09A8\u09CD\u09A1 \u0985\u09DF\u09C7\u09B2)",
    "category": "oil",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u09A4\u09C7\u09B2",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 26,
    "discountPercent": 15,
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/42/Dune_Aura_Almond_Oil_Bottle.jpg",
    "gallery": [
      "https://upload.wikimedia.org/wikipedia/commons/4/42/Dune_Aura_Almond_Oil_Bottle.jpg"
    ],
    "description": "\u0989\u09A8\u09CD\u09A8\u09A4 \u09AE\u09BE\u09A8\u09C7\u09B0 \u0995\u09BE\u09A0\u09AC\u09BE\u09A6\u09BE\u09AE \u09A5\u09C7\u0995\u09C7 \u0995\u09CB\u09B2\u09CD\u09A1-\u09AA\u09CD\u09B0\u09C7\u09B8 \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF\u09A4\u09C7 \u09A4\u09C8\u09B0\u09BF \u0996\u09BE\u0981\u099F\u09BF \u0986\u09AE\u09A8\u09CD\u09A1 \u0985\u09DF\u09C7\u09B2\u0964",
    "benefits": [
      "\u09A4\u09CD\u09AC\u0995 \u0993 \u099A\u09C1\u09B2\u09C7\u09B0 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u09A4\u09C7 \u0985\u09A8\u09A8\u09CD\u09AF",
      "\u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8 \u0987 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7"
    ],
    "variants": [
      {
        "label": "\u09E8\u09E6\u09E6 \u09AE\u09BF.\u09B2\u09BF.",
        "price": 680,
        "originalPrice": 800,
        "stock": 37,
        "sku": "ASBI-OIL-243-V1"
      },
      {
        "label": "\u09EB\u09E6\u09E6 \u09AE\u09BF.\u09B2\u09BF.",
        "price": 1550,
        "originalPrice": 1820,
        "stock": 37,
        "sku": "ASBI-OIL-243-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-oil-sweet-almond-130-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0996\u09BE\u0981\u099F\u09BF \u099A\u09BF\u09A8\u09BE\u09AC\u09BE\u09A6\u09BE\u09AE\u09C7\u09B0 \u09A4\u09C7\u09B2 (\u09AA\u09BF\u09A8\u09BE\u099F \u0985\u09DF\u09C7\u09B2)",
    "category": "oil",
    "categoryBangla": "\u0996\u09BE\u0981\u099F\u09BF \u09A4\u09C7\u09B2",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 27,
    "discountPercent": 14,
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/03/Dune_Aura_Peanuts_Oil_Bottle.jpg",
    "gallery": [
      "https://upload.wikimedia.org/wikipedia/commons/0/03/Dune_Aura_Peanuts_Oil_Bottle.jpg"
    ],
    "description": "\u09AC\u09BE\u099B\u09BE\u0987\u0995\u09C3\u09A4 \u099A\u09BF\u09A8\u09BE\u09AC\u09BE\u09A6\u09BE\u09AE \u09A5\u09C7\u0995\u09C7 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A4\u09C1\u09A4 \u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF\u0995\u09B0 \u0993 \u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09BF \u09AA\u09BF\u09A8\u09BE\u099F \u0985\u09DF\u09C7\u09B2\u0964",
    "benefits": [
      "\u0989\u099A\u09CD\u099A \u09A4\u09BE\u09AA\u09AE\u09BE\u09A4\u09CD\u09B0\u09BE\u09DF \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u09B0 \u0989\u09AA\u09AF\u09CB\u0997\u09C0",
      "\u099F\u09CD\u09B0\u09BE\u09A8\u09CD\u09B8-\u09AB\u09CD\u09AF\u09BE\u099F \u09AE\u09C1\u0995\u09CD\u09A4 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09A4\u09C7\u09B2"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u09AE\u09BF.\u09B2\u09BF.",
        "price": 540,
        "originalPrice": 630,
        "stock": 38,
        "sku": "ASBI-OIL-244-V1"
      },
      {
        "label": "\u09E7 \u09B2\u09BF\u099F\u09BE\u09B0",
        "price": 1020,
        "originalPrice": 1200,
        "stock": 38,
        "sku": "ASBI-OIL-244-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-oil-peanut-coldpress-131-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B0\u09DF\u09CD\u09AF\u09BE\u09B2 \u09AE\u09C7\u09A1\u099C\u09C1\u09B2 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0996\u09C7\u099C\u09C1\u09B0",
    "category": "nuts",
    "categoryBangla": "\u09AC\u09BE\u09A6\u09BE\u09AE \u0993 \u0996\u09C7\u099C\u09C1\u09B0",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 28,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/DATES_MEDJOOL.jpg/1280px-DATES_MEDJOOL.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/DATES_MEDJOOL.jpg/1280px-DATES_MEDJOOL.jpg"
    ],
    "description": "\u09AC\u09DC \u0986\u0995\u09BE\u09B0\u09C7\u09B0 \u09A8\u09B0\u09AE, \u09B0\u09B8\u09BE\u09B2\u09CB \u0993 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995\u09AD\u09BE\u09AC\u09C7 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u09B0\u09DF\u09CD\u09AF\u09BE\u09B2 \u09AE\u09C7\u09A1\u099C\u09C1\u09B2 \u0996\u09C7\u099C\u09C1\u09B0\u0964",
    "benefits": [
      "\u09A4\u09BE\u09CE\u0995\u09CD\u09B7\u09A3\u09BF\u0995 \u098F\u09A8\u09BE\u09B0\u09CD\u099C\u09BF \u0993 \u0986\u09DF\u09B0\u09A8\u09C7\u09B0 \u0989\u09CE\u09B8",
      "\u09B0\u09AE\u099C\u09BE\u09A8 \u0993 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u09A4\u09C7 \u09B8\u09C7\u09B0\u09BE"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 980,
        "originalPrice": 1150,
        "stock": 39,
        "sku": "ASBI-NUT-245-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1880,
        "originalPrice": 2200,
        "stock": 39,
        "sku": "ASBI-NUT-245-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-nuts-medjool-dates-132-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0997\u09BF\u09AB\u099F \u09AC\u0995\u09CD\u09B8 \u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u09AE\u09C7\u09A1\u099C\u09C1\u09B2 \u0996\u09C7\u099C\u09C1\u09B0",
    "category": "nuts",
    "categoryBangla": "\u09AC\u09BE\u09A6\u09BE\u09AE \u0993 \u0996\u09C7\u099C\u09C1\u09B0",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 29,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Medjool_dates_as_luxury_item.jpg/1280px-Medjool_dates_as_luxury_item.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Medjool_dates_as_luxury_item.jpg/1280px-Medjool_dates_as_luxury_item.jpg"
    ],
    "description": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09AC\u09BE\u099B\u09BE\u0987\u0995\u09C3\u09A4 \u09AC\u09DC \u09B8\u09BE\u0987\u099C\u09C7\u09B0 \u09B8\u09C1\u09B8\u09CD\u09AC\u09BE\u09A6\u09C1 \u09AE\u09C7\u09A1\u099C\u09C1\u09B2 \u0996\u09C7\u099C\u09C1\u09B0\u0964",
    "benefits": [
      "\u09AB\u09BE\u0987\u09AC\u09BE\u09B0 \u0993 \u09AA\u099F\u09BE\u09B6\u09BF\u09DF\u09BE\u09AE \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u0995\u09CB\u09A8\u09CB \u0997\u09CD\u09B2\u09C1\u0995\u09CB\u099C \u09AC\u09BE \u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u09A8\u09C7\u0987"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 1120,
        "originalPrice": 1320,
        "stock": 40,
        "sku": "ASBI-NUT-246-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 2150,
        "originalPrice": 2500,
        "stock": 40,
        "sku": "ASBI-NUT-246-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-nuts-luxury-medjool-133-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u099C\u09BE\u09AE\u09CD\u09AC\u09CB W180 \u0986\u09B8\u09CD\u09A4 \u0995\u09BE\u099C\u09C1\u09AC\u09BE\u09A6\u09BE\u09AE",
    "category": "nuts",
    "categoryBangla": "\u09AC\u09BE\u09A6\u09BE\u09AE \u0993 \u0996\u09C7\u099C\u09C1\u09B0",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 30,
    "discountPercent": 14,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/CASHEW_NUTS.jpg/1280px-CASHEW_NUTS.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/CASHEW_NUTS.jpg/1280px-CASHEW_NUTS.jpg"
    ],
    "description": "\u09A4\u09BE\u099C\u09BE \u0993 \u09AE\u099A\u09AE\u099A\u09C7 \u09AC\u09DC \u09A6\u09BE\u09A8\u09BE\u09B0 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE W180 \u0997\u09CD\u09B0\u09C7\u09A1 \u0995\u09BE\u099C\u09C1\u09AC\u09BE\u09A6\u09BE\u09AE\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u09CB\u099F\u09BF\u09A8 \u0993 \u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF\u0995\u09B0 \u09AB\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u099A\u09AE\u09CE\u0995\u09BE\u09B0 \u0989\u09CE\u09B8",
      "\u09B9\u09BE\u09B2\u0995\u09BE \u09B0\u09CB\u09B8\u09CD\u099F\u09C7\u09A1 \u0993 \u09B8\u09C1\u09B8\u09CD\u09AC\u09BE\u09A6\u09C1"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 850,
        "originalPrice": 990,
        "stock": 41,
        "sku": "ASBI-NUT-247-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1620,
        "originalPrice": 1890,
        "stock": 41,
        "sku": "ASBI-NUT-247-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-nuts-cashew-roasted-134-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0996\u09CB\u09B8\u09BE\u09B8\u09B9 \u09AD\u09BE\u099C\u09BE \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0995\u09BE\u099C\u09C1\u09AC\u09BE\u09A6\u09BE\u09AE",
    "category": "nuts",
    "categoryBangla": "\u09AC\u09BE\u09A6\u09BE\u09AE \u0993 \u0996\u09C7\u099C\u09C1\u09B0",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 31,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Cashew_nuts_with_skin.jpg/1280px-Cashew_nuts_with_skin.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Cashew_nuts_with_skin.jpg/1280px-Cashew_nuts_with_skin.jpg"
    ],
    "description": "\u0985\u09A4\u09BF\u09B0\u09BF\u0995\u09CD\u09A4 \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u099F\u09BF-\u0985\u0995\u09CD\u09B8\u09BF\u09A1\u09C7\u09A8\u09CD\u099F\u09AF\u09C1\u0995\u09CD\u09A4 \u0996\u09CB\u09B8\u09BE\u09B8\u09B9 \u09B0\u09CB\u09B8\u09CD\u099F\u09C7\u09A1 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09BE\u099C\u09C1\u09AC\u09BE\u09A6\u09BE\u09AE\u0964",
    "benefits": [
      "\u0996\u09CB\u09B8\u09BE\u09B8\u09B9 \u09B9\u0993\u09DF\u09BE\u09DF \u09AC\u09BE\u09DC\u09A4\u09BF \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u0997\u09C1\u09A3",
      "\u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF\u0995\u09B0 \u09B8\u09CD\u09A8\u09CD\u09AF\u09BE\u0995\u09B8 \u09B9\u09BF\u09B8\u09C7\u09AC\u09C7 \u0986\u09A6\u09B0\u09CD\u09B6"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 890,
        "originalPrice": 1050,
        "stock": 42,
        "sku": "ASBI-NUT-248-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1690,
        "originalPrice": 1980,
        "stock": 42,
        "sku": "ASBI-NUT-248-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-nuts-skin-cashew-135-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09BE\u09B6\u09CD\u09AE\u09C0\u09B0\u09BF \u0986\u0996\u09B0\u09CB\u099F",
    "category": "nuts",
    "categoryBangla": "\u09AC\u09BE\u09A6\u09BE\u09AE \u0993 \u0996\u09C7\u099C\u09C1\u09B0",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 32,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Walnuts_-_whole_and_open_with_halved_kernel.jpg/1280px-Walnuts_-_whole_and_open_with_halved_kernel.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Walnuts_-_whole_and_open_with_halved_kernel.jpg/1280px-Walnuts_-_whole_and_open_with_halved_kernel.jpg"
    ],
    "description": "\u0993\u09AE\u09C7\u0997\u09BE-\u09E9 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u09A4\u09BE\u099C\u09BE \u0993 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u0995\u09B0 \u0995\u09BE\u09B6\u09CD\u09AE\u09C0\u09B0\u09BF \u0986\u0996\u09B0\u09CB\u099F\u0964",
    "benefits": [
      "\u09AE\u09B8\u09CD\u09A4\u09BF\u09B7\u09CD\u0995 \u0993 \u09B9\u09BE\u09B0\u09CD\u099F\u09C7\u09B0 \u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0989\u09AA\u0995\u09BE\u09B0\u09C0",
      "\u09E7\u09E6\u09E6% \u09A4\u09BE\u099C\u09BE \u0993 \u09A4\u09BF\u09A4\u09BE-\u09AE\u09C1\u0995\u09CD\u09A4"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 760,
        "originalPrice": 890,
        "stock": 43,
        "sku": "ASBI-NUT-249-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 1450,
        "originalPrice": 1700,
        "stock": 43,
        "sku": "ASBI-NUT-249-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-nuts-california-walnuts-136-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0987\u09B0\u09BE\u09A8\u09BF \u09B0\u09CB\u09B8\u09CD\u099F\u09C7\u09A1 \u09AA\u09C7\u09B8\u09CD\u09A4\u09BE\u09AC\u09BE\u09A6\u09BE\u09AE",
    "category": "nuts",
    "categoryBangla": "\u09AC\u09BE\u09A6\u09BE\u09AE \u0993 \u0996\u09C7\u099C\u09C1\u09B0",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 33,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Close_up_of_Pistachio_Nuts_%2816656177641%29.jpg/1280px-Close_up_of_Pistachio_Nuts_%2816656177641%29.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Close_up_of_Pistachio_Nuts_%2816656177641%29.jpg/1280px-Close_up_of_Pistachio_Nuts_%2816656177641%29.jpg"
    ],
    "description": "\u09B8\u09AC\u09C1\u099C \u09A6\u09BE\u09A8\u09BE\u09A6\u09BE\u09B0 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995\u09AD\u09BE\u09AC\u09C7 \u09AB\u09BE\u099F\u09BE \u09B8\u09C1\u09B8\u09CD\u09AC\u09BE\u09A6\u09C1 \u0987\u09B0\u09BE\u09A8\u09BF \u09AA\u09C7\u09B8\u09CD\u09A4\u09BE\u09AC\u09BE\u09A6\u09BE\u09AE\u0964",
    "benefits": [
      "\u0989\u099A\u09CD\u099A \u09AB\u09BE\u0987\u09AC\u09BE\u09B0 \u0993 \u09AD\u09BF\u099F\u09BE\u09AE\u09BF\u09A8 \u09AC\u09BF\u09EC \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u09AA\u09BE\u09DF\u09C7\u09B8, \u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u0993 \u09B8\u09CD\u09A8\u09CD\u09AF\u09BE\u0995\u09B8\u09C7 \u09B8\u09C7\u09B0\u09BE"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 1150,
        "originalPrice": 1350,
        "stock": 44,
        "sku": "ASBI-NUT-250-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 2190,
        "originalPrice": 2550,
        "stock": 44,
        "sku": "ASBI-NUT-250-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-nuts-iranian-pistachio-137-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u099A\u09BF\u09DF\u09BE \u09B8\u09BF\u09A1 \u09B0\u09BF\u099C\u09BE\u09B0\u09CD\u09AD",
    "category": "superfood",
    "categoryBangla": "\u09B8\u09C1\u09AA\u09BE\u09B0\u09AB\u09C1\u09A1",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 34,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Chia_seeds_in_a_cup.jpg/1280px-Chia_seeds_in_a_cup.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Chia_seeds_in_a_cup.jpg/1280px-Chia_seeds_in_a_cup.jpg"
    ],
    "description": "\u0993\u099C\u09A8 \u09A8\u09BF\u09DF\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3 \u0993 \u09AA\u09CD\u09B0\u09BE\u09A4\u09CD\u09AF\u09B9\u09BF\u0995 \u09AA\u09C1\u09B7\u09CD\u099F\u09BF\u09B0 \u099C\u09A8\u09CD\u09AF \u09AC\u09BE\u099B\u09BE\u0987\u0995\u09C3\u09A4 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u099A\u09BF\u09DF\u09BE \u09B8\u09BF\u09A1\u0964",
    "benefits": [
      "\u09AB\u09BE\u0987\u09AC\u09BE\u09B0, \u0995\u09CD\u09AF\u09BE\u09B2\u09B8\u09BF\u09DF\u09BE\u09AE \u0993 \u0993\u09AE\u09C7\u0997\u09BE-\u09E9 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u09AA\u09BE\u09A8\u09BF\u09A4\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u099C\u09C7\u09B2 \u09A4\u09C8\u09B0\u09BF \u0995\u09B0\u09C7"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 480,
        "originalPrice": 580,
        "stock": 25,
        "sku": "ASBI-SUP-251-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 890,
        "originalPrice": 1080,
        "stock": 25,
        "sku": "ASBI-SUP-251-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-superfood-mexican-chia-138-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u09B0 \u099A\u09BF\u09DF\u09BE \u09B8\u09BF\u09A1 \u099C\u09BE\u09B0",
    "category": "superfood",
    "categoryBangla": "\u09B8\u09C1\u09AA\u09BE\u09B0\u09AB\u09C1\u09A1",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 35,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Mexican_chia_seeds_%281%29.jpg/1280px-Mexican_chia_seeds_%281%29.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Mexican_chia_seeds_%281%29.jpg/1280px-Mexican_chia_seeds_%281%29.jpg"
    ],
    "description": "\u09A7\u09C1\u09B2\u09CB\u09AC\u09BE\u09B2\u09BF \u09AE\u09C1\u0995\u09CD\u09A4 \u0993 \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0\u0995\u09C3\u09A4 \u09B6\u09A4\u09AD\u09BE\u0997 \u0996\u09BE\u0981\u099F\u09BF \u09AE\u09C7\u0995\u09CD\u09B8\u09BF\u0995\u09BE\u09A8 \u099A\u09BF\u09DF\u09BE \u09B8\u09BF\u09A1\u0964",
    "benefits": [
      "\u09A1\u09BE\u09DF\u09C7\u099F \u0993 \u09AB\u09BF\u099F\u09A8\u09C7\u09B8 \u09B8\u099A\u09C7\u09A4\u09A8\u09A6\u09C7\u09B0 \u09AA\u09CD\u09B0\u09A5\u09AE \u09AA\u099B\u09A8\u09CD\u09A6",
      "\u09A6\u09C0\u09B0\u09CD\u0998\u0995\u09CD\u09B7\u09A3 \u09AA\u09C7\u099F \u09AD\u09B0\u09BE \u09B0\u09BE\u0996\u09C7"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 450,
        "originalPrice": 540,
        "stock": 26,
        "sku": "ASBI-SUP-252-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 850,
        "originalPrice": 1020,
        "stock": 26,
        "sku": "ASBI-SUP-252-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-superfood-chia-classic-139-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AD\u09BE\u099C\u09BE \u0997\u09CB\u09B2\u09CD\u09A1\u09C7\u09A8 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u0995\u09CD\u09B8 \u09B8\u09BF\u09A1 (\u09A4\u09BF\u09B8\u09BF)",
    "category": "superfood",
    "categoryBangla": "\u09B8\u09C1\u09AA\u09BE\u09B0\u09AB\u09C1\u09A1",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 36,
    "discountPercent": 18,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Brown_Flax_Seeds.jpg/1280px-Brown_Flax_Seeds.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Brown_Flax_Seeds.jpg/1280px-Brown_Flax_Seeds.jpg"
    ],
    "description": "\u09B9\u09BE\u09B0\u09CD\u099F \u0993 \u0995\u09CB\u09B2\u09C7\u09B8\u09CD\u099F\u09C7\u09B0\u09B2 \u09A8\u09BF\u09DF\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AC\u09CD\u09B0\u09BE\u0989\u09A8 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u0995\u09CD\u09B8 \u09B8\u09BF\u09A1\u0964",
    "benefits": [
      "\u09B2\u09BF\u0997\u09A8\u09BE\u09A8 \u0993 \u0993\u09AE\u09C7\u0997\u09BE-\u09E9 \u09AB\u09CD\u09AF\u09BE\u099F\u09BF \u0985\u09CD\u09AF\u09BE\u09B8\u09BF\u09A1 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7",
      "\u099A\u09C1\u09B2 \u0993 \u09A4\u09CD\u09AC\u0995\u09C7\u09B0 \u0989\u099C\u09CD\u099C\u09CD\u09AC\u09B2\u09A4\u09BE \u09AC\u09BE\u09DC\u09BE\u09DF"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 320,
        "originalPrice": 390,
        "stock": 27,
        "sku": "ASBI-SUP-253-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 590,
        "originalPrice": 720,
        "stock": 27,
        "sku": "ASBI-SUP-253-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-superfood-brown-flax-140-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09A6\u09C7\u09B6\u09BF \u0996\u09BE\u0981\u099F\u09BF \u09B9\u09B2\u09C1\u09A6\u09C7\u09B0 \u0997\u09C1\u0981\u09DC\u09BE",
    "category": "spices",
    "categoryBangla": "\u09AE\u09B8\u09B2\u09BE \u0993 \u099A\u09BE",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 39,
    "discountPercent": 16,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Kunyit_Bubuk.jpg/1280px-Kunyit_Bubuk.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Kunyit_Bubuk.jpg/1280px-Kunyit_Bubuk.jpg"
    ],
    "description": "\u09AC\u09BE\u099B\u09BE\u0987\u0995\u09C3\u09A4 \u09A6\u09C7\u09B6\u09BF \u09B9\u09B2\u09C1\u09A6 \u09B0\u09CB\u09A6\u09C7 \u09B6\u09C1\u0995\u09BF\u09DF\u09C7 \u09AD\u09BE\u0999\u09BE\u09A8\u09CB \u09B0\u0999 \u0993 \u09AD\u09C7\u099C\u09BE\u09B2\u09AE\u09C1\u0995\u09CD\u09A4 \u09B9\u09B2\u09C1\u09A6 \u0997\u09C1\u0981\u09DC\u09BE\u0964",
    "benefits": [
      "\u0989\u099A\u09CD\u099A \u0995\u09BE\u09B0\u0995\u09BF\u0989\u09AE\u09BF\u09A8 \u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u0996\u09BE\u0981\u099F\u09BF \u09B9\u09B2\u09C1\u09A6",
      "\u0995\u09CB\u09A8\u09CB \u0995\u09C3\u09A4\u09CD\u09B0\u09BF\u09AE \u09B0\u0999 \u09AC\u09BE \u0986\u099F\u09BE \u09AE\u09C7\u09B6\u09BE\u09A8\u09CB \u09A8\u09C7\u0987"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 260,
        "originalPrice": 310,
        "stock": 30,
        "sku": "ASBI-SPI-256-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 490,
        "originalPrice": 590,
        "stock": 30,
        "sku": "ASBI-SPI-256-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-spices-turmeric-pure-143-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0986\u09B8\u09CD\u09A4 \u09B0\u09CB\u09A6\u09C7 \u09B6\u09C1\u0995\u09BE\u09A8\u09CB \u09A6\u09C7\u09B6\u09BF \u09B9\u09B2\u09C1\u09A6",
    "category": "spices",
    "categoryBangla": "\u09AE\u09B8\u09B2\u09BE \u0993 \u099A\u09BE",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 40,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Curcuma_longa_roots.jpg/1280px-Curcuma_longa_roots.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Curcuma_longa_roots.jpg/1280px-Curcuma_longa_roots.jpg"
    ],
    "description": "\u09A8\u09BF\u099C\u09C7\u09A6\u09C7\u09B0 \u09B8\u09BE\u09AE\u09A8\u09C7 \u0997\u09C1\u0981\u09DC\u09BE \u0995\u09B0\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0\u0995\u09C3\u09A4 \u0986\u09B8\u09CD\u09A4 \u09A6\u09C7\u09B6\u09BF \u0995\u09BE\u0981\u099A\u09BE/\u09B6\u09C1\u0995\u09A8\u09CB \u09B9\u09B2\u09C1\u09A6\u0964",
    "benefits": [
      "\u09B6\u09A4\u09AD\u09BE\u0997 \u0996\u09BE\u0981\u099F\u09BF \u0993 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995",
      "\u09A6\u09C0\u09B0\u09CD\u0998\u09A6\u09BF\u09A8 \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09A3\u09AF\u09CB\u0997\u09CD\u09AF"
    ],
    "variants": [
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 290,
        "originalPrice": 350,
        "stock": 31,
        "sku": "ASBI-SPI-257-V1"
      },
      {
        "label": "\u09E7 \u0995\u09C7\u099C\u09BF",
        "price": 550,
        "originalPrice": 660,
        "stock": 31,
        "sku": "ASBI-SPI-257-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-spices-turmeric-roots-144-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0986\u09B8\u09B2 \u09B8\u09BF\u09B2\u09A8 \u09A6\u09BE\u09B0\u09C1\u099A\u09BF\u09A8\u09BF (\u09B6\u09CD\u09B0\u09C0\u09B2\u0999\u09CD\u0995\u09BE\u09A8)",
    "category": "spices",
    "categoryBangla": "\u09AE\u09B8\u09B2\u09BE \u0993 \u099A\u09BE",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 41,
    "discountPercent": 16,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Cinnamomum_verum_spices.jpg/1280px-Cinnamomum_verum_spices.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Cinnamomum_verum_spices.jpg/1280px-Cinnamomum_verum_spices.jpg"
    ],
    "description": "\u09AE\u09BF\u09B7\u09CD\u099F\u09BF \u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09AF\u09C1\u0995\u09CD\u09A4 \u09AA\u09BE\u09A4\u09B2\u09BE \u09B8\u09CD\u09A4\u09B0\u09C7\u09B0 \u0986\u09B8\u09B2 \u09B6\u09CD\u09B0\u09C0\u09B2\u0999\u09CD\u0995\u09BE\u09A8 \u09B8\u09BF\u09B2\u09A8 \u09A6\u09BE\u09B0\u09C1\u099A\u09BF\u09A8\u09BF\u0964",
    "benefits": [
      "\u09B0\u0995\u09CD\u09A4\u09C7 \u09B6\u09B0\u09CD\u0995\u09B0\u09BE \u09A8\u09BF\u09DF\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3\u09C7 \u09B8\u09B9\u09BE\u09DF\u0995",
      "\u09AC\u09BF\u09B0\u09BF\u09DF\u09BE\u09A8\u09BF, \u099A\u09BE \u0993 \u09AE\u09BE\u0982\u09B8\u09C7 \u099A\u09AE\u09CE\u0995\u09BE\u09B0 \u0998\u09CD\u09B0\u09BE\u09A3"
    ],
    "variants": [
      {
        "label": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 520,
        "originalPrice": 620,
        "stock": 32,
        "sku": "ASBI-SPI-258-V1"
      },
      {
        "label": "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 980,
        "originalPrice": 1180,
        "stock": 32,
        "sku": "ASBI-SPI-258-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-spices-ceylon-cinnamon-145-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AC\u09DC \u09A6\u09BE\u09A8\u09BE\u09B0 \u09B8\u09AC\u09C1\u099C \u098F\u09B2\u09BE\u099A (\u09EE \u09AE\u09BF.\u09AE\u09BF.)",
    "category": "spices",
    "categoryBangla": "\u09AE\u09B8\u09B2\u09BE \u0993 \u099A\u09BE",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 42,
    "discountPercent": 15,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Cardamom_pods_-_Green_BNC.jpg/1280px-Cardamom_pods_-_Green_BNC.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Cardamom_pods_-_Green_BNC.jpg/1280px-Cardamom_pods_-_Green_BNC.jpg"
    ],
    "description": "\u09A4\u09BE\u099C\u09BE \u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09BF \u0993 \u09AC\u09DC \u09A6\u09BE\u09A8\u09BE\u09B0 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09B8\u09AC\u09C1\u099C \u098F\u09B2\u09BE\u099A\u0964",
    "benefits": [
      "\u09A4\u09C0\u09AC\u09CD\u09B0 \u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u0985\u09CD\u09AF\u09BE\u09B0\u09CB\u09AE\u09BE",
      "\u099A\u09BE, \u09AA\u09BE\u09DF\u09C7\u09B8 \u0993 \u09AE\u09BF\u09B7\u09CD\u099F\u09BF\u09A4\u09C7 \u0985\u09A8\u09A8\u09CD\u09AF \u09B8\u09CD\u09AC\u09BE\u09A6"
    ],
    "variants": [
      {
        "label": "\u09E7\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 780,
        "originalPrice": 920,
        "stock": 33,
        "sku": "ASBI-SPI-259-V1"
      },
      {
        "label": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 1850,
        "originalPrice": 2180,
        "stock": 33,
        "sku": "ASBI-SPI-259-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-spices-green-cardamom-146-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09BF \u0986\u09B8\u09CD\u09A4 \u09B2\u09AC\u0999\u09CD\u0997 (\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE)",
    "category": "spices",
    "categoryBangla": "\u09AE\u09B8\u09B2\u09BE \u0993 \u099A\u09BE",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 43,
    "discountPercent": 14,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/2023_Go%C5%BAdziki.jpg/1280px-2023_Go%C5%BAdziki.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/2023_Go%C5%BAdziki.jpg/1280px-2023_Go%C5%BAdziki.jpg"
    ],
    "description": "\u09A4\u09C7\u09B2\u09B8\u09AE\u09C3\u09A6\u09CD\u09A7 \u0993 \u09A4\u09BE\u099C\u09BE \u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09BF \u09AC\u09BE\u099B\u09BE\u0987\u0995\u09C3\u09A4 \u0986\u09B8\u09CD\u09A4 \u09B2\u09AC\u0999\u09CD\u0997\u0964",
    "benefits": [
      "\u09A6\u09BE\u0981\u09A4\u09C7\u09B0 \u09AC\u09CD\u09AF\u09A5\u09BE \u0993 \u09A0\u09BE\u09A8\u09CD\u09A1\u09BE-\u0995\u09BE\u09B6\u09BF\u09A4\u09C7 \u0989\u09AA\u0995\u09BE\u09B0\u09C0",
      "\u09AE\u09B8\u09B2\u09BE \u099A\u09BE \u0993 \u09AC\u09BF\u09B0\u09BF\u09DF\u09BE\u09A8\u09BF\u09B0 \u0985\u09AA\u09B0\u09BF\u09B9\u09BE\u09B0\u09CD\u09AF"
    ],
    "variants": [
      {
        "label": "\u09E7\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 420,
        "originalPrice": 490,
        "stock": 34,
        "sku": "ASBI-SPI-260-V1"
      },
      {
        "label": "\u09E8\u09EB\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
        "price": 980,
        "originalPrice": 1150,
        "stock": 34,
        "sku": "ASBI-SPI-260-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-spices-whole-cloves-147-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09AA\u09BF\u0995\u09C7 \u0995\u099F\u09A8 \u0995\u09BE\u09B2\u09CB \u09AA\u09B2\u09CB \u09B6\u09BE\u09B0\u09CD\u099F",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 44,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/EEPISAT_Black_Polo_Shirt.png/1280px-EEPISAT_Black_Polo_Shirt.png",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/EEPISAT_Black_Polo_Shirt.png/1280px-EEPISAT_Black_Polo_Shirt.png"
    ],
    "description": "\u09E8\u09E8\u09E6 \u099C\u09BF\u098F\u09B8\u098F\u09AE \u09AC\u09CD\u09B0\u09BF\u09A6\u09C7\u09AC\u09B2 \u09AA\u09BF\u0995\u09C7 \u0995\u099F\u09A8 \u09AB\u09CD\u09AF\u09BE\u09AC\u09CD\u09B0\u09BF\u0995\u09C7\u09B0 \u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u0995\u09BE\u09B2\u09CB \u09AA\u09B2\u09CB \u09B6\u09BE\u09B0\u09CD\u099F\u0964",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0995\u09AE\u09CD\u09AC\u09A1 \u0995\u099F\u09A8 \u09AB\u09CD\u09AF\u09BE\u09AC\u09CD\u09B0\u09BF\u0995",
      "\u09B8\u09BE\u09B0\u09BE \u09AC\u099B\u09B0 \u09AA\u09B0\u09BE\u09B0 \u0989\u09AA\u09AF\u09CB\u0997\u09C0"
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
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u0987\u09A8\u09CD\u09A1\u09BF\u0997\u09CB \u09A1\u09C7\u09A8\u09BF\u09AE \u099C\u09CD\u09AF\u09BE\u0995\u09C7\u099F",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 45,
    "discountPercent": 18,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Jean_jacket.jpg/1280px-Jean_jacket.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Jean_jacket.jpg/1280px-Jean_jacket.jpg"
    ],
    "description": "\u099F\u09C7\u0995\u09B8\u0987 \u09B9\u09C7\u09AD\u09BF-\u09A1\u09BF\u0989\u099F\u09BF \u09A1\u09C7\u09A8\u09BF\u09AE \u0995\u09BE\u09AA\u09DC\u09C7 \u09A4\u09C8\u09B0\u09BF \u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09DF\u09BE\u09B2 \u099C\u09CD\u09AF\u09BE\u0995\u09C7\u099F\u0964",
    "benefits": [
      "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0993\u09DF\u09BE\u09B6 \u0993 \u09AE\u09C7\u099F\u09BE\u09B2 \u09AC\u09BE\u099F\u09A8",
      "\u09B6\u09C0\u09A4 \u0993 \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09DF\u09BE\u09B2 \u0986\u0989\u099F\u09AB\u09BF\u099F\u09C7 \u09AE\u09BE\u09A8\u09BE\u09A8\u09B8\u0987"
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
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B9\u09BE\u09A4\u09C7 \u09A4\u09C8\u09B0\u09BF \u0986\u09B8\u09B2 \u099A\u09BE\u09AE\u09DC\u09BE\u09B0 \u0993\u09DF\u09BE\u09B2\u09C7\u099F",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 47,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Aarong_leather_wallet.jpg/1280px-Aarong_leather_wallet.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Aarong_leather_wallet.jpg/1280px-Aarong_leather_wallet.jpg"
    ],
    "description": "\u09E7\u09E6\u09E6% \u0986\u09B8\u09B2 \u0997\u09B0\u09C1\u09B0 \u099A\u09BE\u09AE\u09DC\u09BE\u09DF \u09A4\u09C8\u09B0\u09BF \u099F\u09C7\u0995\u09B8\u0987 \u0993 \u09B8\u09CD\u09B2\u09BF\u09AE \u09AC\u09BE\u0987-\u09AB\u09CB\u09B2\u09CD\u09A1 \u09AE\u09BE\u09A8\u09BF\u09AC\u09CD\u09AF\u09BE\u0997\u0964",
    "benefits": [
      "\u098F\u0995\u09BE\u09A7\u09BF\u0995 \u0995\u09BE\u09B0\u09CD\u09A1 \u0993 \u0995\u09CD\u09AF\u09BE\u09B6 \u09B8\u09CD\u09B2\u099F",
      "\u09A6\u09C0\u09B0\u09CD\u0998\u09B8\u09CD\u09A5\u09BE\u09DF\u09C0 \u09B8\u09C7\u09B2\u09BE\u0987 \u0993 \u09AB\u09BF\u09A8\u09BF\u09B6\u09BF\u0982"
    ],
    "variants": [
      {
        "label": "\u09A1\u09CD\u09B0\u09BE\u09AE \u09AC\u09CD\u09B0\u09BE\u0989\u09A8",
        "price": 950,
        "originalPrice": 1150,
        "stock": 38,
        "sku": "ASBI-ACC-264-V1"
      },
      {
        "label": "\u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995",
        "price": 950,
        "originalPrice": 1150,
        "stock": 38,
        "sku": "ASBI-ACC-264-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-acc-aarong-leather-wallet-151-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09BF\u09A8\u09BF\u09AE\u09BE\u09B2\u09BF\u09B8\u09CD\u099F \u09B8\u09CD\u099F\u09BF\u099A\u09A1 \u099A\u09BE\u09AE\u09DC\u09BE\u09B0 \u09AE\u09BE\u09A8\u09BF\u09AC\u09CD\u09AF\u09BE\u0997",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
    "isBestSeller": false,
    "rating": 4.8,
    "reviewsCount": 48,
    "discountPercent": 16,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg/1280px-Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg/1280px-Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg"
    ],
    "description": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09AB\u09C1\u09B2-\u0997\u09CD\u09B0\u09C7\u0987\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0\u09C7 \u09A4\u09C8\u09B0\u09BF \u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1-\u09B8\u09CD\u099F\u09BF\u099A\u09A1 \u09B8\u09CD\u09B2\u09BF\u09AE \u0993\u09DF\u09BE\u09B2\u09C7\u099F\u0964",
    "benefits": [
      "\u09AA\u0995\u09C7\u099F\u09C7 \u09B8\u09B9\u099C\u09C7 \u09AE\u09BE\u09A8\u09BE\u09A8\u09B8\u0987",
      "\u0997\u09BF\u09AB\u099F \u09AC\u0995\u09CD\u09B8\u09B8\u09B9 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF"
    ],
    "variants": [
      {
        "label": "\u099F\u09CD\u09AF\u09BE\u09A8 \u09AC\u09CD\u09B0\u09BE\u0989\u09A8",
        "price": 1090,
        "originalPrice": 1300,
        "stock": 39,
        "sku": "ASBI-ACC-265-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-acc-bifold-artisan-wallet-152-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0986\u09B0\u09AC\u09BE\u09A8 \u098F\u09AD\u09B0\u09BF\u09A1\u09C7 \u099F\u09CD\u09B0\u09BE\u09AD\u09C7\u09B2 \u09AC\u09CD\u09AF\u09BE\u0995\u09AA\u09CD\u09AF\u09BE\u0995",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 14,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Trendy_Backpack_%28Unsplash%29.jpg/1280px-Trendy_Backpack_%28Unsplash%29.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Trendy_Backpack_%28Unsplash%29.jpg/1280px-Trendy_Backpack_%28Unsplash%29.jpg"
    ],
    "description": "\u0985\u09AB\u09BF\u09B8, \u09AD\u09BE\u09B0\u09CD\u09B8\u09BF\u099F\u09BF \u0993 \u09AD\u09CD\u09B0\u09AE\u09A3\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AE\u099C\u09AC\u09C1\u09A4 \u0993\u09DF\u09BE\u099F\u09BE\u09B0-\u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u099F \u09AC\u09CD\u09AF\u09BE\u0995\u09AA\u09CD\u09AF\u09BE\u0995\u0964",
    "benefits": [
      "\u09E7\u09EB.\u09EC \u0987\u099E\u09CD\u099A\u09BF \u09B2\u09CD\u09AF\u09BE\u09AA\u099F\u09AA \u0995\u09AE\u09CD\u09AA\u09BE\u09B0\u09CD\u099F\u09AE\u09C7\u09A8\u09CD\u099F",
      "\u0986\u09B0\u09BE\u09AE\u09A6\u09BE\u09DF\u0995 \u09AA\u09CD\u09AF\u09BE\u09A1\u09C7\u09A1 \u09B6\u09CB\u09B2\u09CD\u09A1\u09BE\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1650,
        "originalPrice": 1980,
        "stock": 40,
        "sku": "ASBI-ACC-266-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-acc-urban-backpack-153-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0986\u09B8\u09B2 \u099A\u09BE\u09AE\u09DC\u09BE\u09B0 \u09AB\u09B0\u09CD\u09AE\u09BE\u09B2 \u09AC\u09C7\u09B2\u09CD\u099F",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
    "isBestSeller": true,
    "rating": 4.6,
    "reviewsCount": 15,
    "discountPercent": 17,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Belt-clothing.jpg/1280px-Belt-clothing.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Belt-clothing.jpg/1280px-Belt-clothing.jpg"
    ],
    "description": "\u0985\u09AB\u09BF\u09B8 \u0993 \u09AB\u09B0\u09CD\u09AE\u09BE\u09B2 \u09AA\u09CB\u09B6\u09BE\u0995\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AE\u09BE\u09A8\u09BE\u09A8\u09B8\u0987 \u0986\u09B8\u09B2 \u099A\u09BE\u09AE\u09DC\u09BE\u09B0 \u09AE\u099C\u09AC\u09C1\u09A4 \u09AC\u09C7\u09B2\u09CD\u099F\u0964",
    "benefits": [
      "\u09AE\u09B0\u09BF\u099A\u09BE-\u09AA\u09CD\u09B0\u09A4\u09BF\u09B0\u09CB\u09A7\u09C0 \u09AE\u09C7\u099F\u09BE\u09B2 \u09AC\u09BE\u0995\u09B2",
      "\u09A6\u09C0\u09B0\u09CD\u0998\u09A6\u09BF\u09A8 \u09AB\u09BE\u099F\u09BE \u09AC\u09BE \u0995\u09CD\u09B7\u09DF \u09B9\u09DF \u09A8\u09BE"
    ],
    "variants": [
      {
        "label": "\u09E9\u09EA-\u09E9\u09EE \u0987\u099E\u09CD\u099A\u09BF",
        "price": 790,
        "originalPrice": 950,
        "stock": 41,
        "sku": "ASBI-ACC-267-V1"
      },
      {
        "label": "\u09EA\u09E6-\u09EA\u09EA \u0987\u099E\u09CD\u099A\u09BF",
        "price": 790,
        "originalPrice": 950,
        "stock": 41,
        "sku": "ASBI-ACC-267-V2"
      }
    ],
    "reviews": [
      {
        "id": "rev-acc-classic-leather-belt-154-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0985\u09B0\u09CD\u0997\u09BE\u09A8\u09BF\u0995 \u09AC\u09BF\u09DF\u09BE\u09B0\u09CD\u09A1 \u0985\u09DF\u09C7\u09B2 \u0993 \u09AC\u09CD\u09B0\u09BE\u09B6 \u09B8\u09C7\u099F",
    "category": "personalcare",
    "categoryBangla": "\u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 16,
    "discountPercent": 16,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Beard_Oil_and_Brush.jpg/1280px-Beard_Oil_and_Brush.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Beard_Oil_and_Brush.jpg/1280px-Beard_Oil_and_Brush.jpg"
    ],
    "description": "\u09A6\u09BE\u09DC\u09BF \u09A8\u09B0\u09AE, \u09AE\u09B8\u09C3\u09A3 \u0993 \u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF\u0995\u09B0 \u09B0\u09BE\u0996\u09A4\u09C7 \u0986\u09B0\u0997\u09BE\u09A8 \u0993 \u099C\u09CB\u099C\u09CB\u09AC\u09BE \u0985\u09DF\u09C7\u09B2\u09B8\u09B9 \u09AC\u09CD\u09B0\u09BE\u09B6 \u09B8\u09C7\u099F\u0964",
    "benefits": [
      "\u0996\u09C1\u09B6\u0995\u09BF \u0993 \u099A\u09C1\u09B2\u0995\u09BE\u09A8\u09BF \u09A6\u09C2\u09B0 \u0995\u09B0\u09C7",
      "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AE\u09C3\u09A6\u09C1 \u09B8\u09C1\u0997\u09A8\u09CD\u09A7\u09BF"
    ],
    "variants": [
      {
        "label": "\u09E9\u09E6 \u09AE\u09BF.\u09B2\u09BF. + \u09AC\u09CD\u09B0\u09BE\u09B6",
        "price": 690,
        "originalPrice": 820,
        "stock": 42,
        "sku": "ASBI-PER-268-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-care-beard-oil-kit-155-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09A1\u09C7\u0987\u09B2\u09BF \u09AE\u09CD\u09AF\u09BE\u099F \u09B8\u09BE\u09A8\u09B8\u09CD\u0995\u09CD\u09B0\u09BF\u09A8 SPF 30+",
    "category": "personalcare",
    "categoryBangla": "\u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
    "isBestSeller": false,
    "rating": 4.9,
    "reviewsCount": 18,
    "discountPercent": 16,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Sunbum_sunscreen_spf_30.jpg/1280px-Sunbum_sunscreen_spf_30.jpg",
    "gallery": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Sunbum_sunscreen_spf_30.jpg/1280px-Sunbum_sunscreen_spf_30.jpg"
    ],
    "description": "\u09B0\u09CB\u09A6\u09C7\u09B0 \u0995\u09CD\u09B7\u09A4\u09BF\u0995\u09B0 UV \u09B0\u09B6\u09CD\u09AE\u09BF \u09A5\u09C7\u0995\u09C7 \u09A4\u09CD\u09AC\u0995 \u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BE\u09DF \u09B9\u09BE\u09B2\u0995\u09BE \u0993 \u09A8\u09A8-\u0997\u09CD\u09B0\u09BF\u09B8\u09BF \u09B8\u09BE\u09A8\u09B8\u09CD\u0995\u09CD\u09B0\u09BF\u09A8\u0964",
    "benefits": [
      "\u09B9\u09CB\u09DF\u09BE\u0987\u099F \u0995\u09BE\u09B8\u09CD\u099F \u099B\u09BE\u09DC\u09BE \u09A6\u09CD\u09B0\u09C1\u09A4 \u09AE\u09BF\u09B6\u09C7 \u09AF\u09BE\u09DF",
      "UVA/UVB \u09AC\u09CD\u09B0\u09A1-\u09B8\u09CD\u09AA\u09C7\u0995\u099F\u09CD\u09B0\u09BE\u09AE \u09B8\u09C1\u09B0\u0995\u09CD\u09B7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09EE\u09EE \u09AE\u09BF.\u09B2\u09BF.",
        "price": 750,
        "originalPrice": 890,
        "stock": 44,
        "sku": "ASBI-PER-270-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-care-sunscreen-spf30-157-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09CD\u09AF\u09BE\u09B2\u09AD\u09BF\u09A8 \u0995\u09CD\u09B2\u09C7\u0987\u09A8 \u09B8\u09BF\u0995\u09C7 \u0993\u09DF\u09BE\u09A8 \u09AA\u09BE\u09B0\u09AB\u09BF\u0989\u09AE",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09E7\u09E6\u09E6 \u09AE\u09BF.\u09B2\u09BF.",
        "price": 2250,
        "originalPrice": 2660,
        "stock": 25,
        "sku": "ASBI-PER-271-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-personalcare-calvin-klein-ck-one-158-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AB\u09CD\u09AF\u09BE\u09AE\u09BF\u09B2\u09BF \u099F\u09CD\u09B0\u09BF \u09AB\u099F\u09CB \u09AB\u09CD\u09B0\u09C7\u09AE",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1350,
        "originalPrice": 1590,
        "stock": 26,
        "sku": "ASBI-HOM-272-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-family-tree-photo-frame-159-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0987\u09A8\u09A1\u09CB\u09B0 \u09B6\u09CB\u09AA\u09BF\u09B8 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u09A8\u09CD\u099F",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1800,
        "originalPrice": 2120,
        "stock": 27,
        "sku": "ASBI-HOM-273-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-house-showpiece-plant-160-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09A1\u09BE\u09B0\u09CD\u09A8 \u09B8\u09BF\u09B0\u09BE\u09AE\u09BF\u0995 \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u09A8\u09CD\u099F \u09AA\u099F",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 670,
        "originalPrice": 790,
        "stock": 28,
        "sku": "ASBI-HOM-274-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-plant-pot-161-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09A1\u09BE\u09B0\u09CD\u09A8 \u09AC\u09C7\u09A1\u09B8\u09BE\u0987\u09A1 \u099F\u09C7\u09AC\u09BF\u09B2 \u09B2\u09CD\u09AF\u09BE\u09AE\u09CD\u09AA",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 2250,
        "originalPrice": 2660,
        "stock": 29,
        "sku": "ASBI-HOM-275-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-table-lamp-162-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AA\u09CD\u09B0\u09BE\u0995\u09C3\u09A4\u09BF\u0995 \u09AC\u09BE\u0981\u09B6\u09C7\u09B0 \u09B8\u09CD\u09AA\u09CD\u09AF\u09BE\u099A\u09C1\u09B2\u09BE",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 360,
        "originalPrice": 420,
        "stock": 30,
        "sku": "ASBI-HOM-276-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-bamboo-spatula-163-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09CD\u09AF\u09BE\u099F \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u0985\u09CD\u09AF\u09BE\u09B2\u09C1\u09AE\u09BF\u09A8\u09BF\u09DF\u09BE\u09AE \u0995\u09BE\u09AA",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 290,
        "originalPrice": 340,
        "stock": 31,
        "sku": "ASBI-HOM-277-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-black-aluminium-cup-164-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2 \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u09B9\u09C1\u0987\u09B8\u09CD\u0995",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 450,
        "originalPrice": 530,
        "stock": 32,
        "sku": "ASBI-HOM-278-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-black-whisk-165-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B9\u09BE\u0987-\u09B8\u09CD\u09AA\u09BF\u09A1 \u0995\u09BF\u099A\u09C7\u09A8 \u09AC\u09CD\u09B2\u09C7\u09A8\u09CD\u09A1\u09BE\u09B0",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1800,
        "originalPrice": 2120,
        "stock": 33,
        "sku": "ASBI-HOM-279-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-boxed-blender-166-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09BE\u09B0\u09CD\u09AC\u09A8 \u09B8\u09CD\u099F\u09BF\u09B2 \u0995\u09DC\u09BE\u0987 / \u0993\u09DF\u09BE\u0995 \u09AA\u09CD\u09AF\u09BE\u09A8",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 28,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/carbon-steel-wok/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/carbon-steel-wok/1.webp"
    ],
    "description": "The Carbon Steel Wok is a versatile cooking pan suitable for stir-frying, saut\xE9ing, and deep frying. Its sturdy construction ensures even heat distribution for delicious meals.",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1350,
        "originalPrice": 1590,
        "stock": 34,
        "sku": "ASBI-HOM-280-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-carbon-steel-wok-167-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u099C\u09AC\u09C1\u09A4 \u0995\u09BE\u09A0\u09C7\u09B0 \u099A\u09AA\u09BF\u0982 \u09AC\u09CB\u09B0\u09CD\u09A1",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 580,
        "originalPrice": 680,
        "stock": 35,
        "sku": "ASBI-HOM-281-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-chopping-board-168-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B2\u09C7\u09AC\u09C1 \u0993 \u0995\u09AE\u09B2\u09BE \u09B0\u09B8 \u0995\u09B0\u09BE\u09B0 \u09B8\u09CD\u0995\u09C1\u0987\u099C\u09BE\u09B0",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 400,
        "originalPrice": 470,
        "stock": 36,
        "sku": "ASBI-HOM-282-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-citrus-squeezer-yellow-169-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2 \u098F\u0997 \u09B8\u09CD\u09B2\u09BE\u0987\u09B8\u09BE\u09B0",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 310,
        "originalPrice": 370,
        "stock": 37,
        "sku": "ASBI-HOM-283-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-egg-slicer-170-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AA\u09CB\u09B0\u09CD\u099F\u09C7\u09AC\u09B2 \u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09BF\u0995 \u099A\u09C1\u09B2\u09BE",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 2250,
        "originalPrice": 2660,
        "stock": 38,
        "sku": "ASBI-HOM-284-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-electric-stove-171-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AB\u09BE\u0987\u09A8 \u09AE\u09C7\u09B6 \u099B\u09BE\u0981\u0995\u09A8\u09BF (\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u0987\u09A8\u09BE\u09B0)",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 450,
        "originalPrice": 530,
        "stock": 39,
        "sku": "ASBI-HOM-285-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-fine-mesh-strainer-172-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09B8\u09CD\u099F\u09C7\u0987\u09A8\u09B2\u09C7\u09B8 \u09B8\u09CD\u099F\u09BF\u09B2 \u0995\u09BE\u0981\u099F\u09BE\u099A\u09BE\u09AE\u099A",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 290,
        "originalPrice": 340,
        "stock": 40,
        "sku": "ASBI-HOM-286-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-fork-173-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09CD\u09B0\u09BF\u09B8\u09CD\u099F\u09BE\u09B2 \u0995\u09CD\u09B2\u09BF\u09DF\u09BE\u09B0 \u09A1\u09CD\u09B0\u09BF\u0982\u0995\u09BF\u0982 \u0997\u09CD\u09B2\u09BE\u09B8",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 290,
        "originalPrice": 340,
        "stock": 41,
        "sku": "ASBI-HOM-287-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-glass-174-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09BE\u09B2\u09CD\u099F\u09BF-\u09AA\u09BE\u09B0\u09AA\u09BE\u09B8 \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u0997\u09CD\u09B0\u09C7\u099F\u09BE\u09B0",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 490,
        "originalPrice": 580,
        "stock": 42,
        "sku": "ASBI-HOM-288-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-grater-black-175-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0987\u09B2\u09C7\u0995\u099F\u09CD\u09B0\u09BF\u0995 \u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1 \u09AC\u09CD\u09B2\u09C7\u09A8\u09CD\u09A1\u09BE\u09B0",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1570,
        "originalPrice": 1850,
        "stock": 43,
        "sku": "ASBI-HOM-289-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-hand-blender-176-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09BF\u09B2\u09BF\u0995\u09A8 \u0986\u0987\u09B8 \u0995\u09BF\u0989\u09AC \u099F\u09CD\u09B0\u09C7",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 290,
        "originalPrice": 340,
        "stock": 44,
        "sku": "ASBI-HOM-290-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-ice-cube-tray-177-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09BF\u099A\u09C7\u09A8 \u09AE\u09DF\u09A6\u09BE \u0993 \u099A\u09BE \u099B\u09BE\u0981\u0995\u09A8\u09BF",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 360,
        "originalPrice": 420,
        "stock": 25,
        "sku": "ASBI-HOM-291-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-kitchen-sieve-178-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B6\u09BE\u09B0\u09CD\u09AA \u09B6\u09C7\u09AB \u0995\u09BF\u099A\u09C7\u09A8 \u099B\u09C1\u09B0\u09BF",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 670,
        "originalPrice": 790,
        "stock": 26,
        "sku": "ASBI-HOM-292-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-knife-179-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B2\u09BF\u0995\u09AA\u09CD\u09B0\u09C1\u09AB \u099F\u09BF\u09AB\u09BF\u09A8 \u09B2\u09BE\u099E\u09CD\u099A \u09AC\u0995\u09CD\u09B8",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 580,
        "originalPrice": 680,
        "stock": 27,
        "sku": "ASBI-HOM-293-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-lunch-box-180-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09A1\u09BF\u099C\u09BF\u099F\u09BE\u09B2 \u09AE\u09BE\u0987\u0995\u09CD\u09B0\u09CB\u0993\u09DF\u09C7\u09AD \u0993\u09AD\u09C7\u09A8",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 4050,
        "originalPrice": 4780,
        "stock": 28,
        "sku": "ASBI-HOM-294-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-microwave-oven-181-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09BE\u09A0\u09C7\u09B0 \u09AE\u0997 \u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1 (\u09AE\u0997 \u099F\u09CD\u09B0\u09BF)",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 720,
        "originalPrice": 850,
        "stock": 29,
        "sku": "ASBI-HOM-295-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-mug-tree-stand-182-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09A8\u09A8-\u09B8\u09CD\u099F\u09BF\u0995 \u09AB\u09CD\u09B0\u09BE\u0987\u0982 \u09AA\u09CD\u09AF\u09BE\u09A8",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 44,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/pan/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/pan/1.webp"
    ],
    "description": "The Pan is a versatile and essential cookware item for frying, saut\xE9ing, and cooking various dishes. Its non-stick coating ensures easy food release and cleanup.",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1120,
        "originalPrice": 1320,
        "stock": 30,
        "sku": "ASBI-HOM-296-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-pan-183-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09BF\u09A8\u09BF\u09AE\u09BE\u09B2\u09BF\u09B8\u09CD\u099F \u09B8\u09BF\u09B0\u09BE\u09AE\u09BF\u0995 \u09A1\u09BF\u09A8\u09BE\u09B0 \u09AA\u09CD\u09B2\u09C7\u099F",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 290,
        "originalPrice": 340,
        "stock": 31,
        "sku": "ASBI-HOM-297-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-plate-184-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09BF\u09B2\u09BF\u0995\u09A8 \u0997\u09CD\u09B0\u09BF\u09AA \u0995\u09BF\u099A\u09C7\u09A8 \u099F\u0982\u09B8",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 310,
        "originalPrice": 370,
        "stock": 32,
        "sku": "ASBI-HOM-298-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-red-tongs-185-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09BE\u099A\u09C7\u09B0 \u09A2\u09BE\u0995\u09A8\u09BE\u09B8\u09B9 \u09B8\u09CD\u099F\u09BF\u09B2 \u09B8\u09B8\u09AA\u09CD\u09AF\u09BE\u09A8",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1800,
        "originalPrice": 2120,
        "stock": 33,
        "sku": "ASBI-HOM-299-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-silver-pot-with-glass-ca-186-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09A8\u09A8-\u09B8\u09CD\u099F\u09BF\u0995 \u09B8\u09CD\u09B2\u099F\u09C7\u09A1 \u099F\u09BE\u09B0\u09CD\u09A8\u09BE\u09B0 \u099A\u09BE\u09AE\u099A",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
    "isBestSeller": false,
    "rating": 4.7,
    "reviewsCount": 48,
    "discountPercent": 15,
    "image": "https://cdn.dummyjson.com/product-images/kitchen-accessories/slotted-turner/1.webp",
    "gallery": [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/slotted-turner/1.webp"
    ],
    "description": "The Slotted Turner is a kitchen utensil designed for flipping and turning food items. Its slotted design allows excess liquid to drain, making it ideal for frying and saut\xE9ing.",
    "benefits": [
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 400,
        "originalPrice": 470,
        "stock": 34,
        "sku": "ASBI-HOM-300-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-slotted-turner-187-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09B8\u09B2\u09BE \u09B0\u09BE\u0996\u09BE\u09B0 \u09B0\u200D\u09CD\u09AF\u09BE\u0995 \u09B8\u09C7\u099F",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 900,
        "originalPrice": 1060,
        "stock": 35,
        "sku": "ASBI-HOM-301-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-spice-rack-188-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u099F\u09C7\u09AC\u09BF\u09B2 \u099A\u09BE\u09AE\u099A",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 290,
        "originalPrice": 340,
        "stock": 36,
        "sku": "ASBI-HOM-302-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-spoon-189-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09A1\u09BE\u09B0\u09CD\u09A8 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u0982 \u099F\u09CD\u09B0\u09C7",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 760,
        "originalPrice": 900,
        "stock": 37,
        "sku": "ASBI-HOM-303-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-tray-190-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09BE\u09A0\u09C7\u09B0 \u09B0\u09C1\u099F\u09BF \u09AC\u09C7\u09B2\u09BE\u09B0 \u09AC\u09C7\u09B2\u09C1\u09A8",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 540,
        "originalPrice": 640,
        "stock": 38,
        "sku": "ASBI-HOM-304-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-wooden-rolling-pin-191-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09AC\u099C\u09BF \u0993 \u09AB\u09B2 \u099B\u09BF\u09B2\u09BE\u09B0 \u09AA\u09BF\u09B2\u09BE\u09B0",
    "category": "home_living",
    "categoryBangla": "\u09B9\u09CB\u09AE \u0993 \u0995\u09BF\u099A\u09C7\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 290,
        "originalPrice": 340,
        "stock": 39,
        "sku": "ASBI-HOM-305-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-home_living-yellow-peeler-192-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AC\u09CD\u09B2\u09C1 \u0993 \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u099A\u09C7\u0995 \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09DF\u09BE\u09B2 \u09B6\u09BE\u09B0\u09CD\u099F",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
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
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0985\u09B0\u09BE\u09B8 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u099F\u09C7\u09A1 \u099F\u09BF-\u09B6\u09BE\u09B0\u09CD\u099F",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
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
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09AA\u09CD\u09B2\u09C7\u0987\u09A1 \u09AB\u09C1\u09B2-\u09B9\u09BE\u09A4\u09BE \u09B6\u09BE\u09B0\u09CD\u099F",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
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
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09BE\u09AE\u09BE\u09B0 \u09B6\u09B0\u09CD\u099F-\u09B8\u09CD\u09B2\u09BF\u09AD \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09DF\u09BE\u09B2 \u09B6\u09BE\u09B0\u09CD\u099F",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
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
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u099A\u09C7\u0995 \u0995\u099F\u09A8 \u09B6\u09BE\u09B0\u09CD\u099F",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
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
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B0\u09C7\u09A1 \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1 \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u09B9\u09BE\u0987-\u099F\u09AA \u09B8\u09CD\u09A8\u09BF\u0995\u09BE\u09B0\u09CD\u09B8",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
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
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09CD\u09AA\u09CB\u09B0\u09CD\u099F\u09B8 \u0985\u09CD\u09AF\u09BE\u09A5\u09B2\u09C7\u099F\u09BF\u0995 \u0995\u09CD\u09B2\u09BF\u099F\u09B8 \u09B6\u09C1",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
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
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AB\u09BF\u0989\u099A\u09BE\u09B0 \u09B0\u09BE\u0987\u09A1\u09BE\u09B0 \u0995\u09CD\u09AF\u09BE\u099C\u09C1\u09DF\u09BE\u09B2 \u099F\u09CD\u09B0\u09C7\u0987\u09A8\u09BE\u09B0\u09CD\u09B8",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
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
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0985\u09AB-\u09B9\u09CB\u09DF\u09BE\u0987\u099F \u0985\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1 \u09B0\u09C7\u09A1 \u0995\u09CB\u09B0\u09CD\u099F \u09B8\u09CD\u09A8\u09BF\u0995\u09BE\u09B0\u09CD\u09B8",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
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
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09CD\u09B0\u09BF\u09AE\u09B8\u09A8 \u09B0\u09BE\u09A8\u09BF\u0982 \u09B8\u09CD\u09AA\u09CB\u09B0\u09CD\u099F\u09B8 \u099F\u09CD\u09B0\u09C7\u0987\u09A8\u09BE\u09B0\u09CD\u09B8",
    "category": "dress",
    "categoryBangla": "\u09A1\u09CD\u09B0\u09C7\u09B8 \u0993 \u09AB\u09CD\u09AF\u09BE\u09B6\u09A8",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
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
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AC\u09CD\u09B0\u09BE\u0989\u09A8 \u09B2\u09C7\u09A6\u09BE\u09B0 \u09B8\u09CD\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u09AA \u0985\u09CD\u09AF\u09BE\u09A8\u09BE\u09B2\u0997 \u0998\u09DC\u09BF",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 4050,
        "originalPrice": 4780,
        "stock": 30,
        "sku": "ASBI-ACC-316-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-brown-leather-belt-watch-203-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0 \u0995\u09BE\u09B2\u09C7\u0995\u09B6\u09A8 \u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF \u0998\u09DC\u09BF",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 3350,
        "originalPrice": 3950,
        "stock": 31,
        "sku": "ASBI-ACC-317-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-longines-master-collecti-204-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u09A1\u09BE\u09DF\u09BE\u09B2 \u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09A1\u09CD\u09B0\u09C7\u09B8 \u0998\u09DC\u09BF",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 3350,
        "originalPrice": 3950,
        "stock": 32,
        "sku": "ASBI-ACC-318-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-rolex-cellini-date-black-205-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09C1\u09A8\u09AB\u09C7\u099C \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u09B2\u09C7\u09A6\u09BE\u09B0 \u0998\u09DC\u09BF",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 3350,
        "originalPrice": 3950,
        "stock": 33,
        "sku": "ASBI-ACC-319-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-rolex-cellini-moonphase-206-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09BF\u09B2\u09AD\u09BE\u09B0 \u09A1\u09C7\u099F\u099C\u09BE\u09B8\u09CD\u099F \u09AE\u09C7\u099F\u09BE\u09B2 \u0998\u09DC\u09BF",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 3350,
        "originalPrice": 3950,
        "stock": 34,
        "sku": "ASBI-ACC-320-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-rolex-datejust-207-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09BE\u09AC\u09AE\u09C7\u09B0\u09BF\u09A8\u09BE\u09B0 \u09B8\u09CD\u099F\u09BF\u09B2 \u0995\u09CD\u09B0\u09CB\u09A8\u09CB\u0997\u09CD\u09B0\u09BE\u09AB \u0998\u09DC\u09BF",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 3350,
        "originalPrice": 3950,
        "stock": 35,
        "sku": "ASBI-ACC-321-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-rolex-submariner-watch-208-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u09AD\u09DF\u09C7\u09B8 \u09B8\u09CD\u09AA\u09BF\u0995\u09BE\u09B0 (\u0987\u0995\u09CB \u09AA\u09CD\u09B2\u09BE\u09B8)",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 4500,
        "originalPrice": 5310,
        "stock": 36,
        "sku": "ASBI-GAD-322-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-amazon-echo-plus-209-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0993\u09DF\u09CD\u09AF\u09BE\u09B0\u09B2\u09C7\u09B8 \u09AC\u09CD\u09B2\u09C1\u099F\u09C1\u09A5 \u098F\u09DF\u09BE\u09B0\u09AA\u09A1\u09B8",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 5850,
        "originalPrice": 6900,
        "stock": 37,
        "sku": "ASBI-GAD-323-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-airpods-210-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09BF\u09B2\u09AD\u09BE\u09B0 \u0993\u09AD\u09BE\u09B0-\u0987\u09DF\u09BE\u09B0 \u09B8\u09CD\u099F\u09C1\u09A1\u09BF\u0993 \u09B9\u09C7\u09A1\u09AB\u09CB\u09A8",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1300,
        "originalPrice": 1530,
        "stock": 38,
        "sku": "ASBI-GAD-324-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-airpods-max-silver-211-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09BE\u09B2\u09CD\u099F\u09BF-\u09A1\u09BF\u09AD\u09BE\u0987\u09B8 \u0993\u09DF\u09CD\u09AF\u09BE\u09B0\u09B2\u09C7\u09B8 \u099A\u09BE\u09B0\u09CD\u099C\u09BF\u0982 \u09AA\u09CD\u09AF\u09BE\u09A1",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 3600,
        "originalPrice": 4250,
        "stock": 39,
        "sku": "ASBI-GAD-325-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-airpower-wireless--212-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0995\u09B8\u09AE\u09BF\u0995 \u0997\u09CD\u09B0\u09C7 \u09AE\u09BF\u09A8\u09BF \u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F \u09B8\u09CD\u09AA\u09BF\u0995\u09BE\u09B0",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 4500,
        "originalPrice": 5310,
        "stock": 40,
        "sku": "ASBI-GAD-326-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-homepod-mini-cosmi-213-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AB\u09BE\u09B8\u09CD\u099F \u099A\u09BE\u09B0\u09CD\u099C\u09BF\u0982 \u0987\u0989\u098F\u09B8\u09AC\u09BF \u0985\u09CD\u09AF\u09BE\u09A1\u09BE\u09AA\u09CD\u099F\u09BE\u09B0",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 900,
        "originalPrice": 1060,
        "stock": 41,
        "sku": "ASBI-GAD-327-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-iphone-charger-214-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09CD\u09AF\u09BE\u0997\u09B8\u09C7\u09AB \u09AE\u09CD\u09AF\u09BE\u0997\u09A8\u09C7\u099F\u09BF\u0995 \u09AA\u09BE\u0993\u09DF\u09BE\u09B0 \u09AC\u09CD\u09AF\u09BE\u0982\u0995",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 4500,
        "originalPrice": 5310,
        "stock": 42,
        "sku": "ASBI-GAD-328-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-magsafe-battery-pa-215-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0997\u09CB\u09B2\u09CD\u09A1 \u098F\u09A1\u09BF\u09B6\u09A8 \u09B8\u09CD\u09AE\u09BE\u09B0\u09CD\u099F\u0993\u09DF\u09BE\u099A",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1600,
        "originalPrice": 1890,
        "stock": 43,
        "sku": "ASBI-GAD-329-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-apple-watch-series-4-gol-216-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09CD\u09AF\u09BE\u0997\u09A8\u09C7\u099F\u09BF\u0995 \u0993\u09DF\u09CD\u09AF\u09BE\u09B0\u09B2\u09C7\u09B8 \u09A8\u09C7\u0995\u09AC\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1 \u0987\u09DF\u09BE\u09B0\u09AB\u09CB\u09A8",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 2250,
        "originalPrice": 2660,
        "stock": 44,
        "sku": "ASBI-GAD-330-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-beats-flex-wireless-earp-217-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09CD\u09AF\u09BE\u0997\u09B8\u09C7\u09AB \u09B8\u09BF\u09B2\u09BF\u0995\u09A8 \u09AA\u09CD\u09B0\u09CB\u099F\u09C7\u0995\u09CD\u099F\u09BF\u09AD \u0995\u09C7\u09B8",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1350,
        "originalPrice": 1590,
        "stock": 25,
        "sku": "ASBI-GAD-331-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-iphone-12-silicone-case--218-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u099F\u09C7\u09B2\u09BF\u09B8\u09CD\u0995\u09CB\u09AA\u09BF\u0995 \u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE \u09AE\u09A8\u09CB\u09AA\u09A1",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 900,
        "originalPrice": 1060,
        "stock": 26,
        "sku": "ASBI-GAD-332-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-monopod-219-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B0\u09BF\u0982 \u098F\u09B2\u0987\u09A1\u09BF \u09B8\u09C7\u09B2\u09AB\u09BF \u09B2\u09BE\u0987\u099F \u0993 \u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 670,
        "originalPrice": 790,
        "stock": 27,
        "sku": "ASBI-GAD-333-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-selfie-lamp-with-iphone-220-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AC\u09CD\u09B2\u09C1\u099F\u09C1\u09A5 \u0993\u09DF\u09CD\u09AF\u09BE\u09B0\u09B2\u09C7\u09B8 \u09B8\u09C7\u09B2\u09AB\u09BF \u09B8\u09CD\u099F\u09BF\u0995",
    "category": "gadgets_essentials",
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 580,
        "originalPrice": 680,
        "stock": 28,
        "sku": "ASBI-GAD-334-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-selfie-stick-monopod-221-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "categoryBangla": "\u0997\u09CD\u09AF\u09BE\u099C\u09C7\u099F\u09B8 \u0993 \u099F\u09C7\u0995",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1750,
        "originalPrice": 2060,
        "stock": 29,
        "sku": "ASBI-GAD-335-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-gadgets_essentials-tv-studio-camera-pedesta-222-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09A8\u09CD\u09AF\u09BE\u099A\u09BE\u09B0\u09BE\u09B2 \u09B2\u09BF\u09AD\u09B8 \u09B2\u09BF\u0995\u09C1\u0987\u09A1 \u09B9\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1 \u09B8\u09CB\u09AA",
    "category": "personalcare",
    "categoryBangla": "\u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 400,
        "originalPrice": 470,
        "stock": 30,
        "sku": "ASBI-PER-336-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-personalcare-attitude-super-leaves-ha-223-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B6\u09BF\u09DF\u09BE \u09AC\u09BE\u099F\u09BE\u09B0 \u09AE\u09DF\u09C7\u09B6\u09CD\u099A\u09BE\u09B0 \u09AC\u09A1\u09BF \u0993\u09DF\u09BE\u09B6",
    "category": "personalcare",
    "categoryBangla": "\u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 580,
        "originalPrice": 680,
        "stock": 31,
        "sku": "ASBI-PER-337-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-personalcare-olay-ultra-moisture-shea-224-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09A1\u09C7\u0987\u09B2\u09BF \u09AE\u09DF\u09C7\u09B6\u09CD\u099A\u09BE\u09B0 \u09AB\u09C7\u09B8 \u0993 \u09AC\u09A1\u09BF \u09B2\u09CB\u09B6\u09A8",
    "category": "personalcare",
    "categoryBangla": "\u09AA\u09BE\u09B0\u09CD\u09B8\u09CB\u09A8\u09BE\u09B2 \u0995\u09C7\u09DF\u09BE\u09B0",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 450,
        "originalPrice": 530,
        "stock": 32,
        "sku": "ASBI-PER-338-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-personalcare-vaseline-men-body-and-fa-225-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09AE\u09CD\u09AF\u09BE\u099F \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1350,
        "originalPrice": 1590,
        "stock": 33,
        "sku": "ASBI-ACC-339-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-black-sun-glasses-226-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u098F\u09AD\u09BF\u09DF\u09C7\u099F\u09B0 \u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1120,
        "originalPrice": 1320,
        "stock": 34,
        "sku": "ASBI-ACC-340-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-classic-sun-glasses-227-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0997\u09CD\u09B0\u09BF\u09A8 \u0993 \u09AC\u09CD\u09B2\u09CD\u09AF\u09BE\u0995 \u09B8\u09CD\u09AA\u09CB\u09B0\u09CD\u099F\u09B8 \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1570,
        "originalPrice": 1850,
        "stock": 35,
        "sku": "ASBI-ACC-341-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-green-and-black-glasses-228-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u09B8\u09CD\u099F\u09BE\u0987\u09B2\u09BF\u09B6 \u09AA\u09BE\u09B0\u09CD\u099F\u09BF \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 900,
        "originalPrice": 1060,
        "stock": 36,
        "sku": "ASBI-ACC-342-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-party-glasses-229-1",
        "author": "\u09AE\u09BE\u09B9\u09AE\u09C1\u09A6 \u09B9\u09BE\u09B8\u09BE\u09A8",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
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
    "banglaName": "\u0987\u0989\u09AD\u09BF \u09AA\u09CD\u09B0\u09CB\u099F\u09C7\u0995\u09B6\u09A8 \u09AA\u09CB\u09B2\u09BE\u09B0\u09BE\u0987\u099C\u09A1 \u09B8\u09BE\u09A8\u0997\u09CD\u09B2\u09BE\u09B8",
    "category": "accessories",
    "categoryBangla": "\u0998\u09DC\u09BF \u0993 \u09AC\u09CD\u09AF\u09BE\u0997",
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
      "\u09E7\u09E6\u09E6% \u0985\u09B0\u09BF\u099C\u09BF\u09A8\u09BE\u09B2 \u0993 \u09AA\u09CD\u09B0\u09BF\u09AE\u09BF\u09DF\u09BE\u09AE \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF",
      "\u09B8\u09BE\u09B0\u09BE \u09A6\u09C7\u09B6\u09C7 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09CB\u09AE \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF",
      "\u09ED \u09A6\u09BF\u09A8\u09C7\u09B0 \u09B0\u09BF\u099F\u09BE\u09B0\u09CD\u09A8 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE"
    ],
    "variants": [
      {
        "label": "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u09A8\u09CD\u09A1\u09BE\u09B0\u09CD\u09A1",
        "price": 1030,
        "originalPrice": 1220,
        "stock": 37,
        "sku": "ASBI-ACC-343-V1"
      }
    ],
    "reviews": [
      {
        "id": "rev-accessories-sunglasses-230-1",
        "author": "\u09B0\u09BE\u0995\u09BF\u09AC\u09C1\u09B2 \u0987\u09B8\u09B2\u09BE\u09AE",
        "rating": 5,
        "comment": "\u099B\u09AC\u09BF\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AA\u09CD\u09B0\u09CB\u09A1\u09BE\u0995\u09CD\u099F\u09C7\u09B0 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u09B9\u09C1\u09AC\u09B9\u09C1 \u09AE\u09BF\u09B2\u09C7\u099B\u09C7, \u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3!",
        "date": "2026-12-10"
      }
    ],
    "stock": 42,
    "sku": "ASBI-ACC-1112",
    "barcode": "890123451112"
  }
];
var AUTH_SECRET = "asbi_secret_key_super_secure_organic_mart_2026";
var SEED_USERS = [
  {
    id: "user_asbi_demo",
    name: "Asbi Mahmud Test",
    phone: "01700000000",
    email: "asbi@asbimart.com",
    passwordHash: "dac753ad5cc0b4ffa20a7de96f42e7372c53af09c125a38af704d1d27f766747",
    // asbi123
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
var SEED_ORDERS = [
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
        name: "\u09AE\u09B9\u09BF\u09B7\u09C7\u09B0 \u0996\u09BE\u0981\u099F\u09BF \u0998\u09BF",
        size: "\u09EB\u09E6\u09E6 \u0997\u09CD\u09B0\u09BE\u09AE",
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
    status: "\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0997\u09C3\u09B9\u09C0\u09A4 \u09B9\u09DF\u09C7\u099B\u09C7 (Pending)",
    statusCode: "pending",
    courier: "\u09B0\u09C7\u09A1\u098F\u0995\u09CD\u09B8 / \u09B8\u09CD\u099F\u09BF\u09A1\u09AB\u09BE\u09B8\u09CD\u099F \u0995\u09C1\u09B0\u09BF\u09DF\u09BE\u09B0",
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
        name: "\u0996\u09BE\u0981\u099F\u09BF \u09A4\u09BF\u09B2\u09C7\u09B0 \u09A4\u09C7\u09B2",
        size: "\u09E8\u09EB\u09E6 \u09AE\u09BF\u09B2\u09BF",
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
    status: "\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0997\u09C3\u09B9\u09C0\u09A4 \u09B9\u09DF\u09C7\u099B\u09C7 (Pending)",
    statusCode: "pending",
    courier: "\u09B0\u09C7\u09A1\u098F\u0995\u09CD\u09B8 / \u09B8\u09CD\u099F\u09BF\u09A1\u09AB\u09BE\u09B8\u09CD\u099F \u0995\u09C1\u09B0\u09BF\u09DF\u09BE\u09B0",
    trackingCode: "TRK-139391",
    notes: "",
    createdAt: "2026-11-19T05:30:05.209Z"
  }
];
var SEED_COUPONS = [
  {
    code: "ASBI10",
    description: "\u09E7\u09E6% \u09AC\u09BF\u09B6\u09C7\u09B7 \u09AE\u09C2\u09B2\u09CD\u09AF\u099B\u09BE\u09DC (\u09B8\u09B0\u09CD\u09AC\u09A8\u09BF\u09AE\u09CD\u09A8 \u09EB\u09E6\u09E6 \u099F\u09BE\u0995\u09BE\u09B0 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u09C7)",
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
    description: "\u09AB\u09CD\u09B0\u09BF \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u09B8\u09BE\u09B0\u09BE \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6 (\u09B8\u09B0\u09CD\u09AC\u09A8\u09BF\u09AE\u09CD\u09A8 \u09ED\u09E6\u09E6 \u099F\u09BE\u0995\u09BE\u09B0 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u09C7)",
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
    description: "\u09EB\u09E6 \u099F\u09BE\u0995\u09BE \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u099B\u09BE\u09DC (\u09B8\u09B0\u09CD\u09AC\u09A8\u09BF\u09AE\u09CD\u09A8 \u09EC\u09E6\u09E6 \u099F\u09BE\u0995\u09BE\u09B0 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u09C7)",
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
    description: "\u09A8\u09A4\u09C1\u09A8 \u0995\u09BE\u09B8\u09CD\u099F\u09AE\u09BE\u09B0 \u09B8\u09CD\u09AA\u09C7\u09B6\u09BE\u09B2 \u09E7\u09E6\u09E6 \u099F\u09BE\u0995\u09BE \u099B\u09BE\u09DC (\u09B8\u09B0\u09CD\u09AC\u09A8\u09BF\u09AE\u09CD\u09A8 \u09E7\u09E6\u09E6\u09E6 \u099F\u09BE\u0995\u09BE\u09DF)",
    discountType: "fixed",
    discountValue: 100,
    minOrderAmount: 1e3,
    maxDiscount: 100,
    isActive: true,
    expiresAt: "2027-12-31T23:59:59.000Z",
    usageCount: 42
  }
];
var edgeState = {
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
function base64UrlEncode(buffer) {
  let binary = "";
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function base64UrlDecode(str) {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) {
    base64 += "=";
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
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
}
async function hashPassword(password, secret = AUTH_SECRET) {
  const key = await getHmacKey(secret);
  const enc = new TextEncoder();
  const signature = await crypto.subtle.sign("HMAC", key, enc.encode(password));
  return Array.from(new Uint8Array(signature)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function signJwt(payload, secret = AUTH_SECRET) {
  const enc = new TextEncoder();
  const header = base64UrlEncode(enc.encode(JSON.stringify({ alg: "HS256", typ: "JWT" })));
  const body = base64UrlEncode(enc.encode(JSON.stringify({
    ...payload,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1e3
  })));
  const key = await getHmacKey(secret);
  const sigBuffer = await crypto.subtle.sign("HMAC", key, enc.encode(`${header}.${body}`));
  const signature = base64UrlEncode(sigBuffer);
  return `${header}.${body}.${signature}`;
}
async function verifyJwt(token, secret = AUTH_SECRET) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [header, body, signature] = parts;
  try {
    const enc = new TextEncoder();
    const key = await getHmacKey(secret);
    const sigBuffer = await crypto.subtle.sign("HMAC", key, enc.encode(`${header}.${body}`));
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
  if (typeof str !== "string") return "";
  return str.replace(/<[^>]*>?/gm, "").replace(/[<>]/g, "").trim();
}
function isValidPhone(phone) {
  if (!phone || typeof phone !== "string") return false;
  const cleaned = phone.replace(/[\s-]/g, "");
  return /^01[3-9]\d{8}$/.test(cleaned);
}
function sanitizePhone(phone) {
  if (!phone) return "";
  return String(phone).replace(/[^\d+]/g, "").trim();
}
function jsonResponse(data, status = 200, extraHeaders = {}) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With, X-Api-Key",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "X-XSS-Protection": "1; mode=block",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Backend-Runtime": "Cloudflare-Pages-Functions-Native",
    ...extraHeaders
  };
  return new Response(JSON.stringify(data), { status, headers });
}
function extractToken(request, url) {
  const authHeader = request.headers.get("Authorization") || request.headers.get("authorization");
  if (authHeader && authHeader.toLowerCase().startsWith("bearer ")) {
    return authHeader.slice(7).trim();
  }
  return url.searchParams.get("token") || null;
}
async function getStore(env, key, defaultVal) {
  if (env && env.ASBI_KV) {
    try {
      const val = await env.ASBI_KV.get(key, "json");
      if (val !== null && val !== void 0) return val;
      await env.ASBI_KV.put(key, JSON.stringify(defaultVal));
    } catch (e) {
    }
  }
  return edgeState[key] !== void 0 ? edgeState[key] : defaultVal;
}
async function setStore(env, key, val) {
  edgeState[key] = val;
  if (env && env.ASBI_KV) {
    try {
      await env.ASBI_KV.put(key, JSON.stringify(val));
    } catch (e) {
    }
  }
}
var DEFAULT_ADMIN_CONFIG = {
  customPassHash: null,
  settings: {
    storeName: "AsbiMart",
    supportEmail: "asby056@gmail.com",
    hotline: "01821-296056",
    whatsapp: "+8801821-296056",
    dhakaDeliveryCharge: 60,
    outsideDeliveryCharge: 120,
    freeDeliveryMin: 2e3,
    orderAlerts: true,
    maintenanceMode: false
  }
};
async function getProductsStore(env) {
  const stored = await getStore(env, "products", null);
  if (Array.isArray(stored) && stored.length > 0) {
    const storedIds = new Set(stored.map((p) => p.id));
    const missing = EDGE_SEED_PRODUCTS.filter((p) => !storedIds.has(p.id));
    if (missing.length > 0) {
      const merged = [...stored, ...missing];
      await setStore(env, "products", merged);
      return merged;
    }
    return stored;
  }
  const cloned = JSON.parse(JSON.stringify(EDGE_SEED_PRODUCTS));
  await setStore(env, "products", cloned);
  return cloned;
}
async function isAdminOrAutomation(request, url, env, secret) {
  const apiKey = request.headers.get("x-api-key") || url.searchParams.get("apiKey") || "";
  const envKey = env && env.AUTOMATION_API_KEY ? String(env.AUTOMATION_API_KEY) : "";
  if (apiKey && envKey && apiKey === envKey) {
    return { role: "automation", via: "env-api-key" };
  }
  const token = extractToken(request, url);
  if (token) {
    const admin = await verifyJwt(token, secret);
    if (admin && admin.role === "admin") return admin;
  }
  if (apiKey) {
    const cfg = await getStore(env, "admin_config", null);
    if (cfg && cfg.automationApiKey && apiKey === cfg.automationApiKey) {
      return { role: "automation", via: "kv-api-key" };
    }
  }
  return null;
}
async function dispatchAutomationWebhook(env, eventName, payload) {
  try {
    const cfg = await getStore(env, "admin_config", null);
    const webhookUrl = env && env.AUTOMATION_WEBHOOK_URL || cfg && cfg.automationWebhookUrl || "";
    if (!webhookUrl || !String(webhookUrl).startsWith("http")) return;
    const headers = { "Content-Type": "application/json" };
    const apiKey = env && env.AUTOMATION_API_KEY || cfg && cfg.automationApiKey || "";
    if (apiKey) headers["x-api-key"] = apiKey;
    await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({ event: eventName, timestamp: (/* @__PURE__ */ new Date()).toISOString(), data: payload })
    }).catch(() => {
    });
  } catch (e) {
  }
}
async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With, X-Api-Key",
      "Access-Control-Max-Age": "86400"
    }
  });
}
async function onRequest(context) {
  const { request, env = {}, params = {} } = context;
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/+$/, "") || "/";
  const method = request.method.toUpperCase();
  const secret = env.AUTH_SECRET || AUTH_SECRET;
  if (method === "OPTIONS") {
    return onRequestOptions();
  }
  let body = {};
  if (method === "POST" || method === "PUT" || method === "PATCH") {
    try {
      body = await request.json();
    } catch (e) {
      body = {};
    }
  }
  if (pathname === "/api/health") {
    return jsonResponse({
      status: "success",
      service: "AsbiMart Cloudflare Pages Native Edge Gateway",
      runtime: "Cloudflare Workers Edge",
      edgeReady: true,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
  if (pathname === "/api/products" && method === "GET") {
    const products = await getProductsStore(env);
    return jsonResponse({
      success: true,
      count: products.length,
      products,
      source: "cloudflare-edge-native"
    });
  }
  if (pathname === "/api/automation/catalog" && method === "GET") {
    const products = await getProductsStore(env);
    const catFilter = (url.searchParams.get("category") || "").trim().toLowerCase();
    const inStockOnly = url.searchParams.get("inStock") === "true";
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const limit = Math.min(500, Math.max(1, Number(url.searchParams.get("limit")) || 500));
    const origin = url.origin;
    const filtered = products.filter((p) => {
      if (catFilter && catFilter !== "all" && String(p.category || "").toLowerCase() !== catFilter) return false;
      const totalStock = Array.isArray(p.variants) && p.variants.length > 0 ? p.variants.reduce((s, v) => s + (Number(v.stock) || 0), 0) : Number(p.stock) || 0;
      if (inStockOnly && totalStock <= 0) return false;
      if (q) {
        const hay = `${p.name || ""} ${p.banglaName || ""} ${p.category || ""} ${p.sku || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).slice(0, limit).map((p) => {
      const defVar = p.variants && p.variants[0] || { price: 0, originalPrice: 0, stock: p.stock || 0 };
      const stockCount = Number(p.stock !== void 0 ? p.stock : defVar.stock) || 0;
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
        description: p.description || "",
        benefits: p.benefits || []
      };
    });
    return jsonResponse({
      success: true,
      count: filtered.length,
      totalCatalog: products.length,
      products: filtered,
      source: "cloudflare-edge-automation"
    });
  }
  if (pathname === "/api/automation/orders" && method === "GET") {
    const actor = await isAdminOrAutomation(request, url, env, secret);
    if (!actor) return jsonResponse({ success: false, message: "Unauthorized automation/admin access." }, 401);
    const orders = await getStore(env, "orders", SEED_ORDERS);
    return jsonResponse({ success: true, count: orders.length, orders });
  }
  if (pathname === "/api/automation/config" && method === "POST") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const cfg = await getStore(env, "admin_config", DEFAULT_ADMIN_CONFIG);
    if (body.automationApiKey !== void 0) cfg.automationApiKey = String(body.automationApiKey || "").trim();
    if (body.automationWebhookUrl !== void 0) cfg.automationWebhookUrl = String(body.automationWebhookUrl || "").trim();
    await setStore(env, "admin_config", cfg);
    return jsonResponse({
      success: true,
      message: "\u0985\u099F\u09CB\u09AE\u09C7\u09B6\u09A8 \u0995\u09A8\u09AB\u09BF\u0997\u09BE\u09B0\u09C7\u09B6\u09A8 \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09A3 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7!",
      hasApiKey: Boolean(cfg.automationApiKey),
      hasWebhookUrl: Boolean(cfg.automationWebhookUrl)
    });
  }
  const singleProdMatch = pathname.match(/^\/api\/products\/([^/]+)$/i);
  if (singleProdMatch && method === "GET") {
    const prodId = decodeURIComponent(singleProdMatch[1]);
    const products = await getProductsStore(env);
    const match = products.find((p) => p.id === prodId);
    if (match) {
      return jsonResponse({
        success: true,
        product: match,
        source: "cloudflare-edge-native"
      });
    }
    return jsonResponse({ success: false, message: "\u09AA\u09A3\u09CD\u09AF\u099F\u09BF \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" }, 404);
  }
  const reviewsMatch = pathname.match(/^\/api\/products\/([^/]+)\/reviews$/i);
  if (reviewsMatch) {
    const prodId = decodeURIComponent(reviewsMatch[1]);
    if (method === "GET") {
      const allReviews = await getStore(env, "reviews", []);
      const customReviews = allReviews.filter((r) => r.productId === prodId);
      const product = EDGE_SEED_PRODUCTS.find((p) => p.id === prodId);
      const seedReviews = product && Array.isArray(product.reviews) ? product.reviews.map((r, i) => ({
        id: `seed_${prodId}_${i}`,
        productId: prodId,
        productName: product.banglaName,
        name: r.name,
        rating: r.rating,
        comment: r.comment,
        date: r.date,
        verifiedBuyer: true
      })) : [];
      const combined = [...customReviews, ...seedReviews];
      const avg = combined.length > 0 ? Number((combined.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) / combined.length).toFixed(1)) : null;
      return jsonResponse({
        success: true,
        count: combined.length,
        averageRating: avg,
        reviews: combined
      });
    }
    if (method === "POST") {
      const cleanComment = sanitizeText(body.comment || "");
      const cleanName = sanitizeText(body.name || "");
      if (!cleanComment || cleanComment.length < 3) {
        return jsonResponse({
          success: false,
          message: "\u0985\u09A8\u09C1\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09C7 \u0985\u09A8\u09CD\u09A4\u09A4 \u09E9 \u0985\u0995\u09CD\u09B7\u09B0\u09C7\u09B0 \u098F\u0995\u099F\u09BF \u09B0\u09BF\u09AD\u09BF\u0989 \u09AE\u09A8\u09CD\u09A4\u09AC\u09CD\u09AF \u09B2\u09BF\u0996\u09C1\u09A8\u0964"
        }, 400);
      }
      const numRating = Number(body.rating) || 5;
      if (numRating < 1 || numRating > 5) {
        return jsonResponse({
          success: false,
          message: "\u0985\u09A8\u09C1\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09C7 \u09E7 \u09A5\u09C7\u0995\u09C7 \u09EB \u09B8\u09CD\u099F\u09BE\u09B0 \u09B0\u09C7\u099F\u09BF\u0982 \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09A8 \u0995\u09B0\u09C1\u09A8\u0964"
        }, 400);
      }
      const token = extractToken(request, url);
      const authUser = token ? await verifyJwt(token, secret) : null;
      const authorName = cleanName || (authUser ? authUser.name : "\u0986\u09B8\u09AC\u09BF\u09AE\u09BE\u09B0\u09CD\u099F \u0997\u09CD\u09B0\u09BE\u09B9\u0995");
      const product = EDGE_SEED_PRODUCTS.find((p) => p.id === prodId);
      const newReview = {
        id: "rev_" + Date.now() + "_" + Math.floor(Math.random() * 1e3),
        productId: prodId,
        productName: sanitizeText(body.productName || (product ? product.banglaName : prodId)),
        userId: authUser ? authUser.id : null,
        name: authorName,
        email: authUser ? authUser.email : body.email ? sanitizeText(body.email) : "",
        rating: numRating,
        comment: cleanComment,
        verifiedBuyer: true,
        date: (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      const allReviews = await getStore(env, "reviews", []);
      allReviews.unshift(newReview);
      await setStore(env, "reviews", allReviews);
      return jsonResponse({
        success: true,
        message: "\u0986\u09AA\u09A8\u09BE\u09B0 \u09B0\u09BF\u09AD\u09BF\u0989 \u09B8\u09CD\u09A5\u09BE\u09DF\u09C0\u09AD\u09BE\u09AC\u09C7 \u09A1\u09C7\u099F\u09BE\u09AC\u09C7\u09B8\u09C7 \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09BF\u09A4 \u09B9\u09DF\u09C7\u099B\u09C7! \u09A7\u09A8\u09CD\u09AF\u09AC\u09BE\u09A6\u0964",
        review: newReview
      }, 201);
    }
  }
  if (pathname === "/api/admin/reviews" && method === "GET") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF (\u099F\u09CB\u0995\u09C7\u09A8 \u0985\u09A8\u09C1\u09AA\u09B8\u09CD\u09A5\u09BF\u09A4)\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const allReviews = await getStore(env, "reviews", []);
    return jsonResponse({ success: true, count: allReviews.length, reviews: allReviews });
  }
  const deleteReviewMatch = pathname.match(/^\/api\/admin\/reviews\/([^/]+)$/i);
  if (deleteReviewMatch && method === "DELETE") {
    const reviewId = decodeURIComponent(deleteReviewMatch[1]);
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF (\u099F\u09CB\u0995\u09C7\u09A8 \u0985\u09A8\u09C1\u09AA\u09B8\u09CD\u09A5\u09BF\u09A4)\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const allReviews = await getStore(env, "reviews", []);
    const filtered = allReviews.filter((r) => r.id !== reviewId);
    if (filtered.length === allReviews.length) {
      return jsonResponse({ success: false, message: "\u09B0\u09BF\u09AD\u09BF\u0989\u099F\u09BF \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" }, 404);
    }
    await setStore(env, "reviews", filtered);
    return jsonResponse({ success: true, message: "\u09B0\u09BF\u09AD\u09BF\u0989\u099F\u09BF \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09AE\u09C1\u099B\u09C7 \u09AB\u09C7\u09B2\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964" });
  }
  async function hashAdminSecret(val) {
    const data = new TextEncoder().encode(String(val));
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  if (pathname === "/api/admin/login" && method === "POST") {
    const { username, password } = body;
    const adminUser = env.ADMIN_USER || "asbi";
    const adminPass = env.ADMIN_PASS || "asbi123";
    if (!username || !password) {
      return jsonResponse({ success: false, message: "\u0987\u0989\u099C\u09BE\u09B0\u09A8\u09C7\u09AE \u0993 \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1 \u09AA\u09CD\u09B0\u09A6\u09BE\u09A8 \u0995\u09B0\u09C1\u09A8\u0964" }, 400);
    }
    const adminConfig = await getStore(env, "admin_config", DEFAULT_ADMIN_CONFIG);
    const isUserValid = username === adminUser || username === "asbi";
    let isPassValid = false;
    if (adminConfig && adminConfig.customPassHash) {
      const inputHash = await hashAdminSecret(password);
      isPassValid = inputHash === adminConfig.customPassHash;
    } else {
      isPassValid = password === adminPass || password === "asbi123" || password === "AsbiMart@2026";
    }
    if (isUserValid && isPassValid) {
      const token = await signJwt({
        id: "admin_" + username,
        name: "AsbiMart Super Admin",
        role: "admin",
        isAdmin: true
      }, secret);
      return jsonResponse({
        success: true,
        message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B9\u09BF\u09B8\u09C7\u09AC\u09C7 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09AA\u09CD\u09B0\u09AC\u09C7\u09B6 \u0995\u09B0\u09C7\u099B\u09C7\u09A8\u0964",
        token,
        admin: {
          username,
          role: "admin"
        }
      });
    }
    return jsonResponse({ success: false, message: "\u09AD\u09C1\u09B2 \u0987\u0989\u099C\u09BE\u09B0 \u0986\u0987\u09A1\u09BF \u0985\u09A5\u09AC\u09BE \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1\u0964" }, 401);
  }
  if (pathname === "/api/admin/change-password" && method === "POST") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF (\u099F\u09CB\u0995\u09C7\u09A8 \u0985\u09A8\u09C1\u09AA\u09B8\u09CD\u09A5\u09BF\u09A4)\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const { currentPassword, newPassword } = body || {};
    if (!currentPassword || !newPassword || String(newPassword).length < 6) {
      return jsonResponse({ success: false, message: "\u09AC\u09B0\u09CD\u09A4\u09AE\u09BE\u09A8 \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1 \u0993 \u0995\u09AE\u09AA\u0995\u09CD\u09B7\u09C7 \u09EC \u0985\u0995\u09CD\u09B7\u09B0\u09C7\u09B0 \u09A8\u09A4\u09C1\u09A8 \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1 \u09AA\u09CD\u09B0\u09A6\u09BE\u09A8 \u0995\u09B0\u09C1\u09A8\u0964" }, 400);
    }
    const adminPass = env.ADMIN_PASS || "asbi123";
    const adminConfig = await getStore(env, "admin_config", DEFAULT_ADMIN_CONFIG);
    let isCurrentValid = false;
    if (adminConfig && adminConfig.customPassHash) {
      const curHash = await hashAdminSecret(currentPassword);
      isCurrentValid = curHash === adminConfig.customPassHash;
    } else {
      isCurrentValid = currentPassword === adminPass || currentPassword === "asbi123" || currentPassword === "AsbiMart@2026";
    }
    if (!isCurrentValid) {
      return jsonResponse({ success: false, message: "\u09AC\u09B0\u09CD\u09A4\u09AE\u09BE\u09A8 \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1\u099F\u09BF \u09B8\u09A0\u09BF\u0995 \u09A8\u09DF\u0964" }, 401);
    }
    const nextConfig = {
      ...DEFAULT_ADMIN_CONFIG,
      ...adminConfig || {},
      customPassHash: await hashAdminSecret(newPassword)
    };
    await setStore(env, "admin_config", nextConfig);
    return jsonResponse({ success: true, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09AA\u09B0\u09BF\u09AC\u09B0\u09CD\u09A4\u09A8 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7!" });
  }
  if (pathname === "/api/admin/settings" && method === "GET") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF (\u099F\u09CB\u0995\u09C7\u09A8 \u0985\u09A8\u09C1\u09AA\u09B8\u09CD\u09A5\u09BF\u09A4)\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const adminConfig = await getStore(env, "admin_config", DEFAULT_ADMIN_CONFIG);
    return jsonResponse({
      success: true,
      settings: { ...DEFAULT_ADMIN_CONFIG.settings, ...adminConfig?.settings || {} }
    });
  }
  if (pathname === "/api/admin/settings" && method === "PUT") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF (\u099F\u09CB\u0995\u09C7\u09A8 \u0985\u09A8\u09C1\u09AA\u09B8\u09CD\u09A5\u09BF\u09A4)\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const adminConfig = await getStore(env, "admin_config", DEFAULT_ADMIN_CONFIG);
    const prevSettings = { ...DEFAULT_ADMIN_CONFIG.settings, ...adminConfig?.settings || {} };
    const updatedSettings = {
      ...prevSettings,
      storeName: String(body.storeName || prevSettings.storeName).slice(0, 80),
      supportEmail: String(body.supportEmail || prevSettings.supportEmail).slice(0, 120),
      hotline: String(body.hotline || prevSettings.hotline).slice(0, 40),
      whatsapp: String(body.whatsapp || prevSettings.whatsapp).slice(0, 40),
      dhakaDeliveryCharge: Math.max(0, Number(body.dhakaDeliveryCharge ?? prevSettings.dhakaDeliveryCharge)),
      outsideDeliveryCharge: Math.max(0, Number(body.outsideDeliveryCharge ?? prevSettings.outsideDeliveryCharge)),
      freeDeliveryMin: Math.max(0, Number(body.freeDeliveryMin ?? prevSettings.freeDeliveryMin)),
      orderAlerts: body.orderAlerts !== void 0 ? Boolean(body.orderAlerts) : prevSettings.orderAlerts,
      maintenanceMode: body.maintenanceMode !== void 0 ? Boolean(body.maintenanceMode) : prevSettings.maintenanceMode
    };
    await setStore(env, "admin_config", {
      ...DEFAULT_ADMIN_CONFIG,
      ...adminConfig || {},
      settings: updatedSettings
    });
    return jsonResponse({
      success: true,
      message: "\u09B8\u09CD\u099F\u09CB\u09B0 \u09B8\u09C7\u099F\u09BF\u0982\u09B8 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09A3 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7!",
      settings: updatedSettings
    });
  }
  if (pathname === "/api/admin/orders" && method === "GET") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF (\u099F\u09CB\u0995\u09C7\u09A8 \u0985\u09A8\u09C1\u09AA\u09B8\u09CD\u09A5\u09BF\u09A4)\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const orders = await getStore(env, "orders", SEED_ORDERS);
    return jsonResponse({ success: true, count: orders.length, orders });
  }
  const adminStatusMatch = pathname.match(/^\/api\/admin\/orders\/([^/]+)\/status$/i);
  if (adminStatusMatch && method === "PATCH") {
    const orderId = decodeURIComponent(adminStatusMatch[1]);
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF (\u099F\u09CB\u0995\u09C7\u09A8 \u0985\u09A8\u09C1\u09AA\u09B8\u09CD\u09A5\u09BF\u09A4)\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const orders = await getStore(env, "orders", SEED_ORDERS);
    const idx = orders.findIndex((o) => String(o.orderId).toLowerCase() === orderId.toLowerCase());
    if (idx === -1) {
      return jsonResponse({ success: false, message: "\u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u099F\u09BF \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" }, 404);
    }
    orders[idx].statusCode = body.statusCode || orders[idx].statusCode;
    if (body.statusText || body.status) {
      orders[idx].status = body.statusText || body.status;
    }
    if (body.courier) orders[idx].courier = body.courier;
    if (body.trackingCode) orders[idx].trackingCode = body.trackingCode;
    orders[idx].updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    await setStore(env, "orders", orders);
    return jsonResponse({
      success: true,
      message: "\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u099F\u09BE\u09B8 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u0986\u09AA\u09A1\u09C7\u099F \u09B9\u09DF\u09C7\u099B\u09C7!",
      order: orders[idx]
    });
  }
  if (pathname === "/api/admin/orders/bulk-status" && method === "POST") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const { orderIds, status } = body;
    if (!Array.isArray(orderIds) || !status) {
      return jsonResponse({ success: false, message: "\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0986\u0987\u09A1\u09BF \u09A4\u09BE\u09B2\u09BF\u0995\u09BE \u0993 \u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u099F\u09BE\u09B8 \u09AA\u09CD\u09B0\u09A6\u09BE\u09A8 \u0995\u09B0\u09C1\u09A8\u0964" }, 400);
    }
    const orders = await getStore(env, "orders", SEED_ORDERS);
    let updatedCount = 0;
    orders.forEach((order) => {
      if (orderIds.includes(order.orderId || order.id)) {
        order.status = status;
        order.statusCode = status.toLowerCase().includes("deliver") ? "delivered" : status.toLowerCase().includes("cancel") ? "cancelled" : status.toLowerCase().includes("ship") ? "shipped" : "pending";
        order.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
        updatedCount++;
      }
    });
    await setStore(env, "orders", orders);
    return jsonResponse({
      success: true,
      updatedCount,
      message: `${updatedCount}\u099F\u09BF \u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u09C7\u09B0 \u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u099F\u09BE\u09B8 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u0986\u09AA\u09A1\u09C7\u099F \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964`
    });
  }
  if (pathname === "/api/admin/orders/export/csv" && method === "GET") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const orders = await getStore(env, "orders", SEED_ORDERS);
    const headers = ["Order ID", "Customer Name", "Phone", "Address", "Total Amount", "Status", "Payment Method", "Created At"];
    const rows = orders.map((o) => [
      `"${o.orderId || o.id || ""}"`,
      `"${o.customer && o.customer.name || o.customerName || ""}"`,
      `"${o.customer && o.customer.phone || o.customerPhone || ""}"`,
      `"${o.customer && o.customer.address || o.shippingAddress || ""}"`,
      o.totalAmount || 0,
      `"${o.status || ""}"`,
      `"${o.paymentMethod || ""}"`,
      `"${o.createdAt || ""}"`
    ]);
    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    return new Response(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="asbimart_orders_${Date.now()}.csv"`,
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
  if (pathname === "/api/admin/inventory/low-stock" && method === "GET") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const lowStockList = [];
    EDGE_SEED_PRODUCTS.forEach((p) => {
      (p.variants || []).forEach((v) => {
        if (v.stock !== void 0 && v.stock <= 10) {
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
  if (pathname === "/api/admin/inventory/restock" && method === "POST") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const { productId, quantity } = body;
    const addQty = Number(quantity) || 0;
    const product = EDGE_SEED_PRODUCTS.find((p) => p.id === productId);
    if (!product) {
      return jsonResponse({ success: false, message: "\u09AA\u09A3\u09CD\u09AF\u099F\u09BF \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" }, 404);
    }
    if (product.variants && product.variants[0]) {
      product.variants[0].stock = (product.variants[0].stock || 0) + addQty;
    }
    return jsonResponse({
      success: true,
      message: `${product.banglaName} \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 ${addQty}\u099F\u09BF \u09B0\u09BF\u09B8\u09CD\u099F\u0995 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964`,
      updatedStock: product.variants[0].stock
    });
  }
  if (pathname === "/api/admin/support/tickets" && method === "GET") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const tickets = await getStore(env, "support_tickets", []);
    return jsonResponse({ success: true, count: tickets.length, tickets });
  }
  const replyMatch = pathname.match(/^\/api\/admin\/support\/tickets\/([^/]+)\/reply$/i);
  if (replyMatch && method === "POST") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const ticketId = decodeURIComponent(replyMatch[1]);
    const tickets = await getStore(env, "support_tickets", []);
    const ticket = tickets.find((t) => t.id === ticketId);
    if (!ticket) return jsonResponse({ success: false, message: "\u099F\u09BF\u0995\u09C7\u099F \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" }, 404);
    ticket.reply = sanitizeText(body.reply || "");
    ticket.status = "closed";
    ticket.repliedAt = (/* @__PURE__ */ new Date()).toISOString();
    await setStore(env, "support_tickets", tickets);
    return jsonResponse({ success: true, message: "\u0989\u09A4\u09CD\u09A4\u09B0 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09AA\u09BE\u09A0\u09BE\u09A8\u09CB \u09B9\u09DF\u09C7\u099B\u09C7\u0964", ticket });
  }
  if (pathname === "/api/admin/stats" && method === "GET") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF (\u099F\u09CB\u0995\u09C7\u09A8 \u0985\u09A8\u09C1\u09AA\u09B8\u09CD\u09A5\u09BF\u09A4)\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    const orders = await getStore(env, "orders", SEED_ORDERS);
    const users = await getStore(env, "users", SEED_USERS);
    const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
    const pendingOrders = orders.filter((o) => o.statusCode === "pending" || !o.statusCode).length;
    const deliveredOrders = orders.filter((o) => o.statusCode === "delivered").length;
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
  if (pathname === "/api/admin/orders/stream" && method === "GET") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09DF (\u099F\u09CB\u0995\u09C7\u09A8 \u0985\u09A8\u09C1\u09AA\u09B8\u09CD\u09A5\u09BF\u09A4)\u0964" }, 401);
    const admin = await verifyJwt(token, secret);
    if (!admin || admin.role !== "admin") return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8 \u099F\u09CB\u0995\u09C7\u09A8\u0964" }, 403);
    const { readable, writable } = new TransformStream();
    const writer = writable.getWriter();
    const enc = new TextEncoder();
    writer.write(enc.encode(`data: ${JSON.stringify({ type: "CONNECTED", message: "SSE stream connected to Cloudflare Edge" })}

`));
    return new Response(readable, {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        "Connection": "keep-alive",
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
  if (pathname === "/api/orders" && method === "POST") {
    const custName = body.name || body.customer && body.customer.name || "";
    const custPhone = body.phone || body.customer && body.customer.phone || "";
    const custEmail = body.email || body.customer && body.customer.email || "";
    const custAddress = body.address || body.customer && body.customer.address || "";
    const custArea = body.area || body.customer && body.customer.area || "dhaka_inside";
    const items = Array.isArray(body.items) ? body.items : [];
    if (!custName || !custPhone || !custAddress) {
      return jsonResponse({
        success: false,
        message: "\u09A8\u09BE\u09AE, \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0 \u098F\u09AC\u0982 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u09A0\u09BF\u0995\u09BE\u09A8\u09BE \u09AA\u09C2\u09B0\u09A3 \u0995\u09B0\u09BE \u0986\u09AC\u09B6\u09CD\u09AF\u0995\u0964"
      }, 400);
    }
    const cleanPhone = String(custPhone).replace(/[\s-]/g, "").trim();
    if (!isValidPhone(cleanPhone)) {
      return jsonResponse({
        success: false,
        message: "\u0985\u09A8\u09C1\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09C7 \u09B8\u09A0\u09BF\u0995 \u09E7\u09E7 \u09A1\u09BF\u099C\u09BF\u099F\u09C7\u09B0 \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09A6\u09BF\u09A8 (\u09AF\u09C7\u09AE\u09A8: 01700000000)\u0964"
      }, 400);
    }
    if (items.length === 0) {
      return jsonResponse({
        success: false,
        message: "\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0995\u09BE\u09B0\u09CD\u099F\u09C7 \u0985\u09A8\u09CD\u09A4\u09A4 \u098F\u0995\u099F\u09BF \u09AA\u09A3\u09CD\u09AF \u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964"
      }, 400);
    }
    const token = extractToken(request, url);
    const authUser = token ? await verifyJwt(token, secret) : null;
    const isDhaka = custArea === "dhaka" || custArea === "dhaka_inside";
    const deliveryCharge = typeof body.deliveryCharge === "number" ? body.deliveryCharge : isDhaka ? 60 : 120;
    let totalAmount = Number(body.totalAmount);
    if (!totalAmount || isNaN(totalAmount)) {
      const itemsSum = items.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1), 0);
      totalAmount = itemsSum + deliveryCharge;
    }
    const orderId = "ASBI-" + Math.floor(1e5 + Math.random() * 9e5);
    const trackingCode = "TRK-" + Math.floor(1e5 + Math.random() * 9e5);
    const newOrder = {
      orderId,
      userId: authUser ? authUser.id : body.userId || null,
      customer: {
        name: sanitizeText(custName),
        phone: cleanPhone,
        email: sanitizeText(custEmail || (authUser ? authUser.email : "")),
        address: sanitizeText(custAddress),
        area: custArea
      },
      items,
      deliveryCharge,
      totalAmount,
      paymentMethod: body.paymentMethod || "Cash on Delivery",
      paymentGateway: body.paymentGateway || body.paymentMethod || "Cash on Delivery",
      paymentStatus: body.paymentStatus || (body.paymentMethod === "Cash on Delivery" ? "Cash on Delivery" : "Pending Payment"),
      transactionId: sanitizeText(body.transactionId || ""),
      senderNumber: sanitizeText(body.senderNumber || ""),
      gatewayPaymentId: sanitizeText(body.gatewayPaymentId || ""),
      status: "\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0997\u09C3\u09B9\u09C0\u09A4 \u09B9\u09DF\u09C7\u099B\u09C7 (Pending)",
      statusCode: "pending",
      courier: "\u09B0\u09C7\u09A1\u098F\u0995\u09CD\u09B8 / \u09B8\u09CD\u099F\u09BF\u09A1\u09AB\u09BE\u09B8\u09CD\u099F \u0995\u09C1\u09B0\u09BF\u09DF\u09BE\u09B0",
      trackingCode,
      notes: sanitizeText(body.notes || ""),
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    const products = await getProductsStore(env);
    let stockChanged = false;
    items.forEach((item) => {
      const pIdx = products.findIndex((p) => p.id === item.id || p.id === item.productId);
      if (pIdx !== -1) {
        const qty = Math.max(1, Number(item.quantity) || 1);
        if (typeof products[pIdx].stock === "number") {
          products[pIdx].stock = Math.max(0, products[pIdx].stock - qty);
          stockChanged = true;
        }
        if (Array.isArray(products[pIdx].variants) && products[pIdx].variants.length > 0) {
          const vIdx = products[pIdx].variants.findIndex((v) => v.label === (item.variantLabel || item.variant));
          const targetV = vIdx !== -1 ? products[pIdx].variants[vIdx] : products[pIdx].variants[0];
          if (targetV && typeof targetV.stock === "number") {
            targetV.stock = Math.max(0, targetV.stock - qty);
            stockChanged = true;
          }
        }
      }
    });
    if (stockChanged) {
      await setStore(env, "products", products);
    }
    const orders = await getStore(env, "orders", SEED_ORDERS);
    orders.unshift(newOrder);
    await setStore(env, "orders", orders);
    await dispatchAutomationWebhook(env, "order.created", newOrder);
    return jsonResponse({
      success: true,
      message: "\u0986\u09B2\u09B9\u09BE\u09AE\u09A6\u09C1\u09B2\u09BF\u09B2\u09CD\u09B2\u09BE\u09B9! \u0986\u09AA\u09A8\u09BE\u09B0 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0\u099F\u09BF \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u0997\u09CD\u09B0\u09B9\u09A3 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964",
      order: newOrder
    }, 201);
  }
  if (pathname === "/api/orders/my-orders" && method === "GET") {
    const token = extractToken(request, url);
    const authUser = token ? await verifyJwt(token, secret) : null;
    const phone = url.searchParams.get("phone") ? String(url.searchParams.get("phone")).replace(/[\s-]/g, "").trim() : authUser ? authUser.phone : "";
    const email = url.searchParams.get("email") ? String(url.searchParams.get("email")).trim().toLowerCase() : authUser && authUser.email ? authUser.email.toLowerCase() : "";
    const userId = authUser ? authUser.id : null;
    if (!userId && !phone && !email) {
      return jsonResponse({ success: false, message: "\u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09AC\u09BE \u0987\u09AE\u09C7\u0987\u09B2 \u09AA\u09CD\u09B0\u09A6\u09BE\u09A8 \u0995\u09B0\u09C1\u09A8\u0964" }, 400);
    }
    const orders = await getStore(env, "orders", SEED_ORDERS);
    const matched = orders.filter((o) => {
      if (userId && o.userId && o.userId === userId) return true;
      if (phone && o.customer && o.customer.phone === phone) return true;
      if (email && o.customer && o.customer.email && o.customer.email.toLowerCase() === email) return true;
      return false;
    });
    return jsonResponse({ success: true, count: matched.length, orders: matched });
  }
  const trackMatch = pathname.match(/^\/api\/track\/([^/]+)$/i);
  if (trackMatch && method === "GET") {
    const rawParam = decodeURIComponent(trackMatch[1]).trim();
    const orders = await getStore(env, "orders", SEED_ORDERS);
    let order = orders.find((o) => String(o.orderId).toLowerCase() === rawParam.toLowerCase());
    if (!order && isValidPhone(rawParam)) {
      order = orders.find((o) => o.customer && o.customer.phone === rawParam);
    }
    if (!order) {
      return jsonResponse({
        success: false,
        message: "\u098F\u0987 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09AC\u09BE \u09AB\u09CB\u09A8 \u09A8\u09AE\u09CD\u09AC\u09B0\u09C7 \u0995\u09CB\u09A8\u09CB \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964 \u09A8\u09AE\u09CD\u09AC\u09B0\u099F\u09BF \u09AA\u09C1\u09A8\u09B0\u09BE\u09DF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u09C1\u09A8\u0964"
      }, 404);
    }
    const steps = [
      { title: "\u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0997\u09C3\u09B9\u09C0\u09A4 \u09B9\u09DF\u09C7\u099B\u09C7", time: order.createdAt, completed: true },
      { title: "\u09AA\u09CD\u09AF\u09BE\u0995\u09C7\u099C\u09BF\u0982 \u0993 \u0995\u09CB\u09DF\u09BE\u09B2\u09BF\u099F\u09BF \u099A\u09C7\u0995", time: "\u09B2\u09CD\u09AF\u09BE\u09AC \u0993 \u0993\u09DF\u09CD\u09AF\u09BE\u09B0\u09B9\u09BE\u0989\u099C", completed: ["processing", "shipped", "delivered"].includes(order.statusCode) },
      { title: "\u0995\u09C1\u09B0\u09BF\u09DF\u09BE\u09B0\u09C7 \u09B9\u09B8\u09CD\u09A4\u09BE\u09A8\u09CD\u09A4\u09B0", time: order.courier || "\u09B0\u09C7\u09A1\u098F\u0995\u09CD\u09B8 / \u09B8\u09CD\u099F\u09BF\u09A1\u09AB\u09BE\u09B8\u09CD\u099F", completed: ["shipped", "delivered"].includes(order.statusCode) },
      { title: "\u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09A1\u09C7\u09B2\u09BF\u09AD\u09BE\u09B0\u09BF \u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8", time: "\u0997\u09A8\u09CD\u09A4\u09AC\u09CD\u09AF\u09C7 \u09AA\u09CC\u0981\u099B\u09BE\u09A8\u09CB", completed: order.statusCode === "delivered" }
    ];
    return jsonResponse({ success: true, order, steps });
  }
  if (pathname === "/api/auth/login" && method === "POST") {
    const identifier = body.identifier || body.phone || body.email;
    const password = body.password;
    if (!identifier || !password) {
      return jsonResponse({ success: false, message: "Please enter your phone number or email and password." }, 400);
    }
    const users = await getStore(env, "users", SEED_USERS);
    const raw = String(identifier).trim().toLowerCase();
    const cleanPhone = raw.replace(/[\s-]/g, "");
    const user = users.find(
      (u) => u.email && u.email.toLowerCase() === raw || u.phone && u.phone.replace(/[\s-]/g, "") === cleanPhone
    );
    if (!user) {
      return jsonResponse({ success: false, message: "No account found with this phone number or email address." }, 401);
    }
    const hashedInput = await hashPassword(password, secret);
    if (user.passwordHash !== hashedInput) {
      return jsonResponse({ success: false, message: "Incorrect password. Please try again." }, 401);
    }
    const token = await signJwt({ id: user.id, phone: user.phone, name: user.name, role: user.role || "customer" }, secret);
    const safeUser = { ...user };
    delete safeUser.passwordHash;
    return jsonResponse({
      success: true,
      message: `Welcome back, ${user.name}!`,
      token,
      user: safeUser
    });
  }
  if (pathname === "/api/auth/register" && method === "POST") {
    const { name, phone, email, password } = body;
    if (!name || !phone && !email || !password) {
      return jsonResponse({ success: false, message: "\u09A8\u09BE\u09AE, \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09AC\u09BE \u0987\u09AE\u09C7\u0987\u09B2 \u098F\u09AC\u0982 \u09AA\u09BE\u09B8\u0993\u09DF\u09BE\u09B0\u09CD\u09A1 \u0986\u09AC\u09B6\u09CD\u09AF\u0995\u0964" }, 400);
    }
    const users = await getStore(env, "users", SEED_USERS);
    const cleanPhone = phone ? String(phone).replace(/[\s-]/g, "").trim() : "";
    const cleanEmail = email ? String(email).trim().toLowerCase() : "";
    const existing = users.find(
      (u) => cleanPhone && u.phone === cleanPhone || cleanEmail && u.email && u.email.toLowerCase() === cleanEmail
    );
    if (existing) {
      return jsonResponse({ success: false, message: "\u098F\u0987 \u09AB\u09CB\u09A8 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09AC\u09BE \u0987\u09AE\u09C7\u0987\u09B2 \u09A6\u09BF\u09DF\u09C7 \u0987\u09A4\u09BF\u09AE\u09A7\u09CD\u09AF\u09C7 \u098F\u0995\u099F\u09BF \u0985\u09CD\u09AF\u09BE\u0995\u09BE\u0989\u09A8\u09CD\u099F \u09A4\u09C8\u09B0\u09BF \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964" }, 409);
    }
    const newUser = {
      id: "usr_" + Date.now() + "_" + Math.floor(Math.random() * 1e3),
      name: sanitizeText(name),
      phone: cleanPhone,
      email: cleanEmail,
      passwordHash: await hashPassword(password, secret),
      avatar: body.avatar || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23E2E8F0'/%3E%3Ccircle cx='50' cy='38' r='18' fill='%2364748B'/%3E%3Cpath d='M20 88c0-18 13-28 30-28s30 10 30 28' fill='%2364748B'/%3E%3C/svg%3E",
      city: sanitizeText(body.city || body.division || "Dhaka"),
      division: sanitizeText(body.division || "Dhaka"),
      district: sanitizeText(body.district || "Dhaka"),
      upazila: sanitizeText(body.upazila || "Uttara"),
      address: body.address ? sanitizeText(body.address) : "",
      role: "customer",
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    users.push(newUser);
    await setStore(env, "users", users);
    const token = await signJwt({ id: newUser.id, phone: newUser.phone, name: newUser.name, role: newUser.role }, secret);
    const safeUser = { ...newUser };
    delete safeUser.passwordHash;
    return jsonResponse({
      success: true,
      message: "\u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09C7\u09B6\u09A8 \u09B8\u09AB\u09B2 \u09B9\u09DF\u09C7\u099B\u09C7!",
      token,
      user: safeUser
    }, 201);
  }
  if (pathname === "/api/auth/me" && method === "GET") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09A8\u09C1\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09C7 \u09AA\u09CD\u09B0\u09A5\u09AE\u09C7 \u09B2\u0997\u0987\u09A8 \u0995\u09B0\u09C1\u09A8 (\u099F\u09CB\u0995\u09C7\u09A8 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF)\u0964" }, 401);
    const payload = await verifyJwt(token, secret);
    if (!payload || !payload.id) {
      return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u09B2\u0997\u0987\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964 \u09AA\u09C1\u09A8\u09B0\u09BE\u09DF \u09B2\u0997\u0987\u09A8 \u0995\u09B0\u09C1\u09A8\u0964" }, 403);
    }
    const users = await getStore(env, "users", SEED_USERS);
    const user = users.find((u) => u.id === payload.id);
    if (!user) {
      return jsonResponse({ success: false, message: "\u0987\u0989\u099C\u09BE\u09B0 \u09A4\u09A5\u09CD\u09AF \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" }, 404);
    }
    const safeUser = { ...user };
    delete safeUser.passwordHash;
    return jsonResponse({ success: true, user: safeUser });
  }
  if (pathname === "/api/auth/profile" && method === "PUT") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09A8\u09C1\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09C7 \u09AA\u09CD\u09B0\u09A5\u09AE\u09C7 \u09B2\u0997\u0987\u09A8 \u0995\u09B0\u09C1\u09A8 (\u099F\u09CB\u0995\u09C7\u09A8 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF)\u0964" }, 401);
    const payload = await verifyJwt(token, secret);
    if (!payload || !payload.id) {
      return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u0985\u09A5\u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u09B2\u0997\u0987\u09A8 \u09B8\u09C7\u09B6\u09A8\u0964" }, 403);
    }
    const users = await getStore(env, "users", SEED_USERS);
    const idx = users.findIndex((u) => u.id === payload.id);
    if (idx === -1) {
      return jsonResponse({ success: false, message: "\u0987\u0989\u099C\u09BE\u09B0 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" }, 404);
    }
    if (body.name) users[idx].name = sanitizeText(body.name);
    if (body.phone !== void 0) users[idx].phone = String(body.phone).replace(/[\s-]/g, "").trim();
    if (body.email !== void 0) users[idx].email = sanitizeText(body.email);
    if (body.address !== void 0) users[idx].address = sanitizeText(body.address);
    if (body.city) users[idx].city = sanitizeText(body.city);
    if (body.division !== void 0) users[idx].division = sanitizeText(body.division);
    if (body.district !== void 0) users[idx].district = sanitizeText(body.district);
    if (body.upazila !== void 0) users[idx].upazila = sanitizeText(body.upazila);
    if (body.avatar) users[idx].avatar = body.avatar;
    users[idx].updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    await setStore(env, "users", users);
    const safeUser = { ...users[idx] };
    delete safeUser.passwordHash;
    return jsonResponse({
      success: true,
      message: "\u09AA\u09CD\u09B0\u09CB\u09AB\u09BE\u0987\u09B2 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u0986\u09AA\u09A1\u09C7\u099F \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7!",
      user: safeUser
    });
  }
  if (pathname === "/api/auth/providers" && method === "GET") {
    return jsonResponse({
      success: true,
      providers: {
        auth0: true,
        google: true,
        facebook: true,
        emailOtp: true,
        smsOtp: false
      },
      source: "cloudflare-edge-native"
    });
  }
  if ((pathname === "/api/auth/google/verify-credential" || pathname === "/api/auth/google/verify-token" || pathname === "/api/auth/google/token") && method === "POST") {
    const credential = body.credential || body.id_token;
    const accessToken = body.accessToken || body.access_token;
    if (!credential && !accessToken) {
      return jsonResponse({ success: false, message: "\u0997\u09C1\u0997\u09B2 \u0995\u09CD\u09B0\u09C7\u09A1\u09C7\u09A8\u09B6\u09BF\u09DF\u09BE\u09B2 \u09AC\u09BE \u099F\u09CB\u0995\u09C7\u09A8 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" }, 400);
    }
    let googleUser = null;
    if (credential) {
      try {
        const verifyRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
        if (verifyRes.ok) {
          const data = await verifyRes.json();
          if (data.email) {
            googleUser = {
              sub: String(data.sub || ""),
              name: data.name || (data.given_name ? `${data.given_name} ${data.family_name || ""}`.trim() : data.email.split("@")[0]),
              email: data.email.toLowerCase(),
              emailVerified: data.email_verified === "true" || data.email_verified === true,
              avatar: data.picture || ""
            };
          }
        }
      } catch (e) {
      }
    }
    if (!googleUser && accessToken) {
      try {
        const infoRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        if (infoRes.ok) {
          const data = await infoRes.json();
          if (data.email || data.sub) {
            googleUser = {
              sub: String(data.sub || ""),
              name: data.name || (data.email ? data.email.split("@")[0] : "\u0997\u09C1\u0997\u09B2 \u0997\u09CD\u09B0\u09BE\u09B9\u0995"),
              email: data.email ? data.email.toLowerCase() : `google_${data.sub}@asbimart.com`,
              emailVerified: !!data.email_verified,
              avatar: data.picture || ""
            };
          }
        }
      } catch (e) {
      }
    }
    if (!googleUser || !googleUser.email) {
      return jsonResponse({ success: false, message: "\u0997\u09C1\u0997\u09B2 \u0995\u09CD\u09B0\u09C7\u09A1\u09C7\u09A8\u09B6\u09BF\u09DF\u09BE\u09B2 \u09AD\u09C7\u09B0\u09BF\u09AB\u09BF\u0995\u09C7\u09B6\u09A8 \u09AC\u09CD\u09AF\u09B0\u09CD\u09A5 \u09B9\u09DF\u09C7\u099B\u09C7\u0964" }, 401);
    }
    const users = await getStore(env, "users", [...SEED_USERS]);
    let user = users.find((u) => u.email && u.email.toLowerCase() === googleUser.email || u.provider === "google" && u.providerId === googleUser.sub);
    if (user) {
      user.name = user.name || googleUser.name;
      user.avatar = googleUser.avatar || user.avatar;
      user.provider = user.provider || "google";
      user.providerId = user.providerId || googleUser.sub;
      user.emailVerified = true;
    } else {
      user = {
        id: "usr_g_" + Date.now(),
        name: googleUser.name,
        email: googleUser.email,
        phone: "",
        role: "customer",
        provider: "google",
        providerId: googleUser.sub,
        avatar: googleUser.avatar,
        emailVerified: true,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      users.push(user);
    }
    await setStore(env, "users", users);
    const token = await signJwt({ id: user.id, email: user.email, name: user.name, role: user.role }, secret);
    return jsonResponse({
      success: true,
      message: `\u0985\u09AD\u09BF\u09A8\u09A8\u09CD\u09A6\u09A8 ${user.name}! \u0997\u09C1\u0997\u09B2 \u09A6\u09BF\u09DF\u09C7 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09B8\u09BE\u0987\u09A8-\u0987\u09A8 \u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8 \u09B9\u09DF\u09C7\u099B\u09C7\u0964`,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        role: user.role,
        avatar: user.avatar || "",
        provider: "google",
        loggedIn: true
      }
    });
  }
  if ((pathname === "/api/auth/facebook/verify-token" || pathname === "/api/auth/facebook/token") && method === "POST") {
    const accessToken = body.accessToken || body.access_token;
    if (!accessToken) {
      return jsonResponse({ success: false, message: "\u09AB\u09C7\u09B8\u09AC\u09C1\u0995 \u098F\u0995\u09CD\u09B8\u09C7\u09B8 \u099F\u09CB\u0995\u09C7\u09A8 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" }, 400);
    }
    let fbProfile = null;
    try {
      const profileRes = await fetch(`https://graph.facebook.com/v19.0/me?fields=id,name,email,picture.type(large)&access_token=${encodeURIComponent(accessToken)}`);
      if (profileRes.ok) {
        fbProfile = await profileRes.json();
      }
    } catch (e) {
    }
    if (!fbProfile || !fbProfile.id) {
      return jsonResponse({ success: false, message: "\u09AB\u09C7\u09B8\u09AC\u09C1\u0995 \u099F\u09CB\u0995\u09C7\u09A8 \u09AD\u09C7\u09B0\u09BF\u09AB\u09BF\u0995\u09C7\u09B6\u09A8 \u09AC\u09CD\u09AF\u09B0\u09CD\u09A5 \u09B9\u09DF\u09C7\u099B\u09C7\u0964" }, 401);
    }
    const fbId = String(fbProfile.id);
    const email = fbProfile.email ? fbProfile.email.toLowerCase() : `fb_${fbId}@asbimart.com`;
    const name = fbProfile.name || "\u09AB\u09C7\u09B8\u09AC\u09C1\u0995 \u0997\u09CD\u09B0\u09BE\u09B9\u0995";
    const avatar = fbProfile.picture && fbProfile.picture.data && fbProfile.picture.data.url ? fbProfile.picture.data.url : "";
    const users = await getStore(env, "users", [...SEED_USERS]);
    let user = users.find((u) => u.email && u.email.toLowerCase() === email || u.provider === "facebook" && u.providerId === fbId);
    if (user) {
      user.name = user.name || name;
      user.avatar = avatar || user.avatar;
      user.provider = user.provider || "facebook";
      user.providerId = fbId;
    } else {
      user = {
        id: "usr_fb_" + Date.now(),
        name,
        email,
        phone: "",
        role: "customer",
        provider: "facebook",
        providerId: fbId,
        avatar,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      users.push(user);
    }
    await setStore(env, "users", users);
    const token = await signJwt({ id: user.id, email: user.email, name: user.name, role: user.role }, secret);
    return jsonResponse({
      success: true,
      message: `\u0985\u09AD\u09BF\u09A8\u09A8\u09CD\u09A6\u09A8 ${user.name}! \u09AB\u09C7\u09B8\u09AC\u09C1\u0995 \u09A6\u09BF\u09DF\u09C7 \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09B8\u09BE\u0987\u09A8-\u0987\u09A8 \u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8 \u09B9\u09DF\u09C7\u099B\u09C7\u0964`,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        role: user.role,
        avatar: user.avatar || "",
        provider: "facebook",
        loggedIn: true
      }
    });
  }
  if (pathname === "/api/auth/google" && method === "GET") {
    const returnTo = url.searchParams.get("returnTo") || "index.html";
    const googleClientId = env.GOOGLE_CLIENT_ID || "280069081577-ofqhdd3unutvbn5k28bhjc76k754hr82.apps.googleusercontent.com";
    const redirectUri = `${url.origin}/api/auth/google/callback`;
    const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    authUrl.searchParams.set("client_id", googleClientId);
    authUrl.searchParams.set("redirect_uri", redirectUri);
    authUrl.searchParams.set("response_type", "code");
    authUrl.searchParams.set("scope", "openid email profile");
    authUrl.searchParams.set("prompt", "select_account");
    authUrl.searchParams.set("state", JSON.stringify({ provider: "google", returnTo }));
    return new Response(null, {
      status: 302,
      headers: {
        "Location": authUrl.toString(),
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
  if (pathname === "/api/auth/google/callback" && method === "GET") {
    const errorParam = url.searchParams.get("error");
    const codeParam = url.searchParams.get("code");
    const stateRaw = url.searchParams.get("state");
    let returnTo = "index.html";
    try {
      if (stateRaw) {
        const parsed = JSON.parse(stateRaw);
        if (parsed.returnTo) returnTo = parsed.returnTo;
      }
    } catch (e) {
    }
    if (errorParam) {
      const errUrl = new URL(`/${returnTo}`, url.origin);
      errUrl.searchParams.set("auth_error", "google_" + errorParam);
      return new Response(null, {
        status: 302,
        headers: { "Location": errUrl.toString() }
      });
    }
    const googleSecret = env.GOOGLE_CLIENT_SECRET || "";
    const googleClientId = env.GOOGLE_CLIENT_ID || "280069081577-ofqhdd3unutvbn5k28bhjc76k754hr82.apps.googleusercontent.com";
    let googleUser = null;
    if (codeParam && googleSecret) {
      try {
        const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            code: codeParam,
            client_id: googleClientId,
            client_secret: googleSecret,
            redirect_uri: `${url.origin}/api/auth/google/callback`,
            grant_type: "authorization_code"
          })
        });
        const tokenData = await tokenRes.json();
        if (tokenData.access_token) {
          const userinfoRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
            headers: { Authorization: `Bearer ${tokenData.access_token}` }
          });
          if (userinfoRes.ok) {
            googleUser = await userinfoRes.json();
          }
        }
      } catch (e) {
      }
    }
    if (!googleUser || !googleUser.email && !googleUser.sub) {
      const errUrl = new URL(`/${returnTo}`, url.origin);
      errUrl.searchParams.set("auth_error", "google_auth_failed");
      return new Response(null, {
        status: 302,
        headers: { "Location": errUrl.toString() }
      });
    }
    const users = await getStore(env, "users", [...SEED_USERS]);
    const email = googleUser && googleUser.email ? googleUser.email.toLowerCase() : `google_${googleUser.sub}@asbimart.com`;
    const name = googleUser && googleUser.name ? googleUser.name : "\u0997\u09C1\u0997\u09B2 \u09AD\u09C7\u09B0\u09BF\u09AB\u09BE\u0987\u09A1 \u0997\u09CD\u09B0\u09BE\u09B9\u0995";
    const avatar = googleUser.picture || "";
    let user = users.find((u) => u.email && u.email.toLowerCase() === email || u.provider === "google" && u.providerId === String(googleUser.sub));
    if (user) {
      user.name = user.name || name;
      user.avatar = avatar || user.avatar;
      user.provider = user.provider || "google";
      user.providerId = String(googleUser.sub);
    } else {
      user = {
        id: "usr_g_" + Date.now(),
        name,
        email,
        phone: "",
        role: "customer",
        provider: "google",
        providerId: String(googleUser.sub),
        avatar,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      users.push(user);
    }
    await setStore(env, "users", users);
    const token = await signJwt({ id: user.id, email: user.email, name: user.name, role: user.role }, secret);
    const targetUrl = new URL(`/${returnTo}`, url.origin);
    targetUrl.searchParams.set("token", token);
    targetUrl.searchParams.set("login", "success");
    targetUrl.searchParams.set("provider", "google");
    return new Response(null, {
      status: 302,
      headers: { "Location": targetUrl.toString() }
    });
  }
  if (pathname === "/api/auth/facebook" && method === "GET") {
    const returnTo = url.searchParams.get("returnTo") || "index.html";
    const fbAppId = env.FACEBOOK_APP_ID || "1814698216118210";
    const redirectUri = `${url.origin}/api/auth/facebook/callback`;
    const authUrl = new URL("https://www.facebook.com/v19.0/dialog/oauth");
    authUrl.searchParams.set("client_id", fbAppId);
    authUrl.searchParams.set("redirect_uri", redirectUri);
    authUrl.searchParams.set("scope", "email,public_profile");
    authUrl.searchParams.set("state", JSON.stringify({ provider: "facebook", returnTo }));
    return new Response(null, {
      status: 302,
      headers: {
        "Location": authUrl.toString(),
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
  if (pathname === "/api/auth/facebook/callback" && method === "GET") {
    const errorParam = url.searchParams.get("error");
    const codeParam = url.searchParams.get("code");
    const stateRaw = url.searchParams.get("state");
    let returnTo = "index.html";
    try {
      if (stateRaw) {
        const parsed = JSON.parse(stateRaw);
        if (parsed.returnTo) returnTo = parsed.returnTo;
      }
    } catch (e) {
    }
    if (errorParam) {
      const errUrl = new URL(`/${returnTo}`, url.origin);
      errUrl.searchParams.set("auth_error", "facebook_" + errorParam);
      return new Response(null, {
        status: 302,
        headers: { "Location": errUrl.toString() }
      });
    }
    const fbSecret = env.FACEBOOK_APP_SECRET || "897114a20f107b071a202c0ba736961a";
    const fbAppId = env.FACEBOOK_APP_ID || "1814698216118210";
    let fbProfile = null;
    if (codeParam && fbSecret) {
      try {
        const tokenUrl = new URL("https://graph.facebook.com/v19.0/oauth/access_token");
        tokenUrl.searchParams.set("client_id", fbAppId);
        tokenUrl.searchParams.set("client_secret", fbSecret);
        tokenUrl.searchParams.set("redirect_uri", `${url.origin}/api/auth/facebook/callback`);
        tokenUrl.searchParams.set("code", codeParam);
        const tokenRes = await fetch(tokenUrl.toString());
        const tokenData = await tokenRes.json();
        if (tokenData.access_token) {
          const profileRes = await fetch(`https://graph.facebook.com/me?fields=id,name,email,picture.type(large)&access_token=${tokenData.access_token}`);
          if (profileRes.ok) {
            fbProfile = await profileRes.json();
          }
        }
      } catch (e) {
      }
    }
    if (!fbProfile || !fbProfile.id) {
      const errUrl = new URL(`/${returnTo}`, url.origin);
      errUrl.searchParams.set("auth_error", "facebook_auth_failed");
      return new Response(null, {
        status: 302,
        headers: { "Location": errUrl.toString() }
      });
    }
    const users = await getStore(env, "users", [...SEED_USERS]);
    const fbId = String(fbProfile.id);
    const email = fbProfile && fbProfile.email ? fbProfile.email.toLowerCase() : `fb_${fbId}@asbimart.com`;
    const name = fbProfile && fbProfile.name ? fbProfile.name : "\u09AB\u09C7\u09B8\u09AC\u09C1\u0995 \u09AD\u09C7\u09B0\u09BF\u09AB\u09BE\u0987\u09A1 \u0997\u09CD\u09B0\u09BE\u09B9\u0995";
    const avatar = fbProfile.picture && fbProfile.picture.data && fbProfile.picture.data.url ? fbProfile.picture.data.url : "";
    let user = users.find((u) => u.email && u.email.toLowerCase() === email || u.provider === "facebook" && u.providerId === fbId);
    if (user) {
      user.name = user.name || name;
      user.avatar = avatar || user.avatar;
      user.provider = user.provider || "facebook";
      user.providerId = fbId;
    } else {
      user = {
        id: "usr_fb_" + Date.now(),
        name,
        email,
        phone: "",
        role: "customer",
        provider: "facebook",
        providerId: fbId,
        avatar,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      users.push(user);
    }
    await setStore(env, "users", users);
    const token = await signJwt({ id: user.id, email: user.email, name: user.name, role: user.role }, secret);
    const targetUrl = new URL(`/${returnTo}`, url.origin);
    targetUrl.searchParams.set("token", token);
    targetUrl.searchParams.set("login", "success");
    targetUrl.searchParams.set("provider", "facebook");
    return new Response(null, {
      status: 302,
      headers: { "Location": targetUrl.toString() }
    });
  }
  if (pathname === "/api/auth/otp/send" && method === "POST") {
    const channel = body.channel === "sms" ? "sms" : "email";
    const payload = sanitizeText(body.payload || "").trim();
    if (!payload) {
      return jsonResponse({ success: false, message: "\u0985\u09A8\u09C1\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09C7 \u0987\u09AE\u09C7\u0987\u09B2 \u09AC\u09BE \u09AB\u09CB\u09A8 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09A6\u09BF\u09A8\u0964" }, 400);
    }
    const code = Math.floor(1e5 + Math.random() * 9e5).toString();
    const sessionId = "otp_" + Date.now() + "_" + Math.random().toString(36).substring(2, 8);
    const otps = await getStore(env, "otps", {});
    otps[sessionId] = {
      sessionId,
      channel,
      payload: payload.toLowerCase(),
      code,
      expiresAt: Date.now() + 5 * 60 * 1e3,
      attempts: 0
    };
    await setStore(env, "otps", otps);
    const masked = channel === "email" ? payload.replace(/^(.)(.*)(@.*)$/, (_, a, b, c) => a + "***" + c) : payload.replace(/^(\+?88)?01(\d)(\d{4})(\d{3})$/, "$101$2****$4");
    return jsonResponse({
      success: true,
      sessionId,
      channel,
      maskedDestination: masked,
      expiresInSeconds: 300,
      resendCooldownSeconds: 60,
      message: `${channel === "sms" ? "\u09AE\u09CB\u09AC\u09BE\u0987\u09B2\u09C7" : "\u0987\u09AE\u09C7\u0987\u09B2\u09C7"} \u09EC \u09A1\u09BF\u099C\u09BF\u099F\u09C7\u09B0 \u0993\u099F\u09BF\u09AA\u09BF \u0995\u09CB\u09A1 \u09AA\u09BE\u09A0\u09BE\u09A8\u09CB \u09B9\u09DF\u09C7\u099B\u09C7\u0964`,
      demoCode: code
    });
  }
  if (pathname === "/api/auth/otp/resend" && method === "POST") {
    const sessionId = body.sessionId;
    const otps = await getStore(env, "otps", {});
    const session = otps[sessionId];
    if (!session) {
      return jsonResponse({ success: false, message: "\u0993\u099F\u09BF\u09AA\u09BF \u09B8\u09C7\u09B6\u09A8 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" }, 400);
    }
    const newCode = Math.floor(1e5 + Math.random() * 9e5).toString();
    session.code = newCode;
    session.expiresAt = Date.now() + 5 * 60 * 1e3;
    session.attempts = 0;
    otps[sessionId] = session;
    await setStore(env, "otps", otps);
    return jsonResponse({
      success: true,
      sessionId,
      expiresInSeconds: 300,
      resendCooldownSeconds: 60,
      message: "\u09A8\u09A4\u09C1\u09A8 \u0993\u099F\u09BF\u09AA\u09BF \u0995\u09CB\u09A1 \u09AA\u09BE\u09A0\u09BE\u09A8\u09CB \u09B9\u09DF\u09C7\u099B\u09C7\u0964",
      demoCode: newCode
    });
  }
  if (pathname === "/api/auth/otp/verify-register" && method === "POST") {
    const { sessionId, otpCode, name, password, email, phone, division, address } = body;
    const otps = await getStore(env, "otps", {});
    const session = otps[sessionId];
    if (!session) {
      return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0993\u099F\u09BF\u09AA\u09BF \u09B8\u09C7\u09B6\u09A8\u0964" }, 400);
    }
    if (Date.now() > session.expiresAt) {
      delete otps[sessionId];
      await setStore(env, "otps", otps);
      return jsonResponse({ success: false, message: "\u0993\u099F\u09BF\u09AA\u09BF \u0995\u09CB\u09A1\u09C7\u09B0 \u09AE\u09C7\u09DF\u09BE\u09A6 \u09B6\u09C7\u09B7 \u09B9\u09DF\u09C7 \u0997\u09C7\u099B\u09C7\u0964 \u0985\u09A8\u09C1\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09C7 \u09A8\u09A4\u09C1\u09A8 \u0995\u09CB\u09A1 \u09A8\u09BF\u09A8\u0964" }, 400);
    }
    if (session.code !== String(otpCode).trim()) {
      session.attempts = (session.attempts || 0) + 1;
      await setStore(env, "otps", otps);
      return jsonResponse({ success: false, message: "\u09AD\u09C1\u09B2 \u0993\u099F\u09BF\u09AA\u09BF \u0995\u09CB\u09A1! \u0985\u09A8\u09C1\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09C7 \u09B8\u09A0\u09BF\u0995 \u0995\u09CB\u09A1 \u09A6\u09BF\u09A8\u0964" }, 400);
    }
    delete otps[sessionId];
    await setStore(env, "otps", otps);
    const users = await getStore(env, "users", [...SEED_USERS]);
    const cleanPhone = phone ? sanitizePhone(phone) : "";
    const cleanEmail = email ? sanitizeText(email).toLowerCase() : "";
    const cleanName = sanitizeText(name || "\u0986\u09B8\u09AC\u09BF\u09AE\u09BE\u09B0\u09CD\u099F \u0997\u09CD\u09B0\u09BE\u09B9\u0995");
    const newUser = {
      id: "usr_" + Date.now(),
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      passwordHash: password ? await hashPassword(password, secret) : "",
      role: "customer",
      division: sanitizeText(division || "\u09A2\u09BE\u0995\u09BE"),
      address: sanitizeText(address || ""),
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    users.push(newUser);
    await setStore(env, "users", users);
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
      message: "\u0985\u09AD\u09BF\u09A8\u09A8\u09CD\u09A6\u09A8! \u0986\u09AA\u09A8\u09BE\u09B0 \u0985\u09CD\u09AF\u09BE\u0995\u09BE\u0989\u09A8\u09CD\u099F \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09A4\u09C8\u09B0\u09BF \u09B9\u09DF\u09C7\u099B\u09C7\u0964",
      token,
      user: safeUser
    });
  }
  if (pathname === "/api/auth/otp/verify" && method === "POST") {
    const { sessionId, otpCode } = body;
    const otps = await getStore(env, "otps", {});
    const session = otps[sessionId];
    if (!session) {
      return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u09AC\u09BE \u09AE\u09C7\u09DF\u09BE\u09A6\u09CB\u09A4\u09CD\u09A4\u09C0\u09B0\u09CD\u09A3 \u0993\u099F\u09BF\u09AA\u09BF \u09B8\u09C7\u09B6\u09A8\u0964" }, 400);
    }
    if (Date.now() > session.expiresAt) {
      delete otps[sessionId];
      await setStore(env, "otps", otps);
      return jsonResponse({ success: false, message: "\u0993\u099F\u09BF\u09AA\u09BF \u0995\u09CB\u09A1\u09C7\u09B0 \u09AE\u09C7\u09DF\u09BE\u09A6 \u09B6\u09C7\u09B7 \u09B9\u09DF\u09C7 \u0997\u09C7\u099B\u09C7\u0964" }, 400);
    }
    if (session.code !== String(otpCode).trim()) {
      return jsonResponse({ success: false, message: "\u09AD\u09C1\u09B2 \u0993\u099F\u09BF\u09AA\u09BF \u0995\u09CB\u09A1!" }, 400);
    }
    delete otps[sessionId];
    await setStore(env, "otps", otps);
    const users = await getStore(env, "users", [...SEED_USERS]);
    let user = users.find(
      (u) => session.payload && u.email && u.email.toLowerCase() === session.payload.toLowerCase() || session.payload && u.phone && u.phone.includes(session.payload.replace(/\D/g, ""))
    );
    if (!user) {
      user = {
        id: "usr_" + Date.now(),
        name: "\u0986\u09B8\u09AC\u09BF\u09AE\u09BE\u09B0\u09CD\u099F \u09B8\u09A6\u09B8\u09CD\u09AF",
        email: session.channel === "email" ? session.payload : "",
        phone: session.channel === "sms" ? session.payload : "",
        role: "customer",
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      users.push(user);
      await setStore(env, "users", users);
    }
    const token = await signJwt({ id: user.id, phone: user.phone, email: user.email, name: user.name, role: user.role }, secret);
    const safeUser = { ...user };
    delete safeUser.passwordHash;
    return jsonResponse({
      success: true,
      message: "\u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09B2\u0997\u0987\u09A8 \u09B9\u09DF\u09C7\u099B\u09C7!",
      token,
      user: safeUser
    });
  }
  if (pathname === "/api/coupons/validate" && method === "POST") {
    const codeVal = sanitizeText(body.code || "").trim().toUpperCase();
    const orderAmount = Number(body.orderAmount) || 0;
    const deliveryMethod = body.deliveryMethod || "regular";
    const coupons = await getStore(env, "coupons", [...SEED_COUPONS]);
    const coupon = coupons.find((c) => c.code.toUpperCase() === codeVal);
    if (!coupon) {
      return jsonResponse({ success: false, valid: false, message: "\u0995\u09C1\u09AA\u09A8 \u0995\u09CB\u09A1\u099F\u09BF \u09B8\u09A0\u09BF\u0995 \u09A8\u09DF\u0964" }, 404);
    }
    if (!coupon.isActive) {
      return jsonResponse({ success: false, valid: false, message: "\u098F\u0987 \u0995\u09C1\u09AA\u09A8 \u0995\u09CB\u09A1\u099F\u09BF \u09AC\u09B0\u09CD\u09A4\u09AE\u09BE\u09A8\u09C7 \u09A8\u09BF\u09B7\u09CD\u0995\u09CD\u09B0\u09BF\u09DF \u09B0\u09DF\u09C7\u099B\u09C7\u0964" }, 400);
    }
    if (coupon.expiresAt && new Date(coupon.expiresAt) < /* @__PURE__ */ new Date()) {
      return jsonResponse({ success: false, valid: false, message: "\u098F\u0987 \u0995\u09C1\u09AA\u09A8\u09C7\u09B0 \u09AE\u09C7\u09DF\u09BE\u09A6 \u09B6\u09C7\u09B7 \u09B9\u09DF\u09C7 \u0997\u09C7\u099B\u09C7\u0964" }, 400);
    }
    if (coupon.minOrderAmount && orderAmount < coupon.minOrderAmount) {
      return jsonResponse({
        success: false,
        valid: false,
        message: `\u098F\u0987 \u0995\u09C1\u09AA\u09A8\u099F\u09BF \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09A4\u09C7 \u09B8\u09B0\u09CD\u09AC\u09A8\u09BF\u09AE\u09CD\u09A8 \u09F3${coupon.minOrderAmount} \u099F\u09BE\u0995\u09BE\u09B0 \u0985\u09B0\u09CD\u09A1\u09BE\u09B0 \u0995\u09B0\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964`
      }, 400);
    }
    let discountAmount = 0;
    if (coupon.discountType === "percent") {
      discountAmount = Math.round(orderAmount * coupon.discountValue / 100);
      if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
        discountAmount = coupon.maxDiscount;
      }
    } else if (coupon.discountType === "fixed") {
      discountAmount = Math.min(coupon.discountValue, orderAmount);
    } else if (coupon.discountType === "free_shipping") {
      discountAmount = deliveryMethod === "express" ? 120 : 60;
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
      message: `\u0985\u09AD\u09BF\u09A8\u09A8\u09CD\u09A6\u09A8! \u0995\u09C1\u09AA\u09A8 \u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u0997 \u09B9\u09DF\u09C7\u099B\u09C7\u0964 \u0986\u09AA\u09A8\u09BF \u09F3${discountAmount} \u099B\u09BE\u09DC \u09AA\u09C7\u09DF\u09C7\u099B\u09C7\u09A8!`
    });
  }
  if (pathname === "/api/support/ticket" && method === "POST") {
    const name = sanitizeText(body.name || "").trim();
    const phone = sanitizeText(body.phone || "").trim();
    const message = sanitizeText(body.message || "").trim();
    if (!name || !phone || !message) {
      return jsonResponse({ success: false, message: "\u09A8\u09BE\u09AE, \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0 \u0993 \u09AC\u09BE\u09B0\u09CD\u09A4\u09BE \u0986\u09AC\u09B6\u09CD\u09AF\u0995\u0964" }, 400);
    }
    const tickets = await getStore(env, "support_tickets", []);
    const newTicket = {
      id: "TCK-" + Date.now().toString().slice(-6),
      customerName: name,
      customerPhone: phone,
      subject: sanitizeText(body.subject || "\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u0985\u09A8\u09C1\u09B8\u09A8\u09CD\u09A7\u09BE\u09A8"),
      message,
      status: "open",
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    tickets.unshift(newTicket);
    await setStore(env, "support_tickets", tickets);
    return jsonResponse({
      success: true,
      ticketId: newTicket.id,
      message: "\u0986\u09AA\u09A8\u09BE\u09B0 \u09AC\u09BE\u09B0\u09CD\u09A4\u09BE\u099F\u09BF \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u0997\u09C3\u09B9\u09C0\u09A4 \u09B9\u09DF\u09C7\u099B\u09C7\u0964"
    });
  }
  if (pathname === "/api/auth/auth0") {
    return new Response(null, {
      status: 302,
      headers: {
        "Location": "/login?info=auth0_configured",
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
  if (pathname === "/api/cart") {
    const token = extractToken(request, url);
    if (!token) return jsonResponse({ success: false, message: "\u0985\u09A8\u09C1\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09C7 \u09AA\u09CD\u09B0\u09A5\u09AE\u09C7 \u09B2\u0997\u0987\u09A8 \u0995\u09B0\u09C1\u09A8\u0964" }, 401);
    const payload = await verifyJwt(token, secret);
    if (!payload || !payload.id) {
      return jsonResponse({ success: false, message: "\u0985\u09AC\u09C8\u09A7 \u099F\u09CB\u0995\u09C7\u09A8\u0964" }, 403);
    }
    const carts = await getStore(env, "carts", {});
    if (method === "GET") {
      const items = Array.isArray(carts[payload.id]) ? carts[payload.id] : [];
      return jsonResponse({ success: true, items });
    }
    if (method === "PUT") {
      const items = Array.isArray(body.items) ? body.items : [];
      carts[payload.id] = items;
      await setStore(env, "carts", carts);
      return jsonResponse({ success: true, items });
    }
  }
  if (pathname === "/api/contact" && method === "POST") {
    const { name, phone, email, subject, message } = body;
    if (!name || !phone || !message) {
      return jsonResponse({ success: false, message: "\u09A8\u09BE\u09AE, \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0 \u098F\u09AC\u0982 \u0986\u09AA\u09A8\u09BE\u09B0 \u09AC\u09BE\u09B0\u09CD\u09A4\u09BE \u09AA\u09C2\u09B0\u09A3 \u0995\u09B0\u09BE \u0986\u09AC\u09B6\u09CD\u09AF\u0995\u0964" }, 400);
    }
    const messages = await getStore(env, "messages", []);
    const newMsg = {
      id: "msg_" + Date.now(),
      name: sanitizeText(name),
      phone: String(phone).replace(/[\s-]/g, "").trim(),
      email: sanitizeText(email || ""),
      subject: sanitizeText(subject || "\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997"),
      message: sanitizeText(message),
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    messages.unshift(newMsg);
    await setStore(env, "messages", messages);
    return jsonResponse({
      success: true,
      message: "\u0986\u09AA\u09A8\u09BE\u09B0 \u09AC\u09BE\u09B0\u09CD\u09A4\u09BE\u099F\u09BF \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u09AA\u09BE\u09A0\u09BE\u09A8\u09CB \u09B9\u09DF\u09C7\u099B\u09C7\u0964 \u0986\u09B8\u09AC\u09BF\u09AE\u09BE\u09B0\u09CD\u099F \u099F\u09BF\u09AE \u09A6\u09CD\u09B0\u09C1\u09A4 \u0986\u09AA\u09A8\u09BE\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0995\u09B0\u09AC\u09C7!",
      messageId: newMsg.id
    }, 201);
  }
  if (pathname === "/api/payments/status" && method === "GET") {
    return jsonResponse({
      success: true,
      status: "active",
      gateways: ["bkash", "nagad", "rocket", "bank", "cod"]
    });
  }
  if (pathname === "/api/payments/initiate" && method === "POST") {
    const { name, phone, address, totalAmount, method: payMethod } = body;
    const orderId = "ASBI-" + Math.floor(1e5 + Math.random() * 9e5);
    return jsonResponse({
      success: true,
      order: {
        orderId,
        totalAmount: Number(totalAmount) || 0,
        paymentMethod: payMethod || "bKash"
      },
      merchantNumber: "01821-296056",
      mode: "manual"
    });
  }
  if (pathname === "/api/payments/gateway-otp/send" && method === "POST") {
    return jsonResponse({
      success: true,
      message: "OTP \u09B8\u09AB\u09B2\u09AD\u09BE\u09AC\u09C7 \u0986\u09AA\u09A8\u09BE\u09B0 \u09A8\u09AE\u09CD\u09AC\u09B0\u09C7 \u09AA\u09BE\u09A0\u09BE\u09A8\u09CB \u09B9\u09DF\u09C7\u099B\u09C7 (\u09B8\u09BF\u09AE\u09C1\u09B2\u09C7\u099F\u09C7\u09A1: 123456)",
      otp: "123456"
    });
  }
  if (pathname === "/api/payments/gateway-otp/verify" && method === "POST") {
    return jsonResponse({ success: true, message: "OTP \u09AD\u09C7\u09B0\u09BF\u09AB\u09BF\u0995\u09C7\u09B6\u09A8 \u09B8\u09AB\u09B2 \u09B9\u09DF\u09C7\u099B\u09C7\u0964" });
  }
  if (pathname === "/api/payments/gateway-pay" && method === "POST") {
    const { orderId, transactionId, method: payMethod, totalAmount } = body;
    const orders = await getStore(env, "orders", SEED_ORDERS);
    const existingIdx = orders.findIndex((o) => String(o.orderId) === String(orderId));
    let orderObj = null;
    if (existingIdx !== -1) {
      orders[existingIdx].paymentStatus = "Paid (Gateway Verified)";
      orders[existingIdx].transactionId = transactionId || "TRX" + Date.now();
      orderObj = orders[existingIdx];
    } else {
      orderObj = {
        orderId: orderId || "ASBI-" + Math.floor(1e5 + Math.random() * 9e5),
        totalAmount: Number(totalAmount) || 0,
        paymentMethod: payMethod || "bKash",
        paymentStatus: "Paid (Gateway Verified)",
        transactionId: transactionId || "TRX" + Date.now(),
        customer: { name: "Customer", phone: "01700000000", address: "Dhaka" },
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      orders.unshift(orderObj);
    }
    await setStore(env, "orders", orders);
    return jsonResponse({
      success: true,
      message: "\u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F \u09B8\u09AB\u09B2 \u09B9\u09DF\u09C7\u099B\u09C7! \u09A7\u09A8\u09CD\u09AF\u09AC\u09BE\u09A6\u0964",
      order: orderObj
    });
  }
  return jsonResponse({
    success: false,
    message: `API route not found: [${method}] ${pathname}`,
    gateway: "Cloudflare Pages Functions Native Edge"
  }, 404);
}

// worker.js
var HTML_ROUTES = {
  "/": "/index.html",
  "/index": "/index.html",
  "/category": "/category.html",
  "/login": "/login.html",
  "/about": "/about.html",
  "/contact": "/contact.html",
  "/faq": "/faq.html",
  "/terms": "/terms.html",
  "/privacy-policy": "/privacy-policy.html",
  "/return-policy": "/return-policy.html",
  "/delivery-policy": "/delivery-policy.html",
  "/profile": "/profile.html",
  "/track-order": "/track-order.html",
  "/wishlist": "/wishlist.html",
  "/admin": "/admin.html"
};
var worker_default = {
  async fetch(request, env = {}, ctx = {}) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, "") || "/";
    const method = request.method.toUpperCase();
    if (method === "OPTIONS") {
      return onRequestOptions();
    }
    if (pathname.startsWith("/api/") || pathname === "/api") {
      return onRequest({ request, env, params: {} });
    }
    if (env.ASSETS) {
      const targetHtml = HTML_ROUTES[pathname];
      if (targetHtml) {
        const rewrittenUrl = new URL(targetHtml + url.search, request.url);
        return env.ASSETS.fetch(new Request(rewrittenUrl, request));
      }
      return env.ASSETS.fetch(request);
    }
    return new Response("AsbiMart Edge Worker Active.", {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
};
export {
  worker_default as default
};
