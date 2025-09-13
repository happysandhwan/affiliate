export type Product = {
  id: string;
  title: string;
  slug: string;
  brand: string;
  category: string;
  image: string;
  priceInPaise: number;
  rating: number;
  ratingCount: number;
  merchant: "Amazon" | "Flipkart" | "Croma";
  affiliateUrl: string;
  badges?: string[];
  specs: Record<string, string>;
};

export const products: Product[] = [
  {
    id: "1",
    title: "Samsung Galaxy S24 Ultra 5G",
    slug: "samsung-galaxy-s24-ultra-5g",
    brand: "Samsung",
    category: "Smartphones",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    priceInPaise: 12499900,
    rating: 4.5,
    ratingCount: 2847,
    merchant: "Amazon",
    affiliateUrl: "https://amzn.to/samsung-s24-ultra",
    badges: ["Editor's Pick", "Best Value"],
    specs: {
      "Display": "6.8\" Dynamic AMOLED 2X",
      "Storage": "256GB",
      "RAM": "12GB",
      "Camera": "200MP + 50MP + 10MP + 12MP",
      "Battery": "5000mAh"
    }
  },
  {
    id: "2",
    title: "iPhone 15 Pro Max",
    slug: "iphone-15-pro-max",
    brand: "Apple",
    category: "Smartphones",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
    priceInPaise: 13490000,
    rating: 4.7,
    ratingCount: 1923,
    merchant: "Flipkart",
    affiliateUrl: "https://flipkart.com/iphone-15-pro-max",
    badges: ["Premium Choice"],
    specs: {
      "Display": "6.7\" Super Retina XDR",
      "Storage": "256GB",
      "RAM": "8GB",
      "Camera": "48MP + 12MP + 12MP",
      "Battery": "4422mAh"
    }
  },
  {
    id: "3",
    title: "MacBook Air M3 13-inch",
    slug: "macbook-air-m3-13-inch",
    brand: "Apple",
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    priceInPaise: 11490000,
    rating: 4.6,
    ratingCount: 1456,
    merchant: "Croma",
    affiliateUrl: "https://croma.com/macbook-air-m3",
    badges: ["Under ₹1,20,000"],
    specs: {
      "Processor": "Apple M3",
      "RAM": "8GB",
      "Storage": "256GB SSD",
      "Display": "13.6\" Liquid Retina",
      "Battery": "Up to 18 hours"
    }
  },
  {
    id: "4",
    title: "Dell XPS 13 Plus",
    slug: "dell-xps-13-plus",
    brand: "Dell",
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
    priceInPaise: 14999900,
    rating: 4.4,
    ratingCount: 892,
    merchant: "Amazon",
    affiliateUrl: "https://amzn.to/dell-xps-13-plus",
    specs: {
      "Processor": "Intel Core i7-1360P",
      "RAM": "16GB",
      "Storage": "512GB SSD",
      "Display": "13.4\" OLED",
      "Battery": "Up to 12 hours"
    }
  },
  {
    id: "5",
    title: "Sony WH-1000XM5 Headphones",
    slug: "sony-wh-1000xm5-headphones",
    brand: "Sony",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    priceInPaise: 2999000,
    rating: 4.8,
    ratingCount: 3245,
    merchant: "Flipkart",
    affiliateUrl: "https://flipkart.com/sony-wh-1000xm5",
    badges: ["Best Value", "Under ₹30,000"],
    specs: {
      "Type": "Over-ear Wireless",
      "Battery": "30 hours",
      "Noise Cancellation": "Industry Leading",
      "Connectivity": "Bluetooth 5.2",
      "Weight": "250g"
    }
  },
  {
    id: "6",
    title: "AirPods Pro 2nd Gen",
    slug: "airpods-pro-2nd-gen",
    brand: "Apple",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=400&fit=crop",
    priceInPaise: 2499000,
    rating: 4.7,
    ratingCount: 4567,
    merchant: "Amazon",
    affiliateUrl: "https://amzn.to/airpods-pro-2",
    badges: ["Editor's Pick"],
    specs: {
      "Type": "In-ear Wireless",
      "Battery": "6 hours + 24h case",
      "Noise Cancellation": "Active",
      "Connectivity": "Bluetooth 5.3",
      "Weight": "5.3g per earbud"
    }
  },
  {
    id: "7",
    title: "Samsung 55\" QLED 4K TV",
    slug: "samsung-55-qled-4k-tv",
    brand: "Samsung",
    category: "TVs",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
    priceInPaise: 8999000,
    rating: 4.5,
    ratingCount: 1234,
    merchant: "Croma",
    affiliateUrl: "https://croma.com/samsung-55-qled",
    badges: ["Under ₹90,000"],
    specs: {
      "Size": "55 inches",
      "Resolution": "4K UHD",
      "Technology": "QLED",
      "Smart TV": "Tizen OS",
      "HDR": "HDR10+"
    }
  },
  {
    id: "8",
    title: "LG 65\" OLED 4K TV",
    slug: "lg-65-oled-4k-tv",
    brand: "LG",
    category: "TVs",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
    priceInPaise: 14999900,
    rating: 4.6,
    ratingCount: 987,
    merchant: "Flipkart",
    affiliateUrl: "https://flipkart.com/lg-65-oled",
    badges: ["Premium Choice"],
    specs: {
      "Size": "65 inches",
      "Resolution": "4K UHD",
      "Technology": "OLED",
      "Smart TV": "webOS",
      "HDR": "Dolby Vision"
    }
  },
  {
    id: "9",
    title: "iPad Air 5th Gen",
    slug: "ipad-air-5th-gen",
    brand: "Apple",
    category: "Tablets",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
    priceInPaise: 5499000,
    rating: 4.6,
    ratingCount: 2134,
    merchant: "Amazon",
    affiliateUrl: "https://amzn.to/ipad-air-5",
    badges: ["Under ₹55,000"],
    specs: {
      "Display": "10.9\" Liquid Retina",
      "Processor": "Apple M1",
      "Storage": "64GB",
      "Connectivity": "Wi-Fi + Cellular",
      "Battery": "Up to 10 hours"
    }
  },
  {
    id: "10",
    title: "Samsung Galaxy Tab S9",
    slug: "samsung-galaxy-tab-s9",
    brand: "Samsung",
    category: "Tablets",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
    priceInPaise: 7999000,
    rating: 4.4,
    ratingCount: 1456,
    merchant: "Croma",
    affiliateUrl: "https://croma.com/samsung-tab-s9",
    specs: {
      "Display": "11\" Dynamic AMOLED 2X",
      "Processor": "Snapdragon 8 Gen 2",
      "Storage": "128GB",
      "Connectivity": "Wi-Fi + 5G",
      "Battery": "8400mAh"
    }
  },
  {
    id: "11",
    title: "Nintendo Switch OLED",
    slug: "nintendo-switch-oled",
    brand: "Nintendo",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop",
    priceInPaise: 3499000,
    rating: 4.7,
    ratingCount: 3456,
    merchant: "Flipkart",
    affiliateUrl: "https://flipkart.com/nintendo-switch-oled",
    badges: ["Best Value"],
    specs: {
      "Display": "7\" OLED",
      "Storage": "64GB",
      "Battery": "4.5-9 hours",
      "Connectivity": "Wi-Fi + Bluetooth",
      "Weight": "420g"
    }
  },
  {
    id: "12",
    title: "PlayStation 5 Digital",
    slug: "playstation-5-digital",
    brand: "Sony",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop",
    priceInPaise: 4499000,
    rating: 4.8,
    ratingCount: 2789,
    merchant: "Amazon",
    affiliateUrl: "https://amzn.to/ps5-digital",
    badges: ["Editor's Pick", "Under ₹45,000"],
    specs: {
      "Storage": "825GB SSD",
      "Resolution": "4K UHD",
      "Frame Rate": "Up to 120fps",
      "Connectivity": "Wi-Fi 6 + Bluetooth 5.1",
      "Weight": "3.9kg"
    }
  },
  {
    id: "13",
    title: "OnePlus 12 5G",
    slug: "oneplus-12-5g",
    brand: "OnePlus",
    category: "Smartphones",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    priceInPaise: 6499900,
    rating: 4.6,
    ratingCount: 1234,
    merchant: "Flipkart",
    affiliateUrl: "https://flipkart.com/oneplus-12",
    badges: ["Best Value"],
    specs: {
      "Display": "6.82\" LTPO AMOLED",
      "Storage": "256GB",
      "RAM": "12GB",
      "Camera": "50MP + 64MP + 48MP",
      "Battery": "5400mAh"
    }
  },
  {
    id: "14",
    title: "ASUS ROG Strix G15",
    slug: "asus-rog-strix-g15",
    brand: "ASUS",
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
    priceInPaise: 8999900,
    rating: 4.5,
    ratingCount: 567,
    merchant: "Croma",
    affiliateUrl: "https://croma.com/asus-rog-g15",
    badges: ["Gaming Laptop"],
    specs: {
      "Processor": "AMD Ryzen 7 6800H",
      "RAM": "16GB",
      "Storage": "512GB SSD",
      "Display": "15.6\" FHD 144Hz",
      "Graphics": "RTX 3060"
    }
  },
  {
    id: "15",
    title: "Bose QuietComfort 45",
    slug: "bose-quietcomfort-45",
    brand: "Bose",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    priceInPaise: 3299000,
    rating: 4.7,
    ratingCount: 1890,
    merchant: "Amazon",
    affiliateUrl: "https://amzn.to/bose-qc45",
    badges: ["Premium Audio"],
    specs: {
      "Type": "Over-ear Wireless",
      "Battery": "24 hours",
      "Noise Cancellation": "Active",
      "Connectivity": "Bluetooth 5.1",
      "Weight": "238g"
    }
  },
  {
    id: "16",
    title: "Samsung Galaxy Watch 6",
    slug: "samsung-galaxy-watch-6",
    brand: "Samsung",
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    priceInPaise: 2999900,
    rating: 4.4,
    ratingCount: 987,
    merchant: "Flipkart",
    affiliateUrl: "https://flipkart.com/galaxy-watch-6",
    badges: ["Smart Watch"],
    specs: {
      "Display": "1.5\" Super AMOLED",
      "Battery": "Up to 40 hours",
      "Connectivity": "Bluetooth 5.3",
      "Sensors": "Heart Rate, SpO2, ECG",
      "Water Resistance": "5ATM"
    }
  },
  {
    id: "17",
    title: "Dyson V15 Detect",
    slug: "dyson-v15-detect",
    brand: "Dyson",
    category: "Home Appliances",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    priceInPaise: 5499900,
    rating: 4.8,
    ratingCount: 1456,
    merchant: "Amazon",
    affiliateUrl: "https://amzn.to/dyson-v15",
    badges: ["Premium Vacuum"],
    specs: {
      "Type": "Cordless Vacuum",
      "Battery": "60 minutes",
      "Suction": "230 AW",
      "Dustbin": "0.77L",
      "Weight": "3kg"
    }
  },
  {
    id: "18",
    title: "Canon EOS R6 Mark II",
    slug: "canon-eos-r6-mark-ii",
    brand: "Canon",
    category: "Cameras",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop",
    priceInPaise: 19999900,
    rating: 4.9,
    ratingCount: 234,
    merchant: "Croma",
    affiliateUrl: "https://croma.com/canon-r6-mark2",
    badges: ["Professional Camera"],
    specs: {
      "Sensor": "24.2MP Full Frame",
      "Video": "4K 60fps",
      "ISO": "100-102400",
      "Burst": "40 fps",
      "Weight": "588g"
    }
  },
  {
    id: "19",
    title: "Xbox Series X",
    slug: "xbox-series-x",
    brand: "Microsoft",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop",
    priceInPaise: 5499000,
    rating: 4.7,
    ratingCount: 1890,
    merchant: "Flipkart",
    affiliateUrl: "https://flipkart.com/xbox-series-x",
    badges: ["Next Gen Gaming"],
    specs: {
      "Storage": "1TB SSD",
      "Resolution": "4K UHD",
      "Frame Rate": "Up to 120fps",
      "Connectivity": "Wi-Fi 6 + Bluetooth 5.1",
      "Weight": "4.45kg"
    }
  },
  {
    id: "20",
    title: "MacBook Pro 14-inch M3",
    slug: "macbook-pro-14-m3",
    brand: "Apple",
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    priceInPaise: 19999900,
    rating: 4.8,
    ratingCount: 567,
    merchant: "Amazon",
    affiliateUrl: "https://amzn.to/macbook-pro-14-m3",
    badges: ["Professional Laptop"],
    specs: {
      "Processor": "Apple M3 Pro",
      "RAM": "18GB",
      "Storage": "512GB SSD",
      "Display": "14.2\" Liquid Retina XDR",
      "Battery": "Up to 18 hours"
    }
  },
  {
    id: "21",
    title: "Sony WH-1000XM4",
    slug: "sony-wh-1000xm4",
    brand: "Sony",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    priceInPaise: 2499900,
    rating: 4.6,
    ratingCount: 3456,
    merchant: "Croma",
    affiliateUrl: "https://croma.com/sony-wh-1000xm4",
    badges: ["Under ₹25,000"],
    specs: {
      "Type": "Over-ear Wireless",
      "Battery": "30 hours",
      "Noise Cancellation": "Industry Leading",
      "Connectivity": "Bluetooth 5.0",
      "Weight": "254g"
    }
  },
  {
    id: "22",
    title: "Samsung 75\" QLED 4K TV",
    slug: "samsung-75-qled-4k-tv",
    brand: "Samsung",
    category: "TVs",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
    priceInPaise: 14999900,
    rating: 4.5,
    ratingCount: 456,
    merchant: "Flipkart",
    affiliateUrl: "https://flipkart.com/samsung-75-qled",
    badges: ["Large Screen"],
    specs: {
      "Size": "75 inches",
      "Resolution": "4K UHD",
      "Technology": "QLED",
      "Smart TV": "Tizen OS",
      "HDR": "HDR10+"
    }
  },
  {
    id: "23",
    title: "Apple Watch Series 9",
    slug: "apple-watch-series-9",
    brand: "Apple",
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    priceInPaise: 4199000,
    rating: 4.7,
    ratingCount: 2345,
    merchant: "Amazon",
    affiliateUrl: "https://amzn.to/apple-watch-9",
    badges: ["Latest Model"],
    specs: {
      "Display": "45mm Always-On Retina",
      "Battery": "Up to 18 hours",
      "Connectivity": "GPS + Cellular",
      "Sensors": "Heart Rate, SpO2, ECG",
      "Water Resistance": "50m"
    }
  },
  {
    id: "24",
    title: "Google Pixel 8 Pro",
    slug: "google-pixel-8-pro",
    brand: "Google",
    category: "Smartphones",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
    priceInPaise: 10699900,
    rating: 4.5,
    ratingCount: 1234,
    merchant: "Flipkart",
    affiliateUrl: "https://flipkart.com/pixel-8-pro",
    badges: ["AI Camera"],
    specs: {
      "Display": "6.7\" LTPO OLED",
      "Storage": "128GB",
      "RAM": "12GB",
      "Camera": "50MP + 48MP + 48MP",
      "Battery": "5050mAh"
    }
  }
];

export const categories = ["All", "Smartphones", "Laptops", "Audio", "TVs", "Tablets", "Gaming", "Wearables", "Home Appliances", "Cameras"];
export const brands = ["All", "Apple", "Samsung", "Sony", "Dell", "LG", "Nintendo", "OnePlus", "ASUS", "Bose", "Dyson", "Canon", "Microsoft", "Google"];
export const merchants = ["All", "Amazon", "Flipkart", "Croma"];
