export type ProductSize = "XS" | "S" | "M" | "L" | "XL";

export type ProductColor = {
  name: string;
  hex: string;
};

export type ProductFit = "wide" | "flared" | "loose" | "relaxed";

export type ProductWash = "washed black" | "acid blue" | "vintage indigo" | "raw smoke";

export type ProductCategory = "jeans" | "hoodies" | "outerwear" | "tops";

export type ProductStockStatus = "in_stock" | "low_stock" | "sold_out";

export type ProductModelInfo = {
  height: string;
  wearing: ProductSize;
  fitNote: string;
};

export type ProductShippingInfo = {
  dispatchWindow: string;
  returnsWindow: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  category: ProductCategory;
  collection: string;
  sizes: ProductSize[];
  colors: ProductColor[];
  fit: ProductFit;
  wash: ProductWash;
  materials: string[];
  description: string;
  gallery: string[];
  badges: string[];
  stockStatus: ProductStockStatus;
  featured: boolean;
  recommendedProductIds: string[];
  modelInfo: ProductModelInfo;
  shippingInfo: ProductShippingInfo;
};

export type ProductFilters = {
  category?: ProductCategory;
  fit?: ProductFit;
  wash?: ProductWash;
  size?: ProductSize;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
};

export type ProductSort = "featured" | "price-asc" | "price-desc" | "newest";