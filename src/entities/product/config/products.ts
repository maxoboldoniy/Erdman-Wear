import type { Product } from "@/entities/product/model/types";

export const products: Product[] = [
  {
    id: "p-001",
    slug: "arc-wide-jeans-ash-indigo",
    name: "Arc Wide Jeans",
    subtitle: "Deep rise. Full leg. Clean break over sneakers.",
    price: 260,
    compareAtPrice: 320,
    currency: "USD",
    category: "jeans",
    collection: "Dirt Theory 02",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ash Indigo", hex: "#3f5366" },
      { name: "Dust Fade", hex: "#6f7d8b" }
    ],
    fit: "wide",
    wash: "vintage indigo",
    materials: ["100% cotton denim", "13.5oz rigid weave"],
    description: "Wide from thigh to hem. Built around volume and movement.",
    gallery: [
      "/models/1/model-01-car2.png",
      "/models/1/model-02-day.png",
      "/models/1/model-03-bus.png"
    ],
    badges: ["new drop", "signature fit"],
    stockStatus: "in_stock",
    featured: true,
    recommendedProductIds: ["p-002", "p-004", "p-005"],
    modelInfo: {
      height: "188 cm",
      wearing: "M",
      fitNote: "Relaxed at waist with intentional pooling."
    },
    shippingInfo: {
      dispatchWindow: "Ships in 24h",
      returnsWindow: "30-day returns"
    }
  },
  {
    id: "p-002",
    slug: "flare-cut-jeans-smoke-black",
    name: "Flare Cut Jeans",
    subtitle: "A low-key kick flare with washed edge detail.",
    price: 290,
    currency: "USD",
    category: "jeans",
    collection: "Dirt Theory 02",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Smoke Black", hex: "#1f2024" }],
    fit: "flared",
    wash: "washed black",
    materials: ["99% cotton", "1% elastane"],
    description: "Flared below the knee with a controlled drape.",
    gallery: [
      "/models/1/model-04-metro.png",
      "/models/1/model-05-night-street.png"
    ],
    badges: ["rare piece"],
    stockStatus: "low_stock",
    featured: true,
    recommendedProductIds: ["p-001", "p-003", "p-007"],
    modelInfo: {
      height: "182 cm",
      wearing: "M",
      fitNote: "Tailored seat with progressive flare opening."
    },
    shippingInfo: {
      dispatchWindow: "Ships in 24h",
      returnsWindow: "30-day returns"
    }
  },
  {
    id: "p-003",
    slug: "drift-hoodie-graphite",
    name: "Drift Hoodie",
    subtitle: "Heavy fleece with worn-in pigment wash.",
    price: 240,
    currency: "USD",
    category: "hoodies",
    collection: "Shadow Uniform",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Graphite", hex: "#3a3a3d" },
      { name: "Dirty Olive", hex: "#4b5146" }
    ],
    fit: "loose",
    wash: "raw smoke",
    materials: ["80% cotton", "20% recycled polyester"],
    description: "Dropped shoulder hoodie with vintage abrasion effect.",
    gallery: [
      "/models/1/model-06-profile.png",
      "/models/1/model-07-room.png"
    ],
    badges: ["niche"],
    stockStatus: "in_stock",
    featured: false,
    recommendedProductIds: ["p-001", "p-006"],
    modelInfo: {
      height: "176 cm",
      wearing: "L",
      fitNote: "Boxy body. Cropped at waistline."
    },
    shippingInfo: {
      dispatchWindow: "Ships in 48h",
      returnsWindow: "30-day returns"
    }
  },
  {
    id: "p-004",
    slug: "ruin-wide-jeans-acid-blue",
    name: "Ruin Wide Jeans",
    subtitle: "Loose silhouette with acid wash fade map.",
    price: 310,
    currency: "USD",
    category: "jeans",
    collection: "Bleed Archive",
    sizes: ["XS", "S", "M", "L"],
    colors: [{ name: "Acid Blue", hex: "#586f87" }],
    fit: "wide",
    wash: "acid blue",
    materials: ["100% cotton", "14oz denim"],
    description: "Engineered wash zones and clean wide leg stance.",
    gallery: [
      "/models/1/model-08-street-wear.png",
      "/models/1/model-09-under-bridge.png"
    ],
    badges: ["editor pick"],
    stockStatus: "in_stock",
    featured: true,
    recommendedProductIds: ["p-001", "p-002", "p-008"],
    modelInfo: {
      height: "185 cm",
      wearing: "M",
      fitNote: "High-volume leg and mid-rise waist."
    },
    shippingInfo: {
      dispatchWindow: "Ships in 24h",
      returnsWindow: "14-day returns"
    }
  },
  {
    id: "p-005",
    slug: "clean-flare-jeans-indigo-dust",
    name: "Clean Flare Jeans",
    subtitle: "Slim at top, controlled flare, sharp hem break.",
    price: 275,
    currency: "USD",
    category: "jeans",
    collection: "Shadow Uniform",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [{ name: "Indigo Dust", hex: "#45586d" }],
    fit: "flared",
    wash: "vintage indigo",
    materials: ["98% cotton", "2% elastane"],
    description: "Designed to elongate silhouette without losing attitude.",
    gallery: [
      "/models/1/model-10-with-car.png",
      "/models/1/model-11-shirt.png",
      "/models/1/model-12-laundry.png"
    ],
    badges: ["best seller"],
    stockStatus: "in_stock",
    featured: false,
    recommendedProductIds: ["p-001", "p-004"],
    modelInfo: {
      height: "180 cm",
      wearing: "S",
      fitNote: "Close waist and thigh, flare starts low."
    },
    shippingInfo: {
      dispatchWindow: "Ships in 24h",
      returnsWindow: "30-day returns"
    }
  },
  {
    id: "p-006",
    slug: "slate-bomber-jacket",
    name: "Slate Bomber",
    subtitle: "Cropped bomber with washed matte shell.",
    price: 420,
    currency: "USD",
    category: "outerwear",
    collection: "Bleed Archive",
    sizes: ["S", "M", "L"],
    colors: [{ name: "Slate", hex: "#454952" }],
    fit: "relaxed",
    wash: "raw smoke",
    materials: ["Nylon shell", "Cotton lining"],
    description: "Structured shoulders. Cropped body. Built for layering.",
    gallery: [
      "/models/1/model-01-car2.png",
      "/models/1/model-02-day.png"
    ],
    badges: ["limited"],
    stockStatus: "low_stock",
    featured: true,
    recommendedProductIds: ["p-003", "p-001"],
    modelInfo: {
      height: "189 cm",
      wearing: "L",
      fitNote: "Roomy chest with cropped cut line."
    },
    shippingInfo: {
      dispatchWindow: "Ships in 48h",
      returnsWindow: "14-day returns"
    }
  },
  {
    id: "p-007",
    slug: "washed-tee-void",
    name: "Washed Tee Void",
    subtitle: "Pigment-dyed heavyweight jersey.",
    price: 110,
    currency: "USD",
    category: "tops",
    collection: "Dirt Theory 02",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [{ name: "Void", hex: "#27282c" }],
    fit: "loose",
    wash: "washed black",
    materials: ["100% heavyweight cotton"],
    description: "Daily layer with oversized shoulder and raw energy.",
    gallery: [
      "/models/1/model-03-bus.png",
      "/models/1/model-04-metro.png"
    ],
    badges: ["core"],
    stockStatus: "in_stock",
    featured: false,
    recommendedProductIds: ["p-002", "p-004"],
    modelInfo: {
      height: "183 cm",
      wearing: "M",
      fitNote: "Loose box fit with long sleeve stack."
    },
    shippingInfo: {
      dispatchWindow: "Ships in 24h",
      returnsWindow: "30-day returns"
    }
  },
  {
    id: "p-008",
    slug: "stack-wide-jeans-night-fade",
    name: "Stack Wide Jeans",
    subtitle: "Long inseam, stacked hem, washed midnight tone.",
    price: 335,
    currency: "USD",
    category: "jeans",
    collection: "Bleed Archive",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Night Fade", hex: "#313844" }],
    fit: "wide",
    wash: "washed black",
    materials: ["100% cotton", "15oz denim"],
    description: "Max volume and stack for silhouette-first styling.",
    gallery: [
      "/models/1/model-05-night-street.png",
      "/models/1/model-06-profile.png"
    ],
    badges: ["new drop"],
    stockStatus: "in_stock",
    featured: true,
    recommendedProductIds: ["p-004", "p-001", "p-006"],
    modelInfo: {
      height: "187 cm",
      wearing: "M",
      fitNote: "Extended inseam for intentional stacking."
    },
    shippingInfo: {
      dispatchWindow: "Ships in 24h",
      returnsWindow: "14-day returns"
    }
  }
];
