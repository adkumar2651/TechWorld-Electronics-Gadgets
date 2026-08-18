/**
 * TECHWORLD – ELECTRONICS & GADGETS
 * Task ID: WD-EC-003 | Data Alcott Systems
 * Core JavaScript: script.js
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. PRODUCT CATALOGUE DATA (Realistic Electronics Data with Image Mapping)
  // =========================================================================
  const PRODUCTS_DATA = [
    // ==========================================
    // A. SMARTPHONES (11 Products)
    // ==========================================
    {
      id: 1,
      name: "Apple iPhone 15 Pro Max",
      category: "smartphones",
      brand: "Apple",
      price: 134900,
      mrp: 159900,
      rating: 4.9,
      reviewsCount: 142,
      stockStatus: "in-stock",
      stockQuantity: 12,
      isFeatured: true,
      isDeal: true,
      isBestSeller: true,
      badge: "hot",
      image: "https://i.guim.co.uk/img/media/18badfc0b64b09f917fd14bbe47d73fd92feeb27/189_335_5080_3048/master/5080.jpg?width=1200&quality=85&auto=format&fit=max&s=b22571000e55d1bbaa6ef55b5122a59e",
      description: "Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.",
      specs: {
        "Processor": "Apple A17 Pro (3nm)",
        "Display": "6.7\" Super Retina XDR OLED (120Hz)",
        "Storage": "256GB NVMe",
        "Camera": "48MP Main + 12MP Ultra-Wide + 12MP 5x Telephoto",
        "Battery": "4,422 mAh (29W Fast Charge)",
        "Build": "Grade 5 Titanium & Ceramic Shield"
      },
      colors: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"]
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra 5G",
      category: "smartphones",
      brand: "Samsung",
      price: 129999,
      mrp: 144999,
      rating: 4.8,
      reviewsCount: 98,
      stockStatus: "in-stock",
      stockQuantity: 8,
      isFeatured: true,
      isDeal: true,
      isBestSeller: true,
      badge: "deal",
      image: "https://i.guim.co.uk/img/media/5d8364b82cc8886320b346336d9e27324a7ab8f0/78_413_4908_2945/master/4908.jpg?width=465&dpr=1&s=none&crop=none",
      description: "Welcome to the era of mobile AI. With Galaxy AI, search like never before, get real-time voice translation on a call, and format notes effortlessly with S-Pen.",
      specs: {
        "Processor": "Snapdragon 8 Gen 3 for Galaxy",
        "Display": "6.8\" Dynamic AMOLED 2X, 2600 nits",
        "Storage": "512GB UFS 4.0",
        "Camera": "200MP Quad Cam with 100x Space Zoom",
        "Battery": "5,000 mAh (45W Fast Charging)",
        "Stylus": "Embedded S-Pen Included"
      },
      colors: ["Titanium Gray", "Titanium Black", "Titanium Violet", "Titanium Yellow"]
    },
    {
      id: 3,
      name: "Google Pixel 8 Pro",
      category: "smartphones",
      brand: "Google",
      price: 84999,
      mrp: 106999,
      rating: 4.7,
      reviewsCount: 76,
      stockStatus: "in-stock",
      stockQuantity: 15,
      isFeatured: true,
      isDeal: false,
      isBestSeller: false,
      badge: "new",
      image: "https://cdn.mos.cms.futurecdn.net/iUF6u5SwZBxaUySDZCV2af.jpg",
      description: "Engineered by Google with Tensor G3 chip and next-level AI cameras. Best Take, Magic Audio Eraser, and 7 years of full OS security upgrades.",
      specs: {
        "Processor": "Google Tensor G3 & Titan M2",
        "Display": "6.7\" Super Actua LTPO OLED (1-120Hz)",
        "Storage": "128GB UFS 3.1",
        "Camera": "50MP Octa PD + 48MP Quad PD Telephoto",
        "Battery": "5,050 mAh (30W Fast Charge)",
        "Sensor": "Built-in Object Temperature Sensor"
      },
      colors: ["Obsidian Black", "Porcelain White", "Bay Blue"]
    },
    {
      id: 4,
      name: "OnePlus 12 5G",
      category: "smartphones",
      brand: "OnePlus",
      price: 64999,
      mrp: 69999,
      rating: 4.6,
      reviewsCount: 64,
      stockStatus: "low-stock",
      stockQuantity: 3,
      isFeatured: false,
      isDeal: false,
      isBestSeller: true,
      badge: "hot",
      image: "https://www.livemint.com/lm-img/img/2023/12/05/original/OnePlus_12_1701765838175.webp",
      description: "Flagship performance powered by Snapdragon 8 Gen 3, 4th Gen Hasselblad Camera system, and lightning 100W SUPERVOOC charging.",
      specs: {
        "Processor": "Qualcomm Snapdragon 8 Gen 3",
        "Display": "6.82\" 2K 120Hz ProXDR Display (4500 nits)",
        "Storage": "256GB UFS 4.0 / 16GB RAM",
        "Camera": "50MP Sony LYT-808 + 64MP 3X Periscope",
        "Battery": "5,400 mAh (100W Wired + 50W Wireless)"
      },
      colors: ["Silky Black", "Flowy Emerald"]
    },
    {
      id: 5,
      name: "Xiaomi 14 Ultra",
      category: "smartphones",
      brand: "Xiaomi",
      price: 79999,
      mrp: 99999,
      rating: 4.5,
      reviewsCount: 42,
      stockStatus: "in-stock",
      stockQuantity: 7,
      isFeatured: false,
      isDeal: true,
      isBestSeller: false,
      badge: "deal",
      image: "https://cdn.mos.cms.futurecdn.net/v2/t:0,l:1277,cw:3408,ch:2556,q:80,w:2560/CqLRLL4pKqiE9oLnPsshWQ.jpg",
      description: "Leica quad 50MP optical system with stepless variable aperture and 1-inch Sony LYT-900 sensor for legendary mobile photography.",
      specs: {
        "Processor": "Snapdragon 8 Gen 3",
        "Display": "6.73\" WQHD+ AMOLED (3000 nits)",
        "Storage": "512GB / 16GB LPDDR5X",
        "Camera": "Quad 50MP Leica Vario-Summilux",
        "Battery": "5,000 mAh (90W HyperCharge)"
      },
      colors: ["Black Vegan Leather", "White Ceramic"]
    },
    {
      id: 6,
      name: "Apple iPhone 15",
      category: "smartphones",
      brand: "Apple",
      price: 71999,
      mrp: 79900,
      rating: 4.8,
      reviewsCount: 110,
      stockStatus: "in-stock",
      stockQuantity: 18,
      isFeatured: true,
      isDeal: true,
      isBestSeller: true,
      badge: "deal",
      image: "https://cdn.mos.cms.futurecdn.net/yDn3ZSXu9eSBxmXQDZ4PCF.jpg",
      description: "Dynamic Island comes to iPhone 15, along with a 48MP Main camera with 2x Telephoto, durable color-infused back glass, and USB-C connectivity.",
      specs: {
        "Processor": "Apple A16 Bionic (4nm)",
        "Display": "6.1\" Super Retina XDR OLED (2000 nits peak)",
        "Storage": "128GB NVMe",
        "Camera": "48MP Main + 12MP Ultra-Wide",
        "Battery": "3,349 mAh (USB-C Fast Charging)"
      },
      colors: ["Black", "Blue", "Green", "Yellow", "Pink"]
    },
    {
      id: 7,
      name: "Samsung Galaxy Z Fold 5",
      category: "smartphones",
      brand: "Samsung",
      price: 154999,
      mrp: 169999,
      rating: 4.7,
      reviewsCount: 53,
      stockStatus: "in-stock",
      stockQuantity: 5,
      isFeatured: false,
      isDeal: true,
      isBestSeller: false,
      badge: "hot",
      image: "https://www.techadvisor.com/wp-content/uploads/2024/07/Samsung-Galaxy-Z-Fold-5-review-5.jpg?quality=50&strip=all&w=1024",
      description: "The ultimate 7.6\" foldable screen with zero-gap Flex Hinge, multi-window multitasking powerhouse, and Snapdragon 8 Gen 2 platform.",
      specs: {
        "Processor": "Snapdragon 8 Gen 2 for Galaxy",
        "Main Display": "7.6\" Foldable Dynamic AMOLED 2X 120Hz",
        "Cover Display": "6.2\" Dynamic AMOLED 2X 120Hz",
        "Storage": "512GB / 12GB RAM",
        "Durability": "Armor Aluminum & IPX8 Water Resistance"
      },
      colors: ["Phantom Black", "Icy Blue", "Cream"]
    },
    {
      id: 8,
      name: "Google Pixel 7a",
      category: "smartphones",
      brand: "Google",
      price: 37999,
      mrp: 43999,
      rating: 4.6,
      reviewsCount: 88,
      stockStatus: "in-stock",
      stockQuantity: 14,
      isFeatured: false,
      isDeal: true,
      isBestSeller: true,
      badge: "deal",
      image: "https://www.digitaltrends.com/tachyon/2023/05/google-pixel-7a-snow-disneyland-castle-side-2.jpg?resize=1200%2C720",
      description: "Google Tensor G2 powerhouse with flagship dual rear camera system, Wireless Charging, 90Hz Smooth Display, and Titan M2 security.",
      specs: {
        "Processor": "Google Tensor G2",
        "Display": "6.1\" OLED 90Hz FHD+",
        "Storage": "128GB / 8GB RAM",
        "Camera": "64MP Quad PD Main + 13MP Ultra-Wide",
        "Battery": "4,385 mAh with Extreme Battery Saver"
      },
      colors: ["Charcoal", "Snow", "Sea Blue", "Coral"]
    },
    {
      id: 9,
      name: "OnePlus Nord 3 5G",
      category: "smartphones",
      brand: "OnePlus",
      price: 28999,
      mrp: 33999,
      rating: 4.5,
      reviewsCount: 72,
      stockStatus: "in-stock",
      stockQuantity: 20,
      isFeatured: false,
      isDeal: true,
      isBestSeller: false,
      badge: "deal",
      image: "https://akm-img-a-in.tosshub.com/indiatoday/images/media_bank/202307/oneplus-nord-3-051131-1x1.jpg?VersionId=Ikddubic4033S2bsskfPY.W7G7EpVB28",
      description: "MediaTek Dimensity 9000 flagship silicon, 50MP Sony IMX890 camera with OIS, 120Hz Super Fluid AMOLED, and 80W SUPERVOOC fast charging.",
      specs: {
        "Processor": "MediaTek Dimensity 9000 (4nm)",
        "Display": "6.74\" 120Hz Super Fluid AMOLED",
        "Storage": "128GB / 8GB RAM",
        "Battery": "5,000 mAh with 80W SUPERVOOC"
      },
      colors: ["Misty Green", "Tempest Gray"]
    },
    {
      id: 10,
      name: "Nothing Phone (2)",
      category: "smartphones",
      brand: "Nothing",
      price: 39999,
      mrp: 49999,
      rating: 4.6,
      reviewsCount: 65,
      stockStatus: "in-stock",
      stockQuantity: 9,
      isFeatured: false,
      isDeal: true,
      isBestSeller: false,
      badge: "new",
      image: "https://images.hindustantimes.com/tech/img/2023/07/11/1600x900/1_1689088458890_1689088467834.png",
      description: "Iconic Glyph Interface with customized LED light sequences, Nothing OS 2.5, Snapdragon 8+ Gen 1, and dual 50MP rear camera sensors.",
      specs: {
        "Processor": "Snapdragon 8+ Gen 1",
        "Display": "6.7\" LTPO OLED (1-120Hz, 1600 nits)",
        "Storage": "256GB / 12GB RAM",
        "Camera": "Dual 50MP (Sony IMX890 OIS + Samsung JN1)",
        "Glyph": "33 Individually Addressable LED Zones"
      },
      colors: ["Dark Gray", "White"]
    },
    {
      id: 11,
      name: "Xiaomi Redmi Note 13 Pro+ 5G",
      category: "smartphones",
      brand: "Xiaomi",
      price: 31999,
      mrp: 35999,
      rating: 4.5,
      reviewsCount: 80,
      stockStatus: "in-stock",
      stockQuantity: 16,
      isFeatured: false,
      isDeal: false,
      isBestSeller: true,
      badge: "hot",
      image: "https://static0.pocketnowimages.com/wordpress/wp-content/uploads/wm/2024/01/redmi-note-13-pro-plus-review-pocketnow-5.jpg?w=1600&h=900&fit=crop",
      description: "200MP OIS ultra-clear camera, 1.5K curved AMOLED 120Hz display, IP68 water & dust resistance, and hyper-speed 120W charging.",
      specs: {
        "Processor": "MediaTek Dimensity 7200-Ultra (4nm)",
        "Display": "6.67\" 3D Curved 1.5K 120Hz AMOLED",
        "Storage": "256GB / 8GB RAM",
        "Camera": "200MP Samsung ISOCELL HP3 with OIS",
        "Charging": "120W HyperCharge (100% in 19 mins)"
      },
      colors: ["Fusion Purple", "Fusion Black", "Fusion White"]
    },

    // ==========================================
    // B. LAPTOPS & TABLETS (11 Products)
    // ==========================================
    {
      id: 12,
      name: "Apple MacBook Pro 16\ M3 Max",
      category: "laptops",
      brand: "Apple",
      price: 289900,
      mrp: 319900,
      rating: 4.9,
      reviewsCount: 88,
      stockStatus: "in-stock",
      stockQuantity: 5,
      isFeatured: true,
      isDeal: false,
      isBestSeller: true,
      badge: "hot",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6bDBNUTmU-4OhzqrxNImsnBoC-fla9l6Hp5vyc6XH93bivoEHWjsCa7lu&s=10",
      description: "Mind-blowing performance with the M3 Max chip (16-core CPU, 40-core GPU), 36GB unified memory, and up to 22 hours of battery life.",
      specs: {
        "Chipset": "Apple M3 Max (16-core CPU / 40-core GPU)",
        "RAM": "36GB Unified Memory",
        "Storage": "1TB PCIe NVMe SSD",
        "Display": "16.2\" Liquid Retina XDR (1600 nits peak)",
        "Battery": "Up to 22 Hours (100Whr)",
        "Weight": "2.16 kg Space Black"
      },
      colors: ["Space Black", "Silver"]
    },
    {
      id: 13,
      name: "Dell XPS 15 9530 Workstation",
      category: "laptops",
      brand: "Dell",
      price: 214999,
      mrp: 239999,
      rating: 4.8,
      reviewsCount: 51,
      stockStatus: "in-stock",
      stockQuantity: 6,
      isFeatured: true,
      isDeal: true,
      isBestSeller: false,
      badge: "deal",
      image: "https://i.rtings.com/assets/products/a7OImoBI/dell-xps-15-2023/design-medium.jpg?format=auto",
      description: "Immersive 3.5K OLED InfinityEdge touchscreen paired with 13th Gen Intel Core i9 and NVIDIA GeForce RTX 4070 Graphics.",
      specs: {
        "Processor": "Intel Core i9-13900H (14 cores)",
        "GPU": "NVIDIA GeForce RTX 4070 (8GB GDDR6)",
        "RAM": "32GB DDR5 4800MHz",
        "Storage": "1TB M.2 PCIe NVMe SSD",
        "Display": "15.6\" 3.5K (3456x2160) OLED Touch",
        "Chassis": "CNC Machined Aluminum & Carbon Fiber"
      },
      colors: ["Platinum Silver / Black Interior"]
    },
    {
      id: 14,
      name: "HP Spectre x360 2-in-1",
      category: "laptops",
      brand: "HP",
      price: 149999,
      mrp: 169999,
      rating: 4.7,
      reviewsCount: 39,
      stockStatus: "in-stock",
      stockQuantity: 9,
      isFeatured: false,
      isDeal: false,
      isBestSeller: true,
      badge: "new",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmB7JPW-PdiGHfH3Y5ps_98RKg_UTnkshoKsr4vttTF_WrMZasz_8QSjIG&s=10",
      description: "Intel Core Ultra 7 processor with dedicated NPU for AI workloads, 2.8K OLED 120Hz flexible 360-degree touchscreen, and MPP 2.0 Tilt Pen.",
      specs: {
        "Processor": "Intel Core Ultra 7 155H (16 Cores)",
        "RAM": "16GB LPDDR5x 7467MHz",
        "Storage": "1TB PCIe Gen4 NVMe SSD",
        "Display": "14\" 2.8K (2880 x 1800) OLED 120Hz Touch",
        "Audio": "Poly Studio Quad Speakers with DTS:X Ultra"
      },
      colors: ["Nightfall Black", "Slate Blue"]
    },
    {
      id: 15,
      name: "Apple iPad Pro 13\  M4",
      category: "laptops",
      brand: "Apple",
      price: 119900,
      mrp: 129900,
      rating: 4.9,
      reviewsCount: 94,
      stockStatus: "in-stock",
      stockQuantity: 11,
      isFeatured: true,
      isDeal: false,
      isBestSeller: true,
      badge: "hot",
      image: "https://cdn.mos.cms.futurecdn.net/GVtmcfDnoW5acaM8rEo7i5.jpg",
      description: "Impossibly thin design with game-changing Apple M4 chip and breakthrough Ultra Retina XDR Tandem OLED display technology.",
      specs: {
        "Processor": "Apple M4 (9-core CPU / 10-core GPU)",
        "Display": "13\" Tandem OLED Ultra Retina XDR (1600 nits)",
        "Storage": "256GB High Speed NVMe",
        "Thickness": "5.1 mm Ultra Slim Profile",
        "Compatibility": "Apple Pencil Pro & Magic Keyboard"
      },
      colors: ["Space Black", "Silver"]
    },
    {
      id: 16,
      name: "Microsoft Surface Pro 10",
      category: "laptops",
      brand: "Microsoft",
      price: 114999,
      mrp: 129999,
      rating: 4.6,
      reviewsCount: 31,
      stockStatus: "low-stock",
      stockQuantity: 2,
      isFeatured: false,
      isDeal: true,
      isBestSeller: false,
      badge: "deal",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqnHyrS-jcJNMGStRdU6Zvqlb3SLICXedKuxM624r1nzMmFDXdhyXMs6df&s=10",
      description: "Copilot+ PC built with Snapdragon X Elite silicon, PixelSense Flow touchscreen, all-day battery life, and detachable keyboard.",
      specs: {
        "Processor": "Snapdragon X Elite (12 Cores, 45 TOPS NPU)",
        "RAM": "16GB LPDDR5x",
        "Storage": "512GB Removable Gen4 SSD",
        "Display": "13\" PixelSense Flow (2880 x 1920) 120Hz",
        "Battery": "Up to 14 Hours Typical Usage"
      },
      colors: ["Platinum", "Black"]
    },
    {
      id: 17,
      name: "Apple MacBook Air 15\  M3",
      category: "laptops",
      brand: "Apple",
      price: 134900,
      mrp: 144900,
      rating: 4.8,
      reviewsCount: 63,
      stockStatus: "in-stock",
      stockQuantity: 10,
      isFeatured: true,
      isDeal: true,
      isBestSeller: true,
      badge: "deal",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYLrEXgfdee7-ru7iH7NQuBkt5Ugv3gCRIDBIZOvRTMiC5HwtVAHJeBe04&s=10",
      description: "Lean, mean M3 machine. Incredibly thin with expansive 15.3-inch Liquid Retina display, MagSafe charging, and 18-hour battery.",
      specs: {
        "Processor": "Apple M3 (8-core CPU / 10-core GPU)",
        "Display": "15.3\" Liquid Retina Display (500 nits)",
        "RAM": "16GB Unified Memory",
        "Storage": "512GB SSD Storage",
        "Weight": "1.51 kg Fanless Silent Design"
      },
      colors: ["Midnight", "Starlight", "Space Gray", "Silver"]
    },
    {
      id: 18,
      name: "Lenovo ThinkPad X1 Carbon Gen 11",
      category: "laptops",
      brand: "Lenovo",
      price: 168990,
      mrp: 194990,
      rating: 4.7,
      reviewsCount: 41,
      stockStatus: "in-stock",
      stockQuantity: 6,
      isFeatured: false,
      isDeal: true,
      isBestSeller: false,
      badge: "deal",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlPQ7ADRWqrVl3W6MTD9UlmY2EdpGuvrF9HOXUBTjqLkafaKw8yTBGRXM&s=10",
      description: "Legendary enterprise ultrabook engineered with ultralight carbon fiber weave chassis, legendary TrackPoint keyboard, and Intel vPro.",
      specs: {
        "Processor": "Intel Core i7-1365U vPro (10 cores)",
        "RAM": "32GB LPDDR5 6400MHz",
        "Storage": "1TB M.2 PCIe Gen4 NVMe SSD",
        "Display": "14\" WUXGA (1920x1200) IPS Anti-glare 400 nits",
        "Weight": "1.12 kg Military-Grade Tested"
      },
      colors: ["Deep Black Carbon"]
    },
    {
      id: 19,
      name: "ASUS ROG Zephyrus G16 Gaming Laptop",
      category: "laptops",
      brand: "ASUS",
      price: 189990,
      mrp: 219990,
      rating: 4.8,
      reviewsCount: 57,
      stockStatus: "in-stock",
      stockQuantity: 7,
      isFeatured: false,
      isDeal: false,
      isBestSeller: true,
      badge: "hot",
      image: "https://i.rtings.com/assets/products/FlL4YC5W/asus-rog-zephyrus-g16-2024-gu605/design-medium.jpg?format=auto",
      description: "Precision CNC aluminum chassis featuring ROG Nebula OLED 240Hz display, Intel Core Ultra 9, and NVIDIA GeForce RTX 4080 GPU.",
      specs: {
        "Processor": "Intel Core Ultra 9 185H",
        "GPU": "NVIDIA GeForce RTX 4080 (12GB GDDR6)",
        "RAM": "32GB LPDDR5X",
        "Storage": "2TB PCIe 4.0 NVMe SSD",
        "Display": "16\" 2.5K (2560x1600) OLED 240Hz 0.2ms",
        "Audio": "6-Speaker System with Dual Force Woofer"
      },
      colors: ["Eclipse Gray", "Platinum White"]
    },
    {
      id: 20,
      name: "Apple iPad Air 11\  M2",
      category: "laptops",
      brand: "Apple",
      price: 59900,
      mrp: 64900,
      rating: 4.7,
      reviewsCount: 75,
      stockStatus: "in-stock",
      stockQuantity: 14,
      isFeatured: false,
      isDeal: true,
      isBestSeller: true,
      badge: "deal",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCyiqTEK9h7bCfHQfjF0fBzC6mMDz--1csDW4qEWuWOHUiKGwpLz8EdNY&s=10",
      description: "Supercharged by Apple M2 chip. Landscape 12MP front camera with Center Stage, Liquid Retina display, and Apple Pencil Pro support.",
      specs: {
        "Processor": "Apple M2 (8-core CPU / 9-core GPU)",
        "Display": "11\" Liquid Retina True Tone Display",
        "Storage": "128GB Flash",
        "Connectivity": "Wi-Fi 6E & Bluetooth 5.3",
        "Biometrics": "Touch ID integrated in Top Button"
      },
      colors: ["Space Gray", "Starlight", "Purple", "Blue"]
    },
    {
      id: 21,
      name: "Samsung Galaxy Tab S9 Ultra",
      category: "laptops",
      brand: "Samsung",
      price: 108999,
      mrp: 121999,
      rating: 4.8,
      reviewsCount: 36,
      stockStatus: "in-stock",
      stockQuantity: 4,
      isFeatured: false,
      isDeal: true,
      isBestSeller: false,
      badge: "deal",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPDEubZp2SKGCaznVnb9rZywora1pnGpNyzQF6kxbrHxFC2r-1fjbnQQKp&s=10",
      description: "Massive 14.6-inch Dynamic AMOLED 2X display, IP68 water resistance for both tablet and S-Pen, and quad AKG Dolby Atmos speakers.",
      specs: {
        "Processor": "Snapdragon 8 Gen 2 for Galaxy",
        "Display": "14.6\" Dynamic AMOLED 2X 120Hz (2960x1848)",
        "Storage": "256GB / 12GB RAM (microSD up to 1TB)",
        "Battery": "11,200 mAh (45W Fast Charging)",
        "Included": "IP68 Water Resistant S-Pen in Box"
      },
      colors: ["Graphite", "Beige"]
    },
    {
      id: 22,
      name: "Dell Alienware m16 R2 Gaming Laptop",
      category: "laptops",
      brand: "Dell",
      price: 174990,
      mrp: 199990,
      rating: 4.7,
      reviewsCount: 29,
      stockStatus: "in-stock",
      stockQuantity: 5,
      isFeatured: false,
      isDeal: false,
      isBestSeller: false,
      badge: "new",
      image: "https://www.pcworld.com/wp-content/uploads/2024/03/Alienware-m16-R2-cyberpunk.jpg?quality=50&strip=all&w=1024",
      description: "Stealth Mode gaming powerhouse with Intel Core Ultra 7, NVIDIA RTX 4070, Alienware Cryo-tech cooling, and 240Hz QHD+ display.",
      specs: {
        "Processor": "Intel Core Ultra 7 155H",
        "GPU": "NVIDIA GeForce RTX 4070 (8GB GDDR6)",
        "RAM": "16GB DDR5 5600MHz",
        "Storage": "1TB M.2 PCIe NVMe SSD",
        "Display": "16\" QHD+ (2560x1600) 240Hz 3ms ComfortView Plus"
      },
      colors: ["Dark Metallic Moon"]
    },

    // ==========================================
    // C. AUDIO & WEARABLES (11 Products)
    // ==========================================
    {
      id: 23,
      name: "Sony WH-1000XM5 Wireless ANC Headphones",
      category: "audio",
      brand: "Sony",
      price: 26990,
      mrp: 34990,
      rating: 4.8,
      reviewsCount: 165,
      stockStatus: "in-stock",
      stockQuantity: 18,
      isFeatured: true,
      isDeal: true,
      isBestSeller: true,
      badge: "deal",
      image: "https://static0.anpoimages.com/wordpress/wp-content/uploads/2022/11/sony-wh-1000xm5-on-ground-1.jpg?w=1600&h=900&fit=crop",
      description: "Industry-leading noise cancellation optimized with two processors and 8 microphones. Hi-Res LDAC audio and crystal-clear hands-free calling.",
      specs: {
        "Drivers": "30mm Carbon Fiber Composite",
        "Noise Cancellation": "Auto NC Optimizer with V1 + QN1 Processors",
        "Battery Life": "30 Hours (ANC On) / 40 Hours (ANC Off)",
        "Fast Charging": "3 min charge = 3 hours playback",
        "Codecs": "LDAC, AAC, SBC, Hi-Res Audio Wireless"
      },
      colors: ["Black", "Silver", "Midnight Blue"]
    },
    {
      id: 24,
      name: "Apple AirPods Pro (2nd Gen USB-C)",
      category: "audio",
      brand: "Apple",
      price: 20999,
      mrp: 24900,
      rating: 4.9,
      reviewsCount: 210,
      stockStatus: "in-stock",
      stockQuantity: 24,
      isFeatured: true,
      isDeal: false,
      isBestSeller: true,
      badge: "hot",
      image: "https://u-mercari-images.mercdn.net/photos/m74486845365_1.jpg?1763219029",
      description: "Powered by the H2 chip. Up to 2x more Active Noise Cancellation, Transparency mode, Adaptive Audio, and personalized Spatial Audio.",
      specs: {
        "Chipset": "Apple H2 Headphone Chip",
        "Audio": "Adaptive EQ, Personalized Spatial Audio",
        "Case": "MagSafe Charging Case (USB-C) with Speaker & Lanyard Loop",
        "Water Resistance": "IP54 Dust, Sweat & Water Resistant",
        "Battery": "6 Hours Earbuds / 30 Hours Total with Case"
      },
      colors: ["White"]
    },
    {
      id: 25,
      name: "Apple Watch Ultra 2 GPS + Cellular",
      category: "wearables",
      brand: "Apple",
      price: 79900,
      mrp: 89900,
      rating: 4.9,
      reviewsCount: 84,
      stockStatus: "in-stock",
      stockQuantity: 6,
      isFeatured: true,
      isDeal: false,
      isBestSeller: true,
      badge: "hot",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPz7GeaQvJda8leFG5if5XrHHdo5W5XPP-Mz1DX7secjH6_zmPBTNIqZ3Q&s=10",
      description: "Rugged 49mm titanium case, brightest Apple display (3000 nits), S9 SiP with Double Tap gesture, precision dual-frequency GPS, and up to 36 hours battery.",
      specs: {
        "Case": "49mm Aerospace Titanium",
        "Display": "Always-On Retina OLED (3,000 nits)",
        "Chip": "S9 SiP with 4-Core Neural Engine",
        "Sensors": "ECG, Blood Oxygen, Depth Gauge, Water Temp",
        "Water Resistance": "100m Water Resistant / EN13319 Dive Certified"
      },
      colors: ["Titanium / Orange Ocean Band", "Titanium / Blue Ocean Band"]
    },
    {
      id: 26,
      name: "Samsung Galaxy Watch 6 Classic",
      category: "wearables",
      brand: "Samsung",
      price: 31999,
      mrp: 36999,
      rating: 4.7,
      reviewsCount: 57,
      stockStatus: "in-stock",
      stockQuantity: 10,
      isFeatured: false,
      isDeal: true,
      isBestSeller: false,
      badge: "deal",
      image: "https://www.notebookcheck.net/fileadmin/Notebooks/Samsung/Galaxy_Watch6_Classic/Samsung-Galaxy-Watch6-Classic-Intro1.jpg",
      description: "Timeless stainless steel style featuring the iconic rotating bezel, comprehensive sleep coaching, BIA body composition scanner, and Wear OS.",
      specs: {
        "Case": "47mm Stainless Steel with Rotating Bezel",
        "Display": "1.5\" Super AMOLED (Sapphire Crystal)",
        "Sensors": "BioActive Sensor (Optical Heart + ECG + BIA)",
        "Battery": "425 mAh with WPC Fast Wireless Charging",
        "OS": "Wear OS Powered by Samsung"
      },
      colors: ["Black", "Silver"]
    },
    {
      id: 27,
      name: "JBL Charge 5 Portable Bluetooth Speaker",
      category: "audio",
      brand: "JBL",
      price: 13999,
      mrp: 17999,
      rating: 4.6,
      reviewsCount: 92,
      stockStatus: "in-stock",
      stockQuantity: 14,
      isFeatured: false,
      isDeal: true,
      isBestSeller: true,
      badge: "deal",
      image: "https://sm.mashable.com/t/mashable_sea/review/t/the-jbl-ch/the-jbl-charge-5-is-one-of-the-best-outdoor-bluetooth-speake_fztn.1248.jpg",
      description: "Bold JBL Original Pro Sound with long-excursion driver and dual passive radiators. IP67 waterproof with built-in power bank to charge devices.",
      specs: {
        "Output Power": "40W RMS (Woofer + Tweeter)",
        "Battery Life": "Up to 20 Hours Playtime",
        "Powerbank": "Built-in 7,500 mAh battery with USB-A Out",
        "Durability": "IP67 Waterproof & Dustproof",
        "Connectivity": "PartyBoost for multi-speaker pairing"
      },
      colors: ["Black", "Squad Camo", "Blue"]
    },
    {
      id: 28,
      name: "Fitbit Charge 6 Fitness Tracker",
      category: "wearables",
      brand: "Fitbit",
      price: 14999,
      mrp: 17999,
      rating: 4.5,
      reviewsCount: 45,
      stockStatus: "in-stock",
      stockQuantity: 8,
      isFeatured: false,
      isDeal: false,
      isBestSeller: false,
      badge: "new",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbxwUmkurAd4ZMzL7EeBevKvi_C513FWFlmv_pKmq80yt2ugBXWO-dPAgk&s=10",
      description: "Advanced health & fitness tracker with Google apps integration (Maps, Wallet, YouTube Music controls), Built-in GPS, EDA Stress sensor, and ECG.",
      specs: {
        "Sensors": "Continuous Heart Rate, SpO2, ECG App, EDA Sensor",
        "GPS": "Built-in GPS + GLONASS",
        "Battery": "Up to 7 Days Battery Life",
        "Water Resistance": "Water resistant to 50 meters"
      },
      colors: ["Obsidian / Black", "Porcelain / Silver"]
    },
    {
      id: 29,
      name: "Bose QuietComfort Ultra Headphones",
      category: "audio",
      brand: "Bose",
      price: 35900,
      mrp: 39900,
      rating: 4.8,
      reviewsCount: 68,
      stockStatus: "in-stock",
      stockQuantity: 8,
      isFeatured: false,
      isDeal: false,
      isBestSeller: false,
      badge: "hot",
      image: "https://cdn.mos.cms.futurecdn.net/46EU8v5PpUUojSxMkTr4XQ-1200-80.jpg",
      description: "World-class active noise cancellation with breakthrough Bose Immersive Audio spatial sound and CustomTune personalized sound technology.",
      specs: {
        "Audio Tech": "Bose Immersive Audio Spatial Sound",
        "Noise Cancellation": "CustomTune Acoustic Architecture",
        "Battery": "Up to 24 Hours (18 hours with Immersive Audio)",
        "Materials": "Aluminum arms, protein leather cushions"
      },
      colors: ["Black", "White Smoke"]
    },
    {
      id: 30,
      name: "Sennheiser Momentum 4 Wireless",
      category: "audio",
      brand: "Sennheiser",
      price: 29990,
      mrp: 34990,
      rating: 4.7,
      reviewsCount: 52,
      stockStatus: "in-stock",
      stockQuantity: 10,
      isFeatured: false,
      isDeal: true,
      isBestSeller: false,
      badge: "deal",
      image: "https://in.sennheiser-hearing.com/cdn/shop/files/download_21_6ae27098-79fc-46af-a0e3-b69e862214e9.jpg?v=1764933001",
      description: "Audiophile-inspired 42mm transducer acoustic system, unmatched 60-hour battery life, Adaptive Noise Cancellation, and customizable sound EQ.",
      specs: {
        "Drivers": "42mm Audiophile Transducers",
        "Battery": "Incredible 60 Hours Playtime via Bluetooth & ANC",
        "Audio Codecs": "aptX Adaptive, aptX, AAC, SBC",
        "Microphones": "4 digital beamforming microphones"
      },
      colors: ["Matte Black", "White Silver"]
    },
    {
      id: 31,
      name: "Garmin Forerunner 965 GPS Smartwatch",
      category: "wearables",
      brand: "Garmin",
      price: 67490,
      mrp: 74990,
      rating: 4.9,
      reviewsCount: 38,
      stockStatus: "in-stock",
      stockQuantity: 6,
      isFeatured: false,
      isDeal: false,
      isBestSeller: true,
      badge: "hot",
      image: "https://cdn.mos.cms.futurecdn.net/FHXtcpJXzd9SxAngiP2ZmH-1920-80.jpg",
      description: "Premium GPS running & triathlon smartwatch with brilliant AMOLED touchscreen display, titanium bezel, built-in color mapping, and training readiness.",
      specs: {
        "Display": "1.4\" Colorful AMOLED Touchscreen (Corning Gorilla Glass DX)",
        "Bezel": "Lightweight Titanium Bezel",
        "Battery Life": "Up to 23 Days in Smartwatch Mode / 31 Hours GPS",
        "Mapping": "Full Color TopoActive Maps Built-in",
        "Navigation": "Multi-Band GNSS with SatIQ Technology"
      },
      colors: ["Black / Titanium", "Amp Yellow / Black"]
    },
    {
      id: 32,
      name: "Marshall Stanmore III Bluetooth Speaker",
      category: "audio",
      brand: "Marshall",
      price: 37999,
      mrp: 42999,
      rating: 4.8,
      reviewsCount: 47,
      stockStatus: "in-stock",
      stockQuantity: 7,
      isFeatured: false,
      isDeal: false,
      isBestSeller: false,
      badge: "new",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzWjq2nK-85qXJtVjeqnMsOEI2FdmOyjO0c_FZBt1jAYB2MZ7q10laPuu-&s=10",
      description: "Legendary rock 'n' roll home speaker engineered with wider stereo soundstage, Dynamic Loudness, tactile analog brass knobs, and Bluetooth 5.2.",
      specs: {
        "Amplifiers": "One 50W Class D for Woofer + Two 15W Class D for Tweeters",
        "Frequency Range": "45–20,000 Hz",
        "Inputs": "3.5 mm Aux + RCA + Bluetooth 5.2 LE Audio",
        "Design": "Textured Vinyl with Vintage Script Marshall Logo"
      },
      colors: ["Black Brass", "Vintage Cream"]
    },
    {
      id: 33,
      name: "Sony WF-1000XM5 Wireless Earbuds",
      category: "audio",
      brand: "Sony",
      price: 21990,
      mrp: 29990,
      rating: 4.7,
      reviewsCount: 89,
      stockStatus: "in-stock",
      stockQuantity: 15,
      isFeatured: false,
      isDeal: true,
      isBestSeller: true,
      badge: "deal",
      image: "https://i.rtings.com/assets/products/c93aW5Hs/sony-wf-1000xm5-truly-wireless/design-medium.jpg?format=auto",
      description: "Astonishing sound quality and the best noise cancellation with Dynamic Driver X, dual proprietary processors, and AI-based noise reduction algorithms.",
      specs: {
        "Drivers": "Dynamic Driver X (8.4mm)",
        "Processors": "Integrated Processor V2 + HD Noise Cancelling Processor QN2e",
        "Call Quality": "Bone conduction sensors & AI beamforming mics",
        "Battery": "8 Hours Earbuds / 24 Hours Total with Wireless Case"
      },
      colors: ["Black", "Platinum Silver"]
    },

    // ==========================================
    // D. ACCESSORIES (11 Products)
    // ==========================================
    {
      id: 34,
      name: "Anker 737 Power Bank (PowerCore 24K)",
      category: "accessories",
      brand: "Anker",
      price: 11999,
      mrp: 14999,
      rating: 4.8,
      reviewsCount: 112,
      stockStatus: "in-stock",
      stockQuantity: 20,
      isFeatured: true,
      isDeal: true,
      isBestSeller: true,
      badge: "hot",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8d4kF6rDW9_w2Ra8f_tKugW3X2dKOmxrEjAWfsqZ7FzH2GG2b3b06B5A&s=10",
      description: "Ultra-powerful 140W two-way fast charging with 24,000mAh capacity and smart digital color display showing output power and recharge time.",
      specs: {
        "Capacity": "24,000 mAh (86.4Wh)",
        "Total Output": "140W Max Fast Charge (GaNPrime)",
        "Ports": "2x USB-C (140W max each) + 1x USB-A (18W)",
        "Display": "Smart Digital Color Display",
        "Compatibility": "Laptops, MacBooks, Phones, Tablets"
      },
      colors: ["Space Gray"]
    },
    {
      id: 35,
      name: "Spigen Ultra Hybrid MagFit Case for iPhone",
      category: "accessories",
      brand: "Spigen",
      price: 1999,
      mrp: 2999,
      rating: 4.7,
      reviewsCount: 180,
      stockStatus: "in-stock",
      stockQuantity: 40,
      isFeatured: false,
      isDeal: true,
      isBestSeller: true,
      badge: "deal",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8OCuhhNMGDukNmiB6p-Xd9y0praXrKEywf_Pfe4GQzHNaYiHGhf5qv9E&s=10",
      description: "Crystal clear military-grade drop protection with integrated strong magnetic ring for seamless MagSafe accessories and chargers.",
      specs: {
        "Protection": "Air Cushion Technology (Military Grade Drop Tested)",
        "Material": "Anti-Yellowing Polycarbonate Back + TPU Bumper",
        "Magnet": "Embedded N52 Neodymium Magnetic Ring"
      },
      colors: ["Frost Clear", "Carbon Black"]
    },
    {
      id: 36,
      name: "Apple 140W USB-C Power Adapter",
      category: "accessories",
      brand: "Apple",
      price: 8500,
      mrp: 9500,
      rating: 4.8,
      reviewsCount: 52,
      stockStatus: "in-stock",
      stockQuantity: 16,
      isFeatured: false,
      isDeal: false,
      isBestSeller: false,
      badge: "new",
      image: "https://m.media-amazon.com/images/I/51xPSYpK9CL._AC_._AC_SR400,400_SCLZZZZZZZ_SY400_SX400_.jpg",
      description: "Fast, efficient charging at home, in the office, or on the go. Charges 16-inch MacBook Pro up to 50 percent in around 30 minutes.",
      specs: {
        "Output": "140W USB-C GaN Fast Charge",
        "Protocol": "USB Power Delivery 3.1",
        "Compatibility": "MacBook Pro, iPad Pro, iPhone, Universal USB-C"
      },
      colors: ["White"]
    },
    {
      id: 37,
      name: "Belkin BoostCharge Pro 3-in-1 Wireless Stand",
      category: "accessories",
      brand: "Belkin",
      price: 12499,
      mrp: 14999,
      rating: 4.7,
      reviewsCount: 44,
      stockStatus: "in-stock",
      stockQuantity: 12,
      isFeatured: true,
      isDeal: false,
      isBestSeller: true,
      badge: "hot",
      image: "https://www.belkin.com/dw/image/v2/BGBH_PRD/on/demandware.static/-/Library-Sites-Belkin-Shared-Library/default/dwe4493fa4/img/PDP/WIZ032/belkin-1064560-wiz032-plp222-3-in-1-charging-stand-with-qi2-np1+gtm-pdp%E2%80%943-mobile-768x800-v1.jpg?sfrm=jpg&q=95",
      description: "Official 15W MagSafe fast charging stand that powers your iPhone, Apple Watch Series/Ultra, and AirPods simultaneously in a sleek modern design.",
      specs: {
        "Charging Speed": "15W Official MagSafe + Fast Watch Charger",
        "Architecture": "Architectural Stainless Steel Stand",
        "Certification": "Made for MagSafe (MFM) & Made for Watch"
      },
      colors: ["Matte Black", "White"]
    },
    {
      id: 38,
      name: "Samsung 45W USB-C Super Fast Charger 2.0",
      category: "accessories",
      brand: "Samsung",
      price: 2999,
      mrp: 3999,
      rating: 4.6,
      reviewsCount: 87,
      stockStatus: "in-stock",
      stockQuantity: 28,
      isFeatured: false,
      isDeal: true,
      isBestSeller: true,
      badge: "deal",
      image: "https://images-eu.ssl-images-amazon.com/images/I/61VZMQoscvL._AC_UL495_SR435,495_.jpg",
      description: "Official Samsung 45W Super Fast Charging adapter with 5A braided Type-C to Type-C cable included in the retail packaging.",
      specs: {
        "Output": "45W Super Fast Charging 2.0 (PD 3.0 PPS)",
        "Cable": "1.8m 5A E-Marked USB-C Cable Included"
      },
      colors: ["Black", "White"]
    },
    {
      id: 39,
      name: "Spigen EZ Fit Tempered Glass Screen Protector (2 Pack)",
      category: "accessories",
      brand: "Spigen",
      price: 1299,
      mrp: 1999,
      rating: 4.6,
      reviewsCount: 130,
      stockStatus: "in-stock",
      stockQuantity: 35,
      isFeatured: false,
      isDeal: true,
      isBestSeller: true,
      badge: "deal",
      image: "https://m.media-amazon.com/images/I/61EM8+vlSxL._AC_UF1000,1000_QL80_.jpg",
      description: "9H hardness tempered glass with patented EZ Fit auto-alignment installation tray for effortless bubble-free alignment every time.",
      specs: {
        "Hardness": "9H Tempered Glass",
        "Coating": "Oleophobic Hydrophobic Anti-Fingerprint",
        "Includes": "2 Screen Protectors + 2 Alignment Trays"
      },
      colors: ["Ultra Clear"]
    },
    {
      id: 40,
      name: "UGREEN Nexode 100W GaN 4-Port Fast Charger",
      category: "accessories",
      brand: "UGREEN",
      price: 5499,
      mrp: 6999,
      rating: 4.7,
      reviewsCount: 63,
      stockStatus: "in-stock",
      stockQuantity: 22,
      isFeatured: false,
      isDeal: true,
      isBestSeller: false,
      badge: "deal",
      image: "https://thabthaba.com/cdn/shop/files/4_e2b40ebb-3889-41aa-83ce-06b334521f6b.png?v=1729010185",
      description: "High-efficiency GaN II technology delivering 100W combined power across 3 USB-C and 1 USB-A ports to charge 4 devices at full speed.",
      specs: {
        "Total Output": "100W Max GaN Fast Charging",
        "Ports": "3x USB-C + 1x USB-A",
        "Safety": "Thermal Guard Overheat Protection"
      },
      colors: ["Space Metallic Gray"]
    },
    {
      id: 41,
      name: "Logitech MX Master 3S Wireless Mouse",
      category: "accessories",
      brand: "Logitech",
      price: 8995,
      mrp: 10995,
      rating: 4.9,
      reviewsCount: 145,
      stockStatus: "in-stock",
      stockQuantity: 19,
      isFeatured: true,
      isDeal: false,
      isBestSeller: true,
      badge: "hot",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSULKj0UNOhPTB4PuHwq7SlYVrzyquwgiaRXlSJk4-205I7yR3S21JIqtA&s=10",
      description: "Quiet Clicks and 8K DPI glass tracking sensor. MagSpeed electromagnetic scrolling wheel with 1000 lines per second speed.",
      specs: {
        "Sensor": "8,000 DPI Darkfield High Precision",
        "Scroll Wheel": "MagSpeed SmartShift Electromagnetic Wheel",
        "Connectivity": "Bluetooth Low Energy + Logi Bolt USB Receiver",
        "Battery": "Up to 70 days on a single full charge"
      },
      colors: ["Graphite", "Pale Gray"]
    },
    {
      id: 42,
      name: "SanDisk 2TB Extreme Portable NVMe SSD",
      category: "accessories",
      brand: "SanDisk",
      price: 15999,
      mrp: 24999,
      rating: 4.8,
      reviewsCount: 95,
      stockStatus: "in-stock",
      stockQuantity: 15,
      isFeatured: false,
      isDeal: true,
      isBestSeller: true,
      badge: "deal",
      image: "https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Storage%20Devices/Images/314907_10_fLbFwpypQW.png?updatedAt=1766430708037",
      description: "Up to 1050MB/s read and 1000MB/s write speeds with rugged 3-meter drop protection and IP65 water and dust resistance for creators on the move.",
      specs: {
        "Read Speed": "Up to 1,050 MB/s",
        "Write Speed": "Up to 1,000 MB/s",
        "Capacity": "2TB NVMe PCIe",
        "Durability": "IP65 Water/Dust Resistance & Carabiner Loop"
      },
      colors: ["Black / Orange Accent"]
    },
    {
      id: 43,
      name: "Anker 622 Magnetic Battery (MagGo Foldable)",
      category: "accessories",
      brand: "Anker",
      price: 4499,
      mrp: 5999,
      rating: 4.6,
      reviewsCount: 78,
      stockStatus: "in-stock",
      stockQuantity: 25,
      isFeatured: false,
      isDeal: true,
      isBestSeller: false,
      badge: "deal",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYuzxYECPQrfwxeqUj-KAAeWSqByf7YWq-KrmLbSQyEyuKvbhdRYnzzIQ&s=10",
      description: "Slim 5,000mAh snap-on magnetic wireless power bank with versatile built-in foldable kickstand for hands-free viewing while charging.",
      specs: {
        "Capacity": "5,000 mAh (19.25Wh)",
        "Wireless Output": "7.5W MagSafe Magnetic Snap",
        "Stand": "Multi-angle Foldable Kickstand"
      },
      colors: ["Interstellar Gray", "Misty Blue", "Dolomite White"]
    },
    {
      id: 44,
      name: "Keychron K2 Pro Wireless Mechanical Keyboard",
      category: "accessories",
      brand: "Keychron",
      price: 9999,
      mrp: 12499,
      rating: 4.8,
      reviewsCount: 67,
      stockStatus: "in-stock",
      stockQuantity: 11,
      isFeatured: false,
      isDeal: false,
      isBestSeller: true,
      badge: "new",
      image: "https://m.media-amazon.com/images/I/71B3B22S1tL._AC_UF1000,1000_QL80_.jpg",
      description: "QMK/VIA wireless custom mechanical keyboard with hot-swappable Keychron K Pro switches, south-facing RGB, and Mac/Windows layout toggle.",
      specs: {
        "Layout": "75% Compact (84 Keys)",
        "Connectivity": "Bluetooth 5.1 + Type-C Wired",
        "Keycaps": "Double-shot OSA PBT Keycaps",
        "Battery": "4,000 mAh (Up to 300 hours)"
      },
      colors: ["Carbon Black (Brown Switches)", "Carbon Black (Red Switches)"]
    }
  ];

  // Sample Reviews for Products
  const SAMPLE_REVIEWS = [
    { author: "Vikram Malhotra", rating: 5, date: "Aug 12, 2026", text: "Exceptional hardware quality. The build and performance exceeded all my expectations!" },
    { author: "Deepika R.", rating: 5, date: "Aug 05, 2026", text: "Delivered within 2 days with authentic brand warranty registered online immediately." },
    { author: "Karthik Sundaram", rating: 4, date: "Jul 28, 2026", text: "Great battery life and build. Highly recommend buying directly on TechWorld." }
  ];

  // =========================================================================
  // 2. STATE MANAGEMENT (with localStorage persistence)
  // =========================================================================
  const STORAGE_KEYS = {
    CART: "techworld_cart_v1",
    WISHLIST: "techworld_wishlist_v1",
    USER: "techworld_user_v1",
    ORDERS: "techworld_orders_v1",
    COUPON: "techworld_coupon_v1",
    ADDRESSES: "techworld_addresses_v1",
    REVIEWS: "techworld_custom_reviews_v1"
  };

  let state = {
    cart: loadFromStorage(STORAGE_KEYS.CART, [
      { productId: 1, quantity: 1, color: "Natural Titanium" },
      { productId: 11, quantity: 1, color: "Black" }
    ]),
    wishlist: loadFromStorage(STORAGE_KEYS.WISHLIST, [2, 6, 18]),
    user: loadFromStorage(STORAGE_KEYS.USER, {
      isLoggedIn: true,
      name: "John Doe",
      email: "john.doe@techworld.com",
      phone: "+91 98765 43210",
      memberTier: "VIP Gold"
    }),
    orders: loadFromStorage(STORAGE_KEYS.ORDERS, [
      {
        orderId: "TW-2026-89421",
        date: "Aug 15, 2026",
        items: [
          { productId: 1, quantity: 1, price: 134900, name: "Apple iPhone 15 Pro Max" }
        ],
        total: 134900,
        status: "In Transit",
        method: "UPI (Google Pay)",
        address: "Flat 402, Tech Heights, Outer Ring Road, Bengaluru 560103"
      }
    ]),
    appliedCoupon: loadFromStorage(STORAGE_KEYS.COUPON, "TECH10"),
    addresses: loadFromStorage(STORAGE_KEYS.ADDRESSES, [
      { id: 1, label: "Home", street: "Flat 402, Tech Heights, Outer Ring Road", city: "Bengaluru", state: "Karnataka", pincode: "560103", isDefault: true },
      { id: 2, label: "Work / Office", street: "Tower B, EcoSpace Business Park, Bellandur", city: "Bengaluru", state: "Karnataka", pincode: "560103", isDefault: false }
    ]),
    customReviews: loadFromStorage(STORAGE_KEYS.REVIEWS, {}),
    currentView: "home",
    selectedCategoryFilter: "all",
    selectedBrandFilter: "all",
    priceRangeMax: 300000,
    priceMin: 0,
    priceMax: 300000,
    searchQuery: "",
    minRating: 0,
    inStockOnly: false,
    onSaleOnly: false,
    sortBy: "featured",
    activeModalProductId: null,
    selectedModalColor: null,
    modalQuantity: 1
  };

  function loadFromStorage(key, defaultVal) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultVal;
    } catch (e) {
      console.warn("localStorage read error", e);
      return defaultVal;
    }
  }

  function saveToStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.warn("localStorage write error", e);
    }
  }

  // Currency Formatter Helper
  function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString('en-IN');
  }

  // =========================================================================
  // 3. CORE DOM CACHING
  // =========================================================================
  const DOM = {
    // Views
    views: {
      home: document.getElementById("view-home"),
      catalog: document.getElementById("view-catalog"),
      deals: document.getElementById("view-deals"),
      account: document.getElementById("view-account"),
      trackOrder: document.getElementById("view-track-order"),
      checkout: document.getElementById("view-checkout"),
      orderSuccess: document.getElementById("view-order-success"),
      about: document.getElementById("view-about"),
      contact: document.getElementById("view-contact")
    },
    // Navigation & Badges
    navLinks: document.querySelectorAll(".nav-link, .mobile-nav-link, .footer-link"),
    wishlistBadge: document.getElementById("wishlistCountBadge"),
    cartBadge: document.getElementById("cartCountBadge"),
    cartTotalPreview: document.getElementById("cartTotalPreview"),
    userGreetingLabel: document.getElementById("userGreetingLabel"),
    userAvatarWrap: document.getElementById("userAvatarWrap"),
    mobileUserName: document.getElementById("mobileUserName"),
    // Grids
    featuredGrid: document.getElementById("featuredProductsGrid"),
    dealsGrid: document.getElementById("dealsProductsGrid"),
    dealsViewGrid: document.getElementById("dealsViewProductsGrid"),
    popularGrid: document.getElementById("popularProductsGrid"),
    catalogGrid: document.getElementById("catalogProductsGrid"),
    catalogEmptyState: document.getElementById("catalogEmptyState"),
    catalogResultsCount: document.getElementById("catalogResultsCount"),
    catalogMainTitle: document.getElementById("catalogMainTitle"),
    catalogBreadcrumbCurrent: document.getElementById("catalogBreadcrumbCurrent"),
    // Filter controls
    categoryRadios: document.getElementsByName("filterCategoryRadio"),
    brandFilterList: document.getElementById("brandFilterList"),
    priceSlider: document.getElementById("priceRangeSlider"),
    priceSliderVal: document.getElementById("priceSliderVal"),
    priceMinInput: document.getElementById("priceMinInput"),
    priceMaxInput: document.getElementById("priceMaxInput"),
    filterInStockOnly: document.getElementById("filterInStockOnly"),
    filterDealsOnly: document.getElementById("filterDealsOnly"),
    ratingRadios: document.getElementsByName("filterRatingRadio"),
    sortSelect: document.getElementById("catalogSortSelect"),
    catalogSearchInput: document.getElementById("catalogSearchInput"),
    activeFilterChips: document.getElementById("activeFilterChips"),
    clearAllFiltersBtn: document.getElementById("clearAllFiltersBtn"),
    // Search
    searchForm: document.getElementById("searchForm"),
    searchInput: document.getElementById("searchInput"),
    searchClearBtn: document.getElementById("searchClearBtn"),
    searchSuggestions: document.getElementById("searchSuggestions"),
    mobileSearchForm: document.getElementById("mobileSearchForm"),
    mobileSearchInput: document.getElementById("mobileSearchInput"),
    // Cart Drawer
    cartDrawer: document.getElementById("cartDrawer"),
    cartDrawerOverlay: document.getElementById("cartDrawerOverlay"),
    cartDrawerCloseBtn: document.getElementById("cartDrawerCloseBtn"),
    cartDrawerItemCount: document.getElementById("cartDrawerItemCount"),
    cartItemsBody: document.getElementById("cartItemsBody"),
    cartEmptyState: document.getElementById("cartEmptyState"),
    cartDrawerFooter: document.getElementById("cartDrawerFooter"),
    cartDrawerSubtotal: document.getElementById("cartDrawerSubtotal"),
    cartDrawerDiscountRow: document.getElementById("cartDrawerDiscountRow"),
    cartDrawerDiscountVal: document.getElementById("cartDrawerDiscountVal"),
    cartDrawerShipping: document.getElementById("cartDrawerShipping"),
    cartDrawerFinalTotal: document.getElementById("cartDrawerFinalTotal"),
    shippingMeterFill: document.getElementById("shippingMeterFill"),
    shippingMeterText: document.getElementById("shippingMeterText"),
    cartCouponInput: document.getElementById("cartCouponInput"),
    cartApplyCouponBtn: document.getElementById("cartApplyCouponBtn"),
    appliedCouponPill: document.getElementById("appliedCouponPill"),
    appliedCouponLabel: document.getElementById("appliedCouponLabel"),
    removeCouponBtn: document.getElementById("removeCouponBtn"),
    clearCartBtn: document.getElementById("clearCartBtn"),
    cartProceedCheckoutBtn: document.getElementById("cartProceedCheckoutBtn"),
    headerCartBtn: document.getElementById("headerCartBtn"),
    cartEmptyShopBtn: document.getElementById("cartEmptyShopBtn"),
    // Mobile Drawer
    mobileDrawer: document.getElementById("mobileDrawer"),
    mobileDrawerOverlay: document.getElementById("mobileDrawerOverlay"),
    mobileMenuToggle: document.getElementById("mobileMenuToggle"),
    drawerCloseBtn: document.getElementById("drawerCloseBtn"),
    mobileAccountActionBtn: document.getElementById("mobileAccountActionBtn"),
    // Product Detail Modal
    productModalBackdrop: document.getElementById("productModalBackdrop"),
    productModalCloseBtn: document.getElementById("productModalCloseBtn"),
    modalProductImg: document.getElementById("modalProductImg"),
    modalStockBadge: document.getElementById("modalStockBadge"),
    modalProductBrand: document.getElementById("modalProductBrand"),
    modalProductCategory: document.getElementById("modalProductCategory"),
    modalProductTitle: document.getElementById("modalProductTitle"),
    modalRatingStars: document.getElementById("modalRatingStars"),
    modalRatingScore: document.getElementById("modalRatingScore"),
    modalReviewsCount: document.getElementById("modalReviewsCount"),
    modalPriceCurrent: document.getElementById("modalPriceCurrent"),
    modalPriceMrp: document.getElementById("modalPriceMrp"),
    modalDiscountPill: document.getElementById("modalDiscountPill"),
    modalProductDesc: document.getElementById("modalProductDesc"),
    modalSpecsTable: document.getElementById("modalSpecsTable"),
    modalColorOptions: document.getElementById("modalColorOptions"),
    modalSelectedColor: document.getElementById("modalSelectedColor"),
    modalThumbnails: document.getElementById("modalThumbnails"),
    modalQtyInput: document.getElementById("modalQtyInput"),
    modalQtyMinus: document.getElementById("modalQtyMinus"),
    modalQtyPlus: document.getElementById("modalQtyPlus"),
    modalAddToCartBtn: document.getElementById("modalAddToCartBtn"),
    modalBuyNowBtn: document.getElementById("modalBuyNowBtn"),
    modalWishlistToggleBtn: document.getElementById("modalWishlistToggleBtn"),
    modalWishlistIcon: document.getElementById("modalWishlistIcon"),
    pincodeCheckInput: document.getElementById("pincodeCheckInput"),
    pincodeCheckBtn: document.getElementById("pincodeCheckBtn"),
    pincodeFeedback: document.getElementById("pincodeFeedback"),
    modalProductReviewsList: document.getElementById("modalProductReviewsList"),
    openReviewFormBtn: document.getElementById("openReviewFormBtn"),
    addReviewForm: document.getElementById("addReviewForm"),
    cancelReviewBtn: document.getElementById("cancelReviewBtn"),
    modalRelatedProductsRow: document.getElementById("modalRelatedProductsRow"),
    // Auth Modal
    authModalBackdrop: document.getElementById("authModalBackdrop"),
    authModalCloseBtn: document.getElementById("authModalCloseBtn"),
    authTabLogin: document.getElementById("authTabLogin"),
    authTabRegister: document.getElementById("authTabRegister"),
    loginForm: document.getElementById("loginForm"),
    registerForm: document.getElementById("registerForm"),
    quickDemoLoginBtn: document.getElementById("quickDemoLoginBtn"),
    headerAccountBtn: document.getElementById("headerAccountBtn"),
    headerWishlistBtn: document.getElementById("headerWishlistBtn"),
    // Checkout
    checkoutForm: document.getElementById("checkoutForm"),
    checkoutItemsList: document.getElementById("checkoutItemsList"),
    checkoutItemCount: document.getElementById("checkoutItemCount"),
    checkoutSubtotal: document.getElementById("checkoutSubtotal"),
    checkoutShipping: document.getElementById("checkoutShipping"),
    checkoutDiscountRow: document.getElementById("checkoutDiscountRow"),
    checkoutDiscountVal: document.getElementById("checkoutDiscountVal"),
    checkoutTax: document.getElementById("checkoutTax"),
    checkoutFinalTotal: document.getElementById("checkoutFinalTotal"),
    placeOrderSubmitBtn: document.getElementById("placeOrderSubmitBtn"),
    placeOrderBtnText: document.getElementById("placeOrderBtnText"),
    placeOrderBtnLoader: document.getElementById("placeOrderBtnLoader"),
    codAmountPreview: document.getElementById("codAmountPreview"),
    // Order Success
    confOrderId: document.getElementById("confOrderId"),
    confOrderDate: document.getElementById("confOrderDate"),
    confOrderTotal: document.getElementById("confOrderTotal"),
    confOrderMethod: document.getElementById("confOrderMethod"),
    confItemsList: document.getElementById("confItemsList"),
    confTrackOrderBtn: document.getElementById("confTrackOrderBtn"),
    confDownloadInvoiceBtn: document.getElementById("confDownloadInvoiceBtn"),
    confContinueShoppingBtn: document.getElementById("confContinueShoppingBtn"),
    // Tracking Search
    trackingSearchForm: document.getElementById("trackingSearchForm"),
    trackOrderIdInput: document.getElementById("trackOrderIdInput"),
    trackingResultCard: document.getElementById("trackingResultCard"),
    trackResultOrderId: document.getElementById("trackResultOrderId"),
    trackResultTitle: document.getElementById("trackResultTitle"),
    trackItemsSummary: document.getElementById("trackItemsSummary"),
    // Account Tabs
    accountTabs: document.querySelectorAll(".account-tab"),
    accountOrdersCount: document.getElementById("accountOrdersCount"),
    accountWishlistCount: document.getElementById("accountWishlistCount"),
    ordersListContainer: document.getElementById("ordersListContainer"),
    accountWishlistGrid: document.getElementById("accountWishlistGrid"),
    savedAddressesGrid: document.getElementById("savedAddressesGrid"),
    addNewAddressBtn: document.getElementById("addNewAddressBtn"),
    accountLogoutBtn: document.getElementById("accountLogoutBtn"),
    profileForm: document.getElementById("profileForm"),
    accountAvatar: document.getElementById("accountAvatar"),
    accountUserName: document.getElementById("accountUserName"),
    accountUserEmail: document.getElementById("accountUserEmail"),
    accountUserPhone: document.getElementById("accountUserPhone"),
    // Address Modal
    addressModalBackdrop: document.getElementById("addressModalBackdrop"),
    addressModalCloseBtn: document.getElementById("addressModalCloseBtn"),
    cancelAddressModalBtn: document.getElementById("cancelAddressModalBtn"),
    newAddressForm: document.getElementById("newAddressForm"),
    // Invoice Modal
    invoiceModalBackdrop: document.getElementById("invoiceModalBackdrop"),
    invoiceModalCloseBtn: document.getElementById("invoiceModalCloseBtn"),
    printInvoiceActionBtn: document.getElementById("printInvoiceActionBtn"),
    invoicePrintableArea: document.getElementById("invoicePrintableArea"),
    // Toast & Utilities
    toastContainer: document.getElementById("toastContainer"),
    backToTopBtn: document.getElementById("backToTopBtn"),
    browseCategoryBtn: document.getElementById("browseCategoryBtn"),
    categoryMegamenu: document.getElementById("categoryMegamenu"),
    topTrackLink: document.getElementById("topTrackLink"),
    topContactLink: document.getElementById("topContactLink"),
    promoCopyTag: document.getElementById("promoCopyTag"),
    heroShopNowBtn: document.getElementById("heroShopNowBtn"),
    heroDealsBtn: document.getElementById("heroDealsBtn"),
    exploreAllCatalogBtn: document.getElementById("exploreAllCatalogBtn"),
    emptyStateResetBtn: document.getElementById("emptyStateResetBtn"),
    checkoutBackToCartLink: document.getElementById("checkoutBackToCartLink"),
    contactForm: document.getElementById("contactForm"),
    newsletterForm: document.getElementById("newsletterForm")
  };

  // =========================================================================
  // 4. TOAST NOTIFICATION UTILITY
  // =========================================================================
  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let iconClass = "fa-solid fa-circle-check";
    if (type === "error") iconClass = "fa-solid fa-circle-exclamation";
    if (type === "warning") iconClass = "fa-solid fa-triangle-exclamation";

    toast.innerHTML = `
      <i class="${iconClass}"></i>
      <span class="toast-msg">${message}</span>
      <button type="button" class="toast-close"><i class="fa-solid fa-xmark"></i></button>
    `;

    DOM.toastContainer.appendChild(toast);

    toast.querySelector(".toast-close").addEventListener("click", () => {
      toast.remove();
    });

    setTimeout(() => {
      if (toast.parentNode) {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(50px)";
        toast.style.transition = "all 0.3s ease";
        setTimeout(() => toast.remove(), 300);
      }
    }, 4000);
  }

  // =========================================================================
  // 5. ROUTING & VIEW NAVIGATION
  // =========================================================================
  function navigateToView(viewId, params = {}) {
    // Hide all views
    Object.values(DOM.views).forEach(view => {
      if (view) view.classList.remove("active-view");
    });

    // Show target view
    const target = DOM.views[viewId];
    if (target) {
      target.classList.add("active-view");
      state.currentView = viewId;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Update active state in nav links
    DOM.navLinks.forEach(link => {
      if (link.getAttribute("data-view") === viewId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });

    // Handle view-specific initializations
    if (viewId === "catalog") {
      if (params.category) {
        state.selectedCategoryFilter = params.category;
        updateCategoryRadio(params.category);
      }
      renderCatalog();
    } else if (viewId === "deals") {
      renderDealsView();
    } else if (viewId === "account") {
      renderAccountView();
    } else if (viewId === "checkout") {
      renderCheckoutView();
    }

    // Close mobile drawer if open
    closeMobileDrawer();
    closeCategoryMegamenu();
  }

  function updateCategoryRadio(catVal) {
    Array.from(DOM.categoryRadios).forEach(radio => {
      radio.checked = (radio.value === catVal);
    });
  }

  // =========================================================================
  // 6. PRODUCT RENDERING ENGINE
  // =========================================================================
  function createProductCardHTML(product) {
    const isWishlisted = state.wishlist.includes(product.id);
    const isOutOfStock = product.stockStatus === "out-of-stock";
    const discountPercent = Math.round(((product.mrp - product.price) / product.mrp) * 100);

    let badgeClass = "badge-deal";
    if (product.badge === "new") badgeClass = "badge-new";
    if (product.badge === "hot") badgeClass = "badge-hot";

    let stockText = "In Stock";
    let stockClass = "stock-in";
    if (product.stockStatus === "low-stock") {
      stockText = `Low Stock (${product.stockQuantity} left)`;
      stockClass = "stock-low";
    } else if (isOutOfStock) {
      stockText = "Out of Stock";
      stockClass = "stock-out";
    }

    return `
      <div class="product-card" data-id="${product.id}" id="prodCard-${product.id}">
        <div class="card-badges-row">
          ${product.badge ? `<span class="product-badge ${badgeClass}">${product.badge}</span>` : ''}
        </div>

        <button type="button" class="card-wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}" aria-label="Toggle wishlist">
          <i class="${isWishlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}"></i>
        </button>

        <div class="card-image-box quick-view-trigger" data-id="${product.id}">
          <img src="${product.image}" alt="${product.name}" class="card-product-img" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800&auto=format&fit=crop&q=80'">
        </div>

        <div class="card-content">
          <div class="card-brand-cat">
            <span class="card-brand">${product.brand}</span>
            <span class="card-stock-pill ${stockClass}">${stockText}</span>
          </div>

          <h3 class="card-title quick-view-trigger" data-id="${product.id}" title="${product.name}">${product.name}</h3>

          <div class="card-rating-row">
            <div class="stars-group">
              ${getStarRatingHTML(product.rating)}
            </div>
            <span class="rating-num">${product.rating}</span>
            <span class="reviews-qty">(${product.reviewsCount})</span>
          </div>

          <div class="card-pricing-row">
            <span class="card-price">${formatINR(product.price)}</span>
            <span class="card-old-price">${formatINR(product.mrp)}</span>
            <span class="card-discount">${discountPercent}% OFF</span>
          </div>

          <div class="card-actions">
            <button type="button" class="btn-card-add" data-id="${product.id}" ${isOutOfStock ? 'disabled' : ''}>
              <i class="fa-solid fa-cart-plus"></i> ${isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <button type="button" class="btn-card-view quick-view-trigger" data-id="${product.id}">
              Details
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function getStarRatingHTML(rating) {
    let stars = "";
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    for (let i = 0; i < full; i++) stars += `<i class="fa-solid fa-star"></i>`;
    if (half) stars += `<i class="fa-solid fa-star-half-stroke"></i>`;
    const empty = 5 - full - (half ? 1 : 0);
    for (let i = 0; i < empty; i++) stars += `<i class="fa-regular fa-star"></i>`;
    return stars;
  }

  // Render Home Grids
  function renderHomeGrids() {
    // Featured (Initial Tab: All)
    renderFeaturedProducts("all");

    // Flash Deals Grid (Deals on Home)
    const dealProducts = PRODUCTS_DATA.filter(p => p.isDeal).slice(0, 4);
    if (DOM.dealsGrid) {
      DOM.dealsGrid.innerHTML = dealProducts.map(createProductCardHTML).join("");
    }

    // Popular Grid (Best Sellers)
    const popularProducts = PRODUCTS_DATA.filter(p => p.isBestSeller).slice(0, 4);
    if (DOM.popularGrid) {
      DOM.popularGrid.innerHTML = popularProducts.map(createProductCardHTML).join("");
    }
  }

  function renderFeaturedProducts(categoryFilter = "all") {
    let filtered = PRODUCTS_DATA.filter(p => p.isFeatured);
    if (categoryFilter !== "all") {
      filtered = PRODUCTS_DATA.filter(p => p.category === categoryFilter);
    }
    if (DOM.featuredGrid) {
      DOM.featuredGrid.innerHTML = filtered.slice(0, 8).map(createProductCardHTML).join("");
    }
  }

  function renderDealsView() {
    const deals = PRODUCTS_DATA.filter(p => p.isDeal || p.price < p.mrp * 0.85);
    if (DOM.dealsViewGrid) {
      DOM.dealsViewGrid.innerHTML = deals.map(createProductCardHTML).join("");
    }
  }

  // =========================================================================
  // 7. CATALOGUE FILTERING & SEARCH ENGINE
  // =========================================================================
  function setupBrandFilters() {
    const brands = Array.from(new Set(PRODUCTS_DATA.map(p => p.brand))).sort();
    if (DOM.brandFilterList) {
      DOM.brandFilterList.innerHTML = `
        <label class="checkbox-label">
          <input type="radio" name="filterBrandRadio" value="all" checked>
          <span class="custom-radio"></span>
          <span class="label-text">All Brands</span>
        </label>
        ${brands.map(b => `
          <label class="checkbox-label">
            <input type="radio" name="filterBrandRadio" value="${b}">
            <span class="custom-radio"></span>
            <span class="label-text">${b}</span>
            <span class="count-badge">${PRODUCTS_DATA.filter(p => p.brand === b).length}</span>
          </label>
        `).join("")}
      `;

      DOM.brandFilterList.querySelectorAll("input").forEach(radio => {
        radio.addEventListener("change", (e) => {
          state.selectedBrandFilter = e.target.value;
          renderCatalog();
        });
      });
    }
  }

  function renderCatalog() {
    let result = [...PRODUCTS_DATA];

    // Category Filter
    if (state.selectedCategoryFilter && state.selectedCategoryFilter !== "all") {
      result = result.filter(p => p.category === state.selectedCategoryFilter);
      DOM.catalogBreadcrumbCurrent.textContent = capitalize(state.selectedCategoryFilter);
      DOM.catalogMainTitle.textContent = `${capitalize(state.selectedCategoryFilter)} Store`;
    } else {
      DOM.catalogBreadcrumbCurrent.textContent = "All Electronics";
      DOM.catalogMainTitle.textContent = "Product Catalogue";
    }

    // Brand Filter
    if (state.selectedBrandFilter && state.selectedBrandFilter !== "all") {
      result = result.filter(p => p.brand === state.selectedBrandFilter);
    }

    // Price Filter
    result = result.filter(p => p.price >= state.priceMin && p.price <= state.priceMax);

    // Stock Filter
    if (state.inStockOnly) {
      result = result.filter(p => p.stockStatus !== "out-of-stock");
    }

    // Deals Filter
    if (state.onSaleOnly) {
      result = result.filter(p => p.isDeal || p.price < p.mrp);
    }

    // Rating Filter
    if (state.minRating > 0) {
      result = result.filter(p => p.rating >= state.minRating);
    }

    // Search Query
    if (state.searchQuery.trim() !== "") {
      const q = state.searchQuery.toLowerCase().trim();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (state.sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === "rating-desc") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (state.sortBy === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.sortBy === "discount-desc") {
      result.sort((a, b) => (b.mrp - b.price) - (a.mrp - a.price));
    }

    // Render Count & Chips
    DOM.catalogResultsCount.innerHTML = `Showing <strong>${result.length}</strong> of ${PRODUCTS_DATA.length} products`;
    renderActiveFilterChips();

    // Render Grid or Empty State
    if (result.length === 0) {
      DOM.catalogGrid.style.display = "none";
      DOM.catalogEmptyState.style.display = "block";
    } else {
      DOM.catalogGrid.style.display = "grid";
      DOM.catalogEmptyState.style.display = "none";
      DOM.catalogGrid.innerHTML = result.map(createProductCardHTML).join("");
    }
  }

  function renderActiveFilterChips() {
    let chips = [];
    if (state.selectedCategoryFilter !== "all") {
      chips.push({ label: `Category: ${capitalize(state.selectedCategoryFilter)}`, type: 'category' });
    }
    if (state.selectedBrandFilter !== "all") {
      chips.push({ label: `Brand: ${state.selectedBrandFilter}`, type: 'brand' });
    }
    if (state.priceMax < 300000) {
      chips.push({ label: `Max Price: ${formatINR(state.priceMax)}`, type: 'price' });
    }
    if (state.inStockOnly) {
      chips.push({ label: `In Stock Only`, type: 'stock' });
    }
    if (state.onSaleOnly) {
      chips.push({ label: `Deals Only`, type: 'deal' });
    }
    if (state.minRating > 0) {
      chips.push({ label: `${state.minRating}★ & Above`, type: 'rating' });
    }
    if (state.searchQuery) {
      chips.push({ label: `Search: "${state.searchQuery}"`, type: 'search' });
    }

    DOM.activeFilterChips.innerHTML = chips.map(chip => `
      <span class="filter-chip">
        ${chip.label}
        <button type="button" data-chip-type="${chip.type}"><i class="fa-solid fa-xmark"></i></button>
      </span>
    `).join("");

    DOM.activeFilterChips.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-chip-type");
        if (type === 'category') {
          state.selectedCategoryFilter = "all";
          updateCategoryRadio("all");
        } else if (type === 'brand') {
          state.selectedBrandFilter = "all";
          const bRadio = DOM.brandFilterList.querySelector("input[value='all']");
          if (bRadio) bRadio.checked = true;
        } else if (type === 'price') {
          state.priceMax = 300000;
          DOM.priceSlider.value = 300000;
          DOM.priceSliderVal.textContent = `Max: ${formatINR(300000)}`;
          DOM.priceMaxInput.value = 300000;
        } else if (type === 'stock') {
          state.inStockOnly = false;
          DOM.filterInStockOnly.checked = false;
        } else if (type === 'deal') {
          state.onSaleOnly = false;
          DOM.filterDealsOnly.checked = false;
        } else if (type === 'rating') {
          state.minRating = 0;
          const rRadio = document.querySelector("input[name='filterRatingRadio'][value='0']");
          if (rRadio) rRadio.checked = true;
        } else if (type === 'search') {
          state.searchQuery = "";
          DOM.searchInput.value = "";
          DOM.catalogSearchInput.value = "";
        }
        renderCatalog();
      });
    });
  }

  function resetAllFilters() {
    state.selectedCategoryFilter = "all";
    state.selectedBrandFilter = "all";
    state.priceMin = 0;
    state.priceMax = 300000;
    state.inStockOnly = false;
    state.onSaleOnly = false;
    state.minRating = 0;
    state.searchQuery = "";
    state.sortBy = "featured";

    updateCategoryRadio("all");
    const bRadio = DOM.brandFilterList.querySelector("input[value='all']");
    if (bRadio) bRadio.checked = true;
    DOM.priceSlider.value = 300000;
    DOM.priceSliderVal.textContent = `Max: ${formatINR(300000)}`;
    DOM.priceMinInput.value = 0;
    DOM.priceMaxInput.value = 300000;
    DOM.filterInStockOnly.checked = false;
    DOM.filterDealsOnly.checked = false;
    const rRadio = document.querySelector("input[name='filterRatingRadio'][value='0']");
    if (rRadio) rRadio.checked = true;
    DOM.sortSelect.value = "featured";
    DOM.searchInput.value = "";
    DOM.catalogSearchInput.value = "";
    DOM.searchClearBtn.style.display = "none";

    renderCatalog();
    showToast("All filters have been reset.");
  }

  function capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  // =========================================================================
  // 8. SEARCH & AUTO-SUGGESTIONS
  // =========================================================================
  function setupSearch() {
    const handleSearchInput = (query) => {
      const q = query.trim().toLowerCase();
      if (!q) {
        DOM.searchSuggestions.style.display = "none";
        DOM.searchClearBtn.style.display = "none";
        return;
      }

      DOM.searchClearBtn.style.display = "block";
      const matches = PRODUCTS_DATA.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      ).slice(0, 5);

      if (matches.length > 0) {
        DOM.searchSuggestions.innerHTML = matches.map(p => `
          <div class="suggestion-item" data-id="${p.id}">
            <img src="${p.image}" class="sugg-img" alt="${p.name}">
            <div class="sugg-info">
              <div class="sugg-title">${p.name}</div>
              <div class="sugg-meta">${p.brand} • ${capitalize(p.category)}</div>
            </div>
            <div class="sugg-price">${formatINR(p.price)}</div>
          </div>
        `).join("");
        DOM.searchSuggestions.style.display = "block";

        DOM.searchSuggestions.querySelectorAll(".suggestion-item").forEach(item => {
          item.addEventListener("click", () => {
            const pid = parseInt(item.getAttribute("data-id"));
            openProductDetailModal(pid);
            DOM.searchSuggestions.style.display = "none";
          });
        });
      } else {
        DOM.searchSuggestions.innerHTML = `
          <div style="padding: 1rem; text-align: center; color: var(--text-muted); font-size: 0.88rem;">
            No products found for "<strong>${escapeHtml(query)}</strong>"
          </div>
        `;
        DOM.searchSuggestions.style.display = "block";
      }
    };

    DOM.searchInput.addEventListener("input", (e) => handleSearchInput(e.target.value));

    DOM.searchClearBtn.addEventListener("click", () => {
      DOM.searchInput.value = "";
      DOM.searchSuggestions.style.display = "none";
      DOM.searchClearBtn.style.display = "none";
      state.searchQuery = "";
      if (state.currentView === "catalog") renderCatalog();
    });

    document.addEventListener("click", (e) => {
      if (!DOM.searchForm.contains(e.target) && !DOM.searchSuggestions.contains(e.target)) {
        DOM.searchSuggestions.style.display = "none";
      }
    });

    DOM.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = DOM.searchInput.value.trim();
      state.searchQuery = val;
      DOM.searchSuggestions.style.display = "none";
      navigateToView("catalog");
      renderCatalog();
    });

    DOM.mobileSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = DOM.mobileSearchInput.value.trim();
      state.searchQuery = val;
      DOM.searchInput.value = val;
      closeMobileDrawer();
      navigateToView("catalog");
      renderCatalog();
    });

    DOM.catalogSearchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });
  }

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // =========================================================================
  // 9. SHOPPING CART SYSTEM & DRAWER
  // =========================================================================
  function addToCart(productId, quantity = 1, color = null) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    if (product.stockStatus === "out-of-stock") {
      showToast(`Sorry, ${product.name} is currently out of stock.`, "error");
      return;
    }

    const defaultColor = color || (product.colors && product.colors.length > 0 ? product.colors[0] : "Default");
    const existingIndex = state.cart.findIndex(item => item.productId === productId && item.color === defaultColor);

    if (existingIndex > -1) {
      const newQty = state.cart[existingIndex].quantity + quantity;
      if (product.stockQuantity && newQty > product.stockQuantity) {
        showToast(`Cannot add more. Max available stock is ${product.stockQuantity}.`, "warning");
        return;
      }
      state.cart[existingIndex].quantity = newQty;
    } else {
      state.cart.push({ productId, quantity, color: defaultColor });
    }

    saveToStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();
    showToast(`Added "${product.name}" to cart!`, "success");
    openCartDrawer();
  }

  function removeFromCart(index) {
    const item = state.cart[index];
    const product = PRODUCTS_DATA.find(p => p.id === item.productId);
    state.cart.splice(index, 1);
    saveToStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();
    if (product) showToast(`Removed "${product.name}" from cart.`, "warning");
  }

  function updateCartQuantity(index, delta) {
    const item = state.cart[index];
    const product = PRODUCTS_DATA.find(p => p.id === item.productId);
    if (!item || !product) return;

    const newQty = item.quantity + delta;
    if (newQty <= 0) {
      removeFromCart(index);
      return;
    }

    if (product.stockQuantity && newQty > product.stockQuantity) {
      showToast(`Only ${product.stockQuantity} units available in stock.`, "warning");
      return;
    }

    item.quantity = newQty;
    saveToStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();
  }

  function getCartCalculations() {
    let subtotal = 0;
    let totalItems = 0;

    state.cart.forEach(item => {
      const p = PRODUCTS_DATA.find(x => x.id === item.productId);
      if (p) {
        subtotal += p.price * item.quantity;
        totalItems += item.quantity;
      }
    });

    let discount = 0;
    if (state.appliedCoupon === "TECH10") {
      discount = Math.round(subtotal * 0.10);
    } else if (state.appliedCoupon === "WELCOME500") {
      discount = Math.min(500, subtotal);
    }

    const shipping = subtotal > 999 || subtotal === 0 ? 0 : 99;
    const finalTotal = Math.max(0, subtotal - discount + shipping);
    const tax = Math.round((subtotal - discount) * 0.18); // Simulated 18% GST included

    return { subtotal, totalItems, discount, shipping, finalTotal, tax };
  }

  function updateCartUI() {
    const { subtotal, totalItems, discount, shipping, finalTotal } = getCartCalculations();

    // Badges & Counters
    DOM.cartBadge.textContent = totalItems;
    DOM.cartDrawerItemCount.textContent = totalItems;
    DOM.cartTotalPreview.textContent = formatINR(finalTotal);

    // Free Shipping Progress
    const freeThreshold = 999;
    if (subtotal >= freeThreshold || totalItems === 0) {
      DOM.shippingMeterFill.style.width = "100%";
      DOM.shippingMeterText.innerHTML = `<i class="fa-solid fa-circle-check text-success"></i> <strong>You qualify for FREE Nationwide Delivery!</strong>`;
    } else {
      const percent = Math.min(100, Math.round((subtotal / freeThreshold) * 100));
      const remaining = freeThreshold - subtotal;
      DOM.shippingMeterFill.style.width = `${percent}%`;
      DOM.shippingMeterText.innerHTML = `Add <strong>${formatINR(remaining)}</strong> more for <strong>FREE Delivery</strong>!`;
    }

    // Render Drawer Items
    if (state.cart.length === 0) {
      DOM.cartItemsBody.style.display = "none";
      DOM.cartDrawerFooter.style.display = "none";
      DOM.cartEmptyState.style.display = "block";
    } else {
      DOM.cartItemsBody.style.display = "block";
      DOM.cartDrawerFooter.style.display = "block";
      DOM.cartEmptyState.style.display = "none";

      DOM.cartItemsBody.innerHTML = state.cart.map((item, idx) => {
        const p = PRODUCTS_DATA.find(x => x.id === item.productId);
        if (!p) return '';
        return `
          <div class="cart-item-row" data-cart-index="${idx}">
            <img src="${p.image}" class="cart-item-img" alt="${p.name}">
            <div class="cart-item-details">
              <h4>${p.name}</h4>
              <div style="font-size: 0.75rem; color: var(--text-muted);">${item.color || 'Standard'}</div>
              <div class="cart-item-price">${formatINR(p.price)}</div>
              <div class="cart-item-controls">
                <div class="cart-qty-toggle">
                  <button type="button" class="cart-qty-btn btn-qty-minus" data-index="${idx}" aria-label="Decrease quantity">−</button>
                  <span class="cart-qty-val">${item.quantity}</span>
                  <button type="button" class="cart-qty-btn btn-qty-plus" data-index="${idx}" aria-label="Increase quantity">+</button>
                </div>
              </div>
            </div>
            <button type="button" class="cart-remove-btn btn-remove-item" data-index="${idx}" title="Remove item" aria-label="Remove item">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        `;
      }).join("");

      // Attach Drawer Item Listeners
      DOM.cartItemsBody.querySelectorAll(".btn-qty-minus").forEach(btn => {
        btn.addEventListener("click", () => updateCartQuantity(parseInt(btn.getAttribute("data-index")), -1));
      });
      DOM.cartItemsBody.querySelectorAll(".btn-qty-plus").forEach(btn => {
        btn.addEventListener("click", () => updateCartQuantity(parseInt(btn.getAttribute("data-index")), 1));
      });
      DOM.cartItemsBody.querySelectorAll(".btn-remove-item").forEach(btn => {
        btn.addEventListener("click", () => removeFromCart(parseInt(btn.getAttribute("data-index"))));
      });
    }

    // Totals in Drawer
    DOM.cartDrawerSubtotal.textContent = formatINR(subtotal);
    if (discount > 0) {
      DOM.cartDrawerDiscountRow.style.display = "flex";
      DOM.cartDrawerDiscountVal.textContent = `-${formatINR(discount)}`;
    } else {
      DOM.cartDrawerDiscountRow.style.display = "none";
    }

    DOM.cartDrawerShipping.textContent = shipping === 0 ? "FREE" : formatINR(shipping);
    DOM.cartDrawerFinalTotal.textContent = formatINR(finalTotal);

    // Coupon UI
    if (state.appliedCoupon) {
      DOM.appliedCouponPill.style.display = "flex";
      DOM.appliedCouponLabel.innerHTML = `<i class="fa-solid fa-tag"></i> Coupon <strong>${state.appliedCoupon}</strong> Applied (-${discount > 0 ? formatINR(discount) : '10%'})`;
    } else {
      DOM.appliedCouponPill.style.display = "none";
    }
  }

  function openCartDrawer() {
    DOM.cartDrawer.classList.add("open");
    DOM.cartDrawerOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeCartDrawer() {
    DOM.cartDrawer.classList.remove("open");
    DOM.cartDrawerOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  // =========================================================================
  // 10. WISHLIST SYSTEM
  // =========================================================================
  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    const product = PRODUCTS_DATA.find(p => p.id === productId);

    if (idx > -1) {
      state.wishlist.splice(idx, 1);
      showToast(`Removed "${product ? product.name : 'Product'}" from wishlist.`, "warning");
    } else {
      state.wishlist.push(productId);
      showToast(`Added "${product ? product.name : 'Product'}" to wishlist!`, "success");
    }

    saveToStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
    updateWishlistUI();
    
    // Refresh open modal or views
    if (state.activeModalProductId === productId) {
      updateModalWishlistIcon();
    }
    if (state.currentView === "account") {
      renderAccountWishlist();
    }
    // Update card icons on page
    document.querySelectorAll(`.card-wishlist-btn[data-id="${productId}"]`).forEach(btn => {
      const active = state.wishlist.includes(productId);
      btn.className = `card-wishlist-btn ${active ? 'active' : ''}`;
      btn.innerHTML = `<i class="${active ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}"></i>`;
    });
  }

  function updateWishlistUI() {
    DOM.wishlistBadge.textContent = state.wishlist.length;
    DOM.accountWishlistCount.textContent = state.wishlist.length;
  }

  // =========================================================================
  // 11. PRODUCT DETAIL MODAL & REVIEWS
  // =========================================================================
  function openProductDetailModal(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    state.activeModalProductId = productId;
    state.modalQuantity = 1;
    DOM.modalQtyInput.value = 1;

    DOM.modalProductImg.src = product.image;
    DOM.modalProductImg.alt = product.name;
    DOM.modalProductTitle.textContent = product.name;
    DOM.modalProductBrand.textContent = product.brand;
    DOM.modalProductCategory.textContent = capitalize(product.category);
    DOM.modalRatingScore.textContent = product.rating;
    DOM.modalReviewsCount.textContent = `(${product.reviewsCount} Customer Reviews)`;
    DOM.modalRatingStars.innerHTML = getStarRatingHTML(product.rating);

    DOM.modalPriceCurrent.textContent = formatINR(product.price);
    DOM.modalPriceMrp.textContent = formatINR(product.mrp);
    const savings = product.mrp - product.price;
    const savePercent = Math.round((savings / product.mrp) * 100);
    DOM.modalDiscountPill.textContent = `Save ${formatINR(savings)} (${savePercent}% OFF)`;
    DOM.modalProductDesc.textContent = product.description;

    // Stock Badge
    if (product.stockStatus === "out-of-stock") {
      DOM.modalStockBadge.textContent = "Out of Stock";
      DOM.modalStockBadge.style.background = "#FEE2E2";
      DOM.modalStockBadge.style.color = "#DC2626";
      DOM.modalAddToCartBtn.disabled = true;
      DOM.modalBuyNowBtn.disabled = true;
    } else if (product.stockStatus === "low-stock") {
      DOM.modalStockBadge.textContent = `Low Stock (${product.stockQuantity} units left)`;
      DOM.modalStockBadge.style.background = "#FEF3C7";
      DOM.modalStockBadge.style.color = "#D97706";
      DOM.modalAddToCartBtn.disabled = false;
      DOM.modalBuyNowBtn.disabled = false;
    } else {
      DOM.modalStockBadge.textContent = "In Stock & Ready to Ship";
      DOM.modalStockBadge.style.background = "#D1FAE5";
      DOM.modalStockBadge.style.color = "#047857";
      DOM.modalAddToCartBtn.disabled = false;
      DOM.modalBuyNowBtn.disabled = false;
    }

    // Specifications
    if (product.specs) {
      DOM.modalSpecsTable.innerHTML = Object.entries(product.specs).map(([key, val]) => `
        <div class="spec-row">
          <span class="spec-name">${key}</span>
          <span class="spec-val">${val}</span>
        </div>
      `).join("");
    } else {
      DOM.modalSpecsTable.innerHTML = `<div class="spec-row">Standard genuine manufacturer warranty included.</div>`;
    }

    // Colors
    if (product.colors && product.colors.length > 0) {
      state.selectedModalColor = product.colors[0];
      DOM.modalSelectedColor.textContent = state.selectedModalColor;
      DOM.modalColorOptions.innerHTML = product.colors.map((c, i) => `
        <button type="button" class="color-pill ${i === 0 ? 'active' : ''}" data-color="${c}">${c}</button>
      `).join("");

      DOM.modalColorOptions.querySelectorAll(".color-pill").forEach(pill => {
        pill.addEventListener("click", () => {
          DOM.modalColorOptions.querySelectorAll(".color-pill").forEach(p => p.classList.remove("active"));
          pill.classList.add("active");
          state.selectedModalColor = pill.getAttribute("data-color");
          DOM.modalSelectedColor.textContent = state.selectedModalColor;
        });
      });
    }

    // Thumbnails
    DOM.modalThumbnails.innerHTML = `
      <img src="${product.image}" class="modal-thumb active" alt="Angle 1">
      <img src="${product.image}" class="modal-thumb" style="filter: hue-rotate(45deg);" alt="Angle 2">
      <img src="${product.image}" class="modal-thumb" style="filter: brightness(0.9);" alt="Angle 3">
    `;
    DOM.modalThumbnails.querySelectorAll(".modal-thumb").forEach(thumb => {
      thumb.addEventListener("click", () => {
        DOM.modalThumbnails.querySelectorAll(".modal-thumb").forEach(t => t.classList.remove("active"));
        thumb.classList.add("active");
        DOM.modalProductImg.src = thumb.src;
      });
    });

    updateModalWishlistIcon();
    renderProductReviews(productId);
    renderRelatedProducts(product);

    DOM.pincodeFeedback.style.display = "none";
    DOM.pincodeCheckInput.value = "";
    DOM.addReviewForm.style.display = "none";

    DOM.productModalBackdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeProductDetailModal() {
    DOM.productModalBackdrop.classList.remove("active");
    document.body.style.overflow = "";
    state.activeModalProductId = null;
  }

  function updateModalWishlistIcon() {
    const isWish = state.wishlist.includes(state.activeModalProductId);
    DOM.modalWishlistToggleBtn.className = `btn-wishlist-toggle ${isWish ? 'active' : ''}`;
    DOM.modalWishlistIcon.className = isWish ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
  }

  function renderProductReviews(productId) {
    const customList = state.customReviews[productId] || [];
    const allReviews = [...customList, ...SAMPLE_REVIEWS];

    DOM.modalProductReviewsList.innerHTML = allReviews.map(r => `
      <div class="review-item">
        <div class="review-item-head">
          <span>${r.author}</span>
          <span style="color: #F59E0B;">${getStarRatingHTML(r.rating)}</span>
        </div>
        <p style="color: var(--text-muted); font-size: 0.85rem; margin-top: 0.2rem;">${r.text}</p>
        <small style="color: var(--text-light); font-size: 0.72rem;">${r.date}</small>
      </div>
    `).join("");
  }

  function renderRelatedProducts(currentProduct) {
    const related = PRODUCTS_DATA.filter(p => p.category === currentProduct.category && p.id !== currentProduct.id).slice(0, 3);
    DOM.modalRelatedProductsRow.innerHTML = related.map(p => `
      <div class="product-card" style="padding: 0.85rem;">
        <div class="card-image-box quick-view-trigger" data-id="${p.id}" style="height: 120px;">
          <img src="${p.image}" class="card-product-img" alt="${p.name}">
        </div>
        <h4 class="card-title quick-view-trigger" data-id="${p.id}" style="font-size: 0.88rem; height: 2.4rem;">${p.name}</h4>
        <div class="card-pricing-row" style="margin: 0.5rem 0;">
          <span class="card-price" style="font-size: 1rem;">${formatINR(p.price)}</span>
        </div>
        <button type="button" class="btn btn-outline btn-xs btn-block quick-view-trigger" data-id="${p.id}">View Gadget</button>
      </div>
    `).join("");
  }

  // =========================================================================
  // 12. CHECKOUT ENGINE (Simulation)
  // =========================================================================
  function renderCheckoutView() {
    if (state.cart.length === 0) {
      showToast("Your cart is empty. Add products before checking out.", "warning");
      navigateToView("catalog");
      return;
    }

    const { subtotal, totalItems, discount, shipping, finalTotal, tax } = getCartCalculations();

    DOM.checkoutItemCount.textContent = totalItems;
    DOM.checkoutSubtotal.textContent = formatINR(subtotal);
    DOM.checkoutShipping.textContent = shipping === 0 ? "FREE" : formatINR(shipping);
    DOM.checkoutTax.textContent = formatINR(tax);
    DOM.checkoutFinalTotal.textContent = formatINR(finalTotal);
    DOM.codAmountPreview.textContent = formatINR(finalTotal);
    DOM.placeOrderBtnText.innerHTML = `<i class="fa-solid fa-lock"></i> Confirm & Place Simulated Order (${formatINR(finalTotal)})`;

    if (discount > 0) {
      DOM.checkoutDiscountRow.style.display = "flex";
      DOM.checkoutDiscountVal.textContent = `-${formatINR(discount)}`;
    } else {
      DOM.checkoutDiscountRow.style.display = "none";
    }

    // Render Preview items in sidebar
    DOM.checkoutItemsList.innerHTML = state.cart.map(item => {
      const p = PRODUCTS_DATA.find(x => x.id === item.productId);
      if (!p) return '';
      return `
        <div class="checkout-item-mini">
          <img src="${p.image}" alt="${p.name}">
          <div class="checkout-item-meta">
            <div class="checkout-item-title">${p.name}</div>
            <div class="checkout-item-qty">Qty: ${item.quantity} • ${item.color || 'Default'}</div>
          </div>
          <div class="checkout-item-val">${formatINR(p.price * item.quantity)}</div>
        </div>
      `;
    }).join("");
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();

    // Validation
    const name = document.getElementById("checkoutFullName").value.trim();
    const phone = document.getElementById("checkoutPhone").value.trim();
    const email = document.getElementById("checkoutEmail").value.trim();
    const address = document.getElementById("checkoutAddress").value.trim();
    const city = document.getElementById("checkoutCity").value.trim();
    const stateVal = document.getElementById("checkoutState").value.trim();
    const pincode = document.getElementById("checkoutPincode").value.trim();

    let isValid = true;

    const validateField = (id, validCondition) => {
      const parent = document.getElementById(id).closest(".form-group");
      if (!validCondition) {
        parent.classList.add("has-error");
        isValid = false;
      } else {
        parent.classList.remove("has-error");
      }
    };

    validateField("checkoutFullName", name.length >= 2);
    validateField("checkoutPhone", /^\d{10}$/.test(phone));
    validateField("checkoutEmail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    validateField("checkoutAddress", address.length >= 5);
    validateField("checkoutCity", city.length >= 2);
    validateField("checkoutPincode", /^\d{6}$/.test(pincode));

    if (!isValid) {
      showToast("Please fill in all mandatory shipping fields correctly.", "error");
      return;
    }

    // Payment Method
    const payMethodRadio = document.querySelector("input[name='paymentMethodRadio']:checked");
    const payMethod = payMethodRadio ? payMethodRadio.value : "upi";

    let payDisplay = "UPI (Instant Simulation)";
    if (payMethod === "card") payDisplay = "Credit / Debit Card";
    if (payMethod === "netbanking") payDisplay = "Net Banking";
    if (payMethod === "cod") payDisplay = "Cash on Delivery";

    // Simulate Processing Loader
    DOM.placeOrderBtnText.style.display = "none";
    DOM.placeOrderBtnLoader.style.display = "inline-flex";
    DOM.placeOrderSubmitBtn.disabled = true;

    setTimeout(() => {
      const generatedOrderId = `TW-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
      const { finalTotal } = getCartCalculations();

      const newOrder = {
        orderId: generatedOrderId,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        items: state.cart.map(item => {
          const p = PRODUCTS_DATA.find(x => x.id === item.productId);
          return {
            productId: item.productId,
            name: p ? p.name : "Gadget",
            quantity: item.quantity,
            price: p ? p.price : 0,
            image: p ? p.image : ""
          };
        }),
        total: finalTotal,
        status: "Order Confirmed",
        method: payDisplay,
        address: `${address}, ${city}, ${stateVal} - ${pincode}`
      };

      // Save to Orders
      state.orders.unshift(newOrder);
      saveToStorage(STORAGE_KEYS.ORDERS, state.orders);

      // Clear Cart
      state.cart = [];
      saveToStorage(STORAGE_KEYS.CART, state.cart);
      updateCartUI();

      // Reset Button
      DOM.placeOrderBtnText.style.display = "inline-flex";
      DOM.placeOrderBtnLoader.style.display = "none";
      DOM.placeOrderSubmitBtn.disabled = false;

      // Populate Success Confirmation View
      DOM.confOrderId.textContent = newOrder.orderId;
      DOM.confOrderDate.textContent = newOrder.date;
      DOM.confOrderTotal.textContent = formatINR(newOrder.total);
      DOM.confOrderMethod.textContent = newOrder.method;

      DOM.confItemsList.innerHTML = newOrder.items.map(item => `
        <div class="conf-item-row">
          <span><strong>${item.name}</strong> × ${item.quantity}</span>
          <span style="font-weight: 700;">${formatINR(item.price * item.quantity)}</span>
        </div>
      `).join("");

      navigateToView("orderSuccess");
      showToast("Order placed successfully! Confirmation generated.", "success");
    }, 1200);
  }

  // =========================================================================
  // 13. USER ACCOUNT & ORDER TRACKING VIEWS
  // =========================================================================
  function renderAccountView() {
    DOM.accountOrdersCount.textContent = state.orders.length;
    DOM.accountWishlistCount.textContent = state.wishlist.length;

    // Profile Details
    DOM.accountUserName.textContent = state.user.name;
    DOM.accountUserEmail.textContent = state.user.email;
    DOM.accountUserPhone.textContent = state.user.phone;
    DOM.accountAvatar.textContent = state.user.name.split(" ").map(n => n[0]).join("").toUpperCase();

    // Render Orders
    if (state.orders.length === 0) {
      DOM.ordersListContainer.innerHTML = `
        <div class="empty-state-card" style="padding: 2rem;">
          <i class="fa-solid fa-box-open" style="font-size: 2.5rem; color: var(--text-light); margin-bottom: 0.5rem;"></i>
          <h4>No Orders Yet</h4>
          <p>You haven't placed any electronics orders with us yet.</p>
        </div>
      `;
    } else {
      DOM.ordersListContainer.innerHTML = state.orders.map(order => `
        <div class="order-card-item">
          <div class="order-card-top">
            <div>
              <span class="order-id-tag">Order #${order.orderId}</span>
              <span class="order-date-tag">• Placed on ${order.date}</span>
            </div>
            <span class="badge-pill bg-blue-subtle"><i class="fa-solid fa-truck-fast"></i> ${order.status}</span>
          </div>

          <div class="order-card-products">
            ${order.items.map(it => `
              <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
                <span><strong>${it.name}</strong> (Qty: ${it.quantity})</span>
                <span style="font-weight: 700;">${formatINR(it.price * it.quantity)}</span>
              </div>
            `).join("")}
          </div>

          <div class="order-card-bottom">
            <div>
              <span style="font-size: 0.85rem; color: var(--text-muted);">Total Amount: </span>
              <strong style="font-size: 1.1rem; color: var(--primary-dark);">${formatINR(order.total)}</strong>
              <span style="font-size: 0.78rem; color: var(--text-muted);"> (${order.method})</span>
            </div>
            <div style="display: flex; gap: 0.5rem;">
              <button type="button" class="btn btn-outline btn-xs btn-track-order" data-order-id="${order.orderId}">
                <i class="fa-solid fa-location-crosshairs"></i> Track
              </button>
              <button type="button" class="btn btn-secondary btn-xs btn-print-order" data-order-id="${order.orderId}">
                <i class="fa-solid fa-print"></i> Invoice
              </button>
            </div>
          </div>
        </div>
      `).join("");

      DOM.ordersListContainer.querySelectorAll(".btn-track-order").forEach(b => {
        b.addEventListener("click", () => {
          const oid = b.getAttribute("data-order-id");
          DOM.trackOrderIdInput.value = oid;
          navigateToView("trackOrder");
          executeOrderTracking(oid);
        });
      });

      DOM.ordersListContainer.querySelectorAll(".btn-print-order").forEach(b => {
        b.addEventListener("click", () => {
          const oid = b.getAttribute("data-order-id");
          openInvoiceModal(oid);
        });
      });
    }

    // Render Wishlist in Account
    renderAccountWishlist();
    renderSavedAddresses();
  }

  function renderAccountWishlist() {
    const wishProducts = PRODUCTS_DATA.filter(p => state.wishlist.includes(p.id));
    if (wishProducts.length === 0) {
      DOM.accountWishlistGrid.innerHTML = `
        <div class="empty-state-card" style="grid-column: 1 / -1; padding: 2rem;">
          <i class="fa-regular fa-heart" style="font-size: 2.5rem; color: var(--text-light); margin-bottom: 0.5rem;"></i>
          <h4>Your Wishlist is Empty</h4>
          <p>Click the heart icon on any gadget to save it here.</p>
        </div>
      `;
    } else {
      DOM.accountWishlistGrid.innerHTML = wishProducts.map(createProductCardHTML).join("");
    }
  }

  function renderSavedAddresses() {
    DOM.savedAddressesGrid.innerHTML = state.addresses.map(addr => `
      <div class="address-card ${addr.isDefault ? 'default-addr' : ''}">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
          <span class="addr-badge">${addr.label}</span>
          ${addr.isDefault ? '<span class="badge-mini bg-emerald-subtle">Default</span>' : ''}
        </div>
        <p style="font-size: 0.9rem; font-weight: 700; color: var(--primary-dark);">${state.user.name}</p>
        <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.4; margin: 0.25rem 0;">${addr.street}, ${addr.city}, ${addr.state} - ${addr.pincode}</p>
        <p style="font-size: 0.82rem; color: var(--text-muted);"><i class="fa-solid fa-phone"></i> ${state.user.phone}</p>
      </div>
    `).join("");
  }

  function executeOrderTracking(orderId) {
    const cleanId = orderId.trim().toUpperCase();
    const order = state.orders.find(o => o.orderId.toUpperCase() === cleanId) || state.orders[0];

    if (!order) {
      showToast("Order ID not found in tracking records.", "error");
      return;
    }

    DOM.trackResultOrderId.textContent = `Order #${order.orderId}`;
    DOM.trackResultTitle.textContent = `Package ${order.status}`;
    DOM.trackingResultCard.style.display = "block";

    DOM.trackItemsSummary.innerHTML = `
      <h4 style="font-size: 1rem; font-weight: 800; margin: 1.5rem 0 0.75rem 0;">Package Contents:</h4>
      ${order.items.map(it => `
        <div style="display: flex; justify-content: space-between; font-size: 0.88rem; border-bottom: 1px solid var(--bg-muted); padding: 0.35rem 0;">
          <span>${it.name} × ${it.quantity}</span>
          <strong>${formatINR(it.price * it.quantity)}</strong>
        </div>
      `).join("")}
      <div style="font-size: 0.82rem; color: var(--text-muted); margin-top: 0.75rem;">
        <i class="fa-solid fa-location-dot"></i> Destination: <strong>${order.address}</strong>
      </div>
    `;
  }

  function openInvoiceModal(orderId) {
    const order = state.orders.find(o => o.orderId === orderId) || state.orders[0];
    if (!order) return;

    DOM.invoicePrintableArea.innerHTML = `
      <div style="text-align: center; border-bottom: 2px solid var(--primary-dark); padding-bottom: 1rem; margin-bottom: 1.5rem;">
        <h2 style="color: var(--primary-dark); font-weight: 900; margin: 0;">TECHWORLD ELECTRONICS & GADGETS</h2>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">GSTIN: 29AABCT1332M1ZG • Authorised E-Commerce Partner</p>
        <p style="font-size: 0.85rem; color: var(--text-muted);">Outer Ring Road, Bellandur, Bengaluru, Karnataka 560103</p>
      </div>

      <div style="display: flex; justify-content: space-between; font-size: 0.88rem; margin-bottom: 1.5rem;">
        <div>
          <strong>Billed & Shipped To:</strong><br>
          ${state.user.name}<br>
          ${order.address}<br>
          Phone: ${state.user.phone}<br>
          Email: ${state.user.email}
        </div>
        <div style="text-align: right;">
          <strong>Invoice No:</strong> INV-${order.orderId}<br>
          <strong>Order Date:</strong> ${order.date}<br>
          <strong>Payment Mode:</strong> ${order.method}<br>
          <strong>Status:</strong> Completed / Verified
        </div>
      </div>

      <table style="width: 100%; border-collapse: collapse; font-size: 0.88rem; margin-bottom: 1.5rem;">
        <thead>
          <tr style="background: var(--bg-muted); border-bottom: 1.5px solid var(--border-color); text-align: left;">
            <th style="padding: 8px;">Item Description</th>
            <th style="padding: 8px; text-align: center;">Qty</th>
            <th style="padding: 8px; text-align: right;">Unit Price</th>
            <th style="padding: 8px; text-align: right;">Total Amount</th>
          </tr>
        </thead>
        <tbody>
          ${order.items.map(it => `
            <tr style="border-bottom: 1px solid var(--border-color);">
              <td style="padding: 8px;"><strong>${it.name}</strong><br><small style="color: var(--text-muted);">HSN: 8517 / 1-Yr Genuine Warranty</small></td>
              <td style="padding: 8px; text-align: center;">${it.quantity}</td>
              <td style="padding: 8px; text-align: right;">${formatINR(it.price)}</td>
              <td style="padding: 8px; text-align: right;">${formatINR(it.price * it.quantity)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <div style="display: flex; justify-content: flex-end;">
        <div style="width: 250px; font-size: 0.9rem;">
          <div style="display: flex; justify-content: space-between; padding: 4px 0;"><span>Subtotal:</span> <strong>${formatINR(order.total)}</strong></div>
          <div style="display: flex; justify-content: space-between; padding: 4px 0;"><span>GST (18% Incl.):</span> <strong>${formatINR(Math.round(order.total * 0.18))}</strong></div>
          <div style="display: flex; justify-content: space-between; padding: 4px 0;"><span>Shipping:</span> <strong style="color: var(--success);">FREE</strong></div>
          <div style="display: flex; justify-content: space-between; padding: 8px 0; border-top: 2px solid var(--primary-dark); font-size: 1.1rem;">
            <span>Grand Total:</span> <strong style="color: var(--primary-dark);">${formatINR(order.total)}</strong>
          </div>
        </div>
      </div>

      <div style="margin-top: 2rem; border-top: 1px dashed var(--border-color); padding-top: 1rem; font-size: 0.75rem; color: var(--text-muted); text-align: center;">
        This is a computer-generated tax invoice and requires no physical signature. Thank you for shopping with TechWorld!
      </div>
    `;

    DOM.invoiceModalBackdrop.classList.add("active");
  }

  // =========================================================================
  // 14. AUTHENTICATION & LOGIN SIMULATION
  // =========================================================================
  function openAuthModal(initialTab = "login") {
    if (initialTab === "register") {
      DOM.authTabRegister.classList.add("active");
      DOM.authTabLogin.classList.remove("active");
      DOM.registerForm.style.display = "block";
      DOM.loginForm.style.display = "none";
      document.getElementById("authModalTitle").textContent = "Create TechWorld Account";
    } else {
      DOM.authTabLogin.classList.add("active");
      DOM.authTabRegister.classList.remove("active");
      DOM.loginForm.style.display = "block";
      DOM.registerForm.style.display = "none";
      document.getElementById("authModalTitle").textContent = "Welcome to TechWorld";
    }
    DOM.authModalBackdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeAuthModal() {
    DOM.authModalBackdrop.classList.remove("active");
    document.body.style.overflow = "";
  }

  function performLogin(email, name = "John Doe") {
    state.user = {
      isLoggedIn: true,
      name: name,
      email: email,
      phone: "+91 98765 43210",
      memberTier: "VIP Gold"
    };
    saveToStorage(STORAGE_KEYS.USER, state.user);
    updateUserAuthUI();
    closeAuthModal();
    showToast(`Welcome back, ${state.user.name}!`, "success");
  }

  function updateUserAuthUI() {
    if (state.user && state.user.isLoggedIn) {
      DOM.userGreetingLabel.textContent = state.user.name.split(" ")[0];
      DOM.mobileUserName.textContent = state.user.name;
      DOM.mobileAccountActionBtn.textContent = "My Account & Orders";
    } else {
      DOM.userGreetingLabel.textContent = "Sign In";
      DOM.mobileUserName.textContent = "Guest User";
      DOM.mobileAccountActionBtn.textContent = "Sign In / Register";
    }
  }

  // =========================================================================
  // 15. DRAWERS & UI INTERACTIONS
  // =========================================================================
  function openMobileDrawer() {
    DOM.mobileDrawer.classList.add("open");
    DOM.mobileDrawerOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeMobileDrawer() {
    DOM.mobileDrawer.classList.remove("open");
    DOM.mobileDrawerOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  function toggleCategoryMegamenu() {
    const parent = DOM.browseCategoryBtn.closest(".nav-dropdown-wrapper");
    parent.classList.toggle("category-dropdown-open");
  }

  function closeCategoryMegamenu() {
    const parent = DOM.browseCategoryBtn.closest(".nav-dropdown-wrapper");
    if (parent) parent.classList.remove("category-dropdown-open");
  }

  // Countdown timer simulation for Flash Deals
  function startFlashTimer() {
    let hours = 8, minutes = 45, seconds = 30;
    setInterval(() => {
      if (seconds > 0) {
        seconds--;
      } else {
        seconds = 59;
        if (minutes > 0) {
          minutes--;
        } else {
          minutes = 59;
          if (hours > 0) hours--;
        }
      }
      const elH = document.getElementById("timerHours");
      const elM = document.getElementById("timerMinutes");
      const elS = document.getElementById("timerSeconds");
      if (elH) elH.textContent = String(hours).padStart(2, '0');
      if (elM) elM.textContent = String(minutes).padStart(2, '0');
      if (elS) elS.textContent = String(seconds).padStart(2, '0');
    }, 1000);
  }

  // =========================================================================
  // 16. EVENT ATTACHMENTS & INITIALIZATION
  // =========================================================================
  function attachEventListeners() {
    // Navigation Links
    document.querySelectorAll("[data-view]").forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const view = link.getAttribute("data-view");
        const category = link.getAttribute("data-category");
        navigateToView(view, { category });
      });
    });

    // Category Cards on Home
    document.querySelectorAll(".category-card").forEach(card => {
      card.addEventListener("click", () => {
        const cat = card.getAttribute("data-category");
        navigateToView("catalog", { category: cat });
      });
    });

    // Megamenu Items
    DOM.categoryMegamenu.querySelectorAll(".mega-item").forEach(item => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const cat = item.getAttribute("data-category");
        navigateToView("catalog", { category: cat });
      });
    });

    // Global Delegated Click for Product Cards (Add to Cart, Quick View, Wishlist)
    document.addEventListener("click", (e) => {
      // Add to Cart
      const addBtn = e.target.closest(".btn-card-add");
      if (addBtn) {
        e.stopPropagation();
        const pid = parseInt(addBtn.getAttribute("data-id"));
        addToCart(pid, 1);
        return;
      }

      // Wishlist Toggle
      const wishBtn = e.target.closest(".card-wishlist-btn");
      if (wishBtn) {
        e.stopPropagation();
        const pid = parseInt(wishBtn.getAttribute("data-id"));
        toggleWishlist(pid);
        return;
      }

      // Quick View / Open Details
      const viewTrigger = e.target.closest(".quick-view-trigger");
      if (viewTrigger) {
        e.stopPropagation();
        const pid = parseInt(viewTrigger.getAttribute("data-id"));
        openProductDetailModal(pid);
        return;
      }
    });

    // Hero Quick Actions
    if (DOM.heroShopNowBtn) DOM.heroShopNowBtn.addEventListener("click", () => navigateToView("catalog"));
    if (DOM.heroDealsBtn) DOM.heroDealsBtn.addEventListener("click", () => navigateToView("deals"));
    if (DOM.exploreAllCatalogBtn) DOM.exploreAllCatalogBtn.addEventListener("click", () => navigateToView("catalog"));
    const heroQuickAdd = document.getElementById("heroQuickAddBtn");
    if (heroQuickAdd) heroQuickAdd.addEventListener("click", () => addToCart(1, 1, "Natural Titanium"));

    // Filter Tabs on Home
    document.querySelectorAll("#featuredFilterTabs .tab-pill").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("#featuredFilterTabs .tab-pill").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        renderFeaturedProducts(tab.getAttribute("data-filter"));
      });
    });

    // Header Actions
    DOM.headerCartBtn.addEventListener("click", openCartDrawer);
    DOM.cartDrawerCloseBtn.addEventListener("click", closeCartDrawer);
    DOM.cartDrawerOverlay.addEventListener("click", closeCartDrawer);
    if (DOM.cartEmptyShopBtn) DOM.cartEmptyShopBtn.addEventListener("click", () => {
      closeCartDrawer();
      navigateToView("catalog");
    });

    DOM.headerWishlistBtn.addEventListener("click", () => {
      navigateToView("account");
      // Switch to wishlist tab
      const wishTab = document.querySelector(".account-tab[data-tab='wishlist']");
      if (wishTab) wishTab.click();
    });

    DOM.headerAccountBtn.addEventListener("click", () => {
      if (state.user && state.user.isLoggedIn) {
        navigateToView("account");
      } else {
        openAuthModal("login");
      }
    });

    // Mobile Hamburger
    DOM.mobileMenuToggle.addEventListener("click", openMobileDrawer);
    DOM.drawerCloseBtn.addEventListener("click", closeMobileDrawer);
    DOM.mobileDrawerOverlay.addEventListener("click", closeMobileDrawer);
    DOM.mobileAccountActionBtn.addEventListener("click", () => {
      closeMobileDrawer();
      if (state.user && state.user.isLoggedIn) {
        navigateToView("account");
      } else {
        openAuthModal("login");
      }
    });

    // Browse Category Megamenu Toggle
    DOM.browseCategoryBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleCategoryMegamenu();
    });
    document.addEventListener("click", (e) => {
      if (!DOM.browseCategoryBtn.contains(e.target) && !DOM.categoryMegamenu.contains(e.target)) {
        closeCategoryMegamenu();
      }
    });

    // Category Radio Filters
    Array.from(DOM.categoryRadios).forEach(radio => {
      radio.addEventListener("change", (e) => {
        state.selectedCategoryFilter = e.target.value;
        renderCatalog();
      });
    });

    // Price Range Filter
    DOM.priceSlider.addEventListener("input", (e) => {
      state.priceMax = parseInt(e.target.value);
      DOM.priceSliderVal.textContent = `Max: ${formatINR(state.priceMax)}`;
      DOM.priceMaxInput.value = state.priceMax;
      renderCatalog();
    });

    DOM.priceMinInput.addEventListener("change", (e) => {
      state.priceMin = parseInt(e.target.value) || 0;
      renderCatalog();
    });
    DOM.priceMaxInput.addEventListener("change", (e) => {
      state.priceMax = parseInt(e.target.value) || 300000;
      DOM.priceSlider.value = state.priceMax;
      DOM.priceSliderVal.textContent = `Max: ${formatINR(state.priceMax)}`;
      renderCatalog();
    });

    // Stock & Deals Checkboxes
    DOM.filterInStockOnly.addEventListener("change", (e) => {
      state.inStockOnly = e.target.checked;
      renderCatalog();
    });
    DOM.filterDealsOnly.addEventListener("change", (e) => {
      state.onSaleOnly = e.target.checked;
      renderCatalog();
    });

    // Rating Radios
    Array.from(DOM.ratingRadios).forEach(radio => {
      radio.addEventListener("change", (e) => {
        state.minRating = parseFloat(e.target.value);
        renderCatalog();
      });
    });

    // Sort Dropdown
    DOM.sortSelect.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });

    DOM.clearAllFiltersBtn.addEventListener("click", resetAllFilters);
    if (DOM.emptyStateResetBtn) DOM.emptyStateResetBtn.addEventListener("click", resetAllFilters);

    // Mobile Filter Drawer Toggle
    const mobileFilterBtn = document.getElementById("mobileFilterToggleBtn");
    const sidebarCloseBtn = document.getElementById("sidebarCloseBtn");
    const catalogSidebar = document.getElementById("catalogSidebar");
    if (mobileFilterBtn) {
      mobileFilterBtn.addEventListener("click", () => catalogSidebar.classList.add("open"));
    }
    if (sidebarCloseBtn) {
      sidebarCloseBtn.addEventListener("click", () => catalogSidebar.classList.remove("open"));
    }

    // Coupon Actions in Cart Drawer
    DOM.cartApplyCouponBtn.addEventListener("click", () => {
      const code = DOM.cartCouponInput.value.trim().toUpperCase();
      if (code === "TECH10" || code === "WELCOME500") {
        state.appliedCoupon = code;
        saveToStorage(STORAGE_KEYS.COUPON, code);
        updateCartUI();
        showToast(`Coupon "${code}" applied successfully!`, "success");
      } else {
        showToast("Invalid Promo Code. Try TECH10 for 10% OFF!", "error");
      }
    });

    DOM.removeCouponBtn.addEventListener("click", () => {
      state.appliedCoupon = null;
      saveToStorage(STORAGE_KEYS.COUPON, null);
      updateCartUI();
      showToast("Coupon removed.", "warning");
    });

    DOM.clearCartBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to remove all items from your cart?")) {
        state.cart = [];
        saveToStorage(STORAGE_KEYS.CART, state.cart);
        updateCartUI();
        showToast("Cart has been cleared.", "warning");
      }
    });

    DOM.cartProceedCheckoutBtn.addEventListener("click", () => {
      closeCartDrawer();
      navigateToView("checkout");
    });

    if (DOM.checkoutBackToCartLink) {
      DOM.checkoutBackToCartLink.addEventListener("click", (e) => {
        e.preventDefault();
        openCartDrawer();
      });
    }

    // Product Detail Modal Controls
    DOM.productModalCloseBtn.addEventListener("click", closeProductDetailModal);
    DOM.productModalBackdrop.addEventListener("click", (e) => {
      if (e.target === DOM.productModalBackdrop) closeProductDetailModal();
    });

    DOM.modalQtyMinus.addEventListener("click", () => {
      if (state.modalQuantity > 1) {
        state.modalQuantity--;
        DOM.modalQtyInput.value = state.modalQuantity;
      }
    });
    DOM.modalQtyPlus.addEventListener("click", () => {
      state.modalQuantity++;
      DOM.modalQtyInput.value = state.modalQuantity;
    });

    DOM.modalAddToCartBtn.addEventListener("click", () => {
      if (state.activeModalProductId) {
        addToCart(state.activeModalProductId, state.modalQuantity, state.selectedModalColor);
        closeProductDetailModal();
      }
    });

    DOM.modalBuyNowBtn.addEventListener("click", () => {
      if (state.activeModalProductId) {
        addToCart(state.activeModalProductId, state.modalQuantity, state.selectedModalColor);
        closeProductDetailModal();
        navigateToView("checkout");
      }
    });

    DOM.modalWishlistToggleBtn.addEventListener("click", () => {
      if (state.activeModalProductId) toggleWishlist(state.activeModalProductId);
    });

    // Pincode Delivery Check
    DOM.pincodeCheckBtn.addEventListener("click", () => {
      const pin = DOM.pincodeCheckInput.value.trim();
      if (/^\d{6}$/.test(pin)) {
        DOM.pincodeFeedback.style.display = "block";
        DOM.pincodeFeedback.innerHTML = `<span style="color: var(--success); font-weight: 700;"><i class="fa-solid fa-truck-fast"></i> Express Delivery Available!</span> Estimated delivery by tomorrow, 5:00 PM to <strong>${pin}</strong>.`;
      } else {
        DOM.pincodeFeedback.style.display = "block";
        DOM.pincodeFeedback.innerHTML = `<span style="color: var(--danger);"><i class="fa-solid fa-circle-exclamation"></i> Please enter a valid 6-digit Indian PIN code.</span>`;
      }
    });

    // Reviews Form Toggle & Submission
    DOM.openReviewFormBtn.addEventListener("click", () => {
      DOM.addReviewForm.style.display = DOM.addReviewForm.style.display === "none" ? "block" : "none";
    });
    DOM.cancelReviewBtn.addEventListener("click", () => {
      DOM.addReviewForm.style.display = "none";
    });

    let selectedNewRating = 5;
    const starIcons = document.querySelectorAll("#starRatingInput i");
    starIcons.forEach(star => {
      star.addEventListener("click", () => {
        selectedNewRating = parseInt(star.getAttribute("data-rating"));
        starIcons.forEach((s, idx) => {
          if (idx < selectedNewRating) {
            s.className = "fa-solid fa-star";
          } else {
            s.className = "fa-regular fa-star";
          }
        });
      });
    });

    DOM.addReviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const author = document.getElementById("reviewAuthorInput").value.trim();
      const text = document.getElementById("reviewTextInput").value.trim();
      if (!author || !text || !state.activeModalProductId) return;

      if (!state.customReviews[state.activeModalProductId]) {
        state.customReviews[state.activeModalProductId] = [];
      }
      state.customReviews[state.activeModalProductId].unshift({
        author,
        rating: selectedNewRating,
        text,
        date: "Just now"
      });
      saveToStorage(STORAGE_KEYS.REVIEWS, state.customReviews);
      renderProductReviews(state.activeModalProductId);
      DOM.addReviewForm.reset();
      DOM.addReviewForm.style.display = "none";
      showToast("Thank you! Your product review has been posted.", "success");
    });

    // Checkout Form Submission
    DOM.checkoutForm.addEventListener("submit", handleCheckoutSubmit);

    // Payment Option Switcher
    document.querySelectorAll(".payment-option-card").forEach(card => {
      card.addEventListener("click", () => {
        document.querySelectorAll(".payment-option-card").forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        const method = card.getAttribute("data-method");
        document.querySelectorAll(".pay-subfield").forEach(f => f.style.display = "none");
        const targetField = document.getElementById(`paySubfield${capitalize(method)}`);
        if (targetField) targetField.style.display = "block";
      });
    });

    // Order Success Actions
    DOM.confTrackOrderBtn.addEventListener("click", () => {
      navigateToView("account");
    });
    DOM.confDownloadInvoiceBtn.addEventListener("click", () => {
      openInvoiceModal(DOM.confOrderId.textContent);
    });
    DOM.confContinueShoppingBtn.addEventListener("click", () => {
      navigateToView("catalog");
    });

    // Tracking Search Form
    DOM.trackingSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      executeOrderTracking(DOM.trackOrderIdInput.value);
    });

    // Account Tabs Switcher
    DOM.accountTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        DOM.accountTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const tabId = tab.getAttribute("data-tab");
        document.querySelectorAll(".account-tab-panel").forEach(p => p.classList.remove("active"));
        const panel = document.getElementById(`tabPanel${capitalize(tabId)}`);
        if (panel) panel.classList.add("active");
      });
    });

    // Account Logout
    DOM.accountLogoutBtn.addEventListener("click", () => {
      state.user = { isLoggedIn: false, name: "Guest User", email: "", phone: "", memberTier: "Standard" };
      saveToStorage(STORAGE_KEYS.USER, state.user);
      updateUserAuthUI();
      navigateToView("home");
      showToast("You have been signed out.", "warning");
    });

    // Profile Form Save
    DOM.profileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.user.name = document.getElementById("profileFullName").value.trim();
      state.user.email = document.getElementById("profileEmail").value.trim();
      state.user.phone = document.getElementById("profilePhone").value.trim();
      saveToStorage(STORAGE_KEYS.USER, state.user);
      updateUserAuthUI();
      renderAccountView();
      showToast("Profile settings saved successfully!", "success");
    });

    // Add Address Modal
    DOM.addNewAddressBtn.addEventListener("click", () => {
      DOM.addressModalBackdrop.classList.add("active");
    });
    DOM.addressModalCloseBtn.addEventListener("click", () => DOM.addressModalBackdrop.classList.remove("active"));
    DOM.cancelAddressModalBtn.addEventListener("click", () => DOM.addressModalBackdrop.classList.remove("active"));

    DOM.newAddressForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const label = document.getElementById("addrLabelInput").value.trim();
      const street = document.getElementById("addrStreetInput").value.trim();
      const city = document.getElementById("addrCityInput").value.trim();
      const stateVal = document.getElementById("addrStateInput").value.trim();
      const pincode = document.getElementById("addrPincodeInput").value.trim();

      state.addresses.push({ id: Date.now(), label, street, city, state: stateVal, pincode, isDefault: false });
      saveToStorage(STORAGE_KEYS.ADDRESSES, state.addresses);
      renderSavedAddresses();
      DOM.newAddressForm.reset();
      DOM.addressModalBackdrop.classList.remove("active");
      showToast("New delivery address saved!", "success");
    });

    // Invoice Modal
    DOM.invoiceModalCloseBtn.addEventListener("click", () => DOM.invoiceModalBackdrop.classList.remove("active"));
    DOM.printInvoiceActionBtn.addEventListener("click", () => window.print());

    // Auth Modal Switcher
    DOM.authTabLogin.addEventListener("click", () => openAuthModal("login"));
    DOM.authTabRegister.addEventListener("click", () => openAuthModal("register"));
    DOM.authModalCloseBtn.addEventListener("click", closeAuthModal);
    DOM.authModalBackdrop.addEventListener("click", (e) => {
      if (e.target === DOM.authModalBackdrop) closeAuthModal();
    });

    DOM.quickDemoLoginBtn.addEventListener("click", () => performLogin("john.doe@techworld.com", "John Doe"));

    DOM.loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      performLogin(email, "John Doe");
    });

    DOM.registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("regFullName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      performLogin(email, name);
    });

    // Copy Promo Tag on Click
    if (DOM.promoCopyTag) {
      DOM.promoCopyTag.addEventListener("click", () => {
        navigator.clipboard.writeText("TECH10").then(() => {
          showToast("Coupon code 'TECH10' copied to clipboard!", "success");
        }).catch(() => {
          showToast("Code: TECH10 (10% OFF)", "success");
        });
      });
    }

    // Contact Form
    if (DOM.contactForm) {
      DOM.contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const msg = document.getElementById("contactMessage").value.trim();
        if (!name || !email || !msg) {
          showToast("Please fill in all required fields.", "error");
          return;
        }
        DOM.contactForm.reset();
        showToast("Thank you! Your message has been sent to our tech support engineers.", "success");
      });
    }

    // Newsletter Form
    if (DOM.newsletterForm) {
      DOM.newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("newsletterEmail").value.trim();
        if (email) {
          DOM.newsletterForm.reset();
          showToast("Subscribed! Check your inbox for your 10% discount welcome voucher.", "success");
        }
      });
    }

    // Scroll to Top Floating Button
    window.addEventListener("scroll", () => {
      if (window.scrollY > 400) {
        DOM.backToTopBtn.classList.add("visible");
      } else {
        DOM.backToTopBtn.classList.remove("visible");
      }
    });
    DOM.backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // =========================================================================
  // 17. APP INITIALIZATION
  // =========================================================================
  function init() {
    setupBrandFilters();
    renderHomeGrids();
    setupSearch();
    updateCartUI();
    updateWishlistUI();
    updateUserAuthUI();
    startFlashTimer();
    attachEventListeners();

    // Check URL Hash for initial navigation
    const hash = window.location.hash.replace("#", "");
    if (hash && DOM.views[hash]) {
      navigateToView(hash);
    } else {
      navigateToView("home");
    }
  }

  // Boot on DOM Ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
