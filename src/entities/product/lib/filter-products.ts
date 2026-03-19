import type { Product, ProductFilters, ProductSort } from "@/entities/product/model/types";

export const applyProductFilters = (products: Product[], filters: ProductFilters) => {
  return products.filter((product) => {
    if (filters.category && product.category !== filters.category) return false;
    if (filters.fit && product.fit !== filters.fit) return false;
    if (filters.wash && product.wash !== filters.wash) return false;
    if (filters.size && !product.sizes.includes(filters.size)) return false;
    if (filters.minPrice && product.price < filters.minPrice) return false;
    if (filters.maxPrice && product.price > filters.maxPrice) return false;

    if (filters.search) {
      const q = filters.search.toLowerCase();
      const content = `${product.name} ${product.subtitle} ${product.collection}`.toLowerCase();
      if (!content.includes(q)) return false;
    }

    return true;
  });
};

export const applyProductSort = (products: Product[], sort: ProductSort) => {
  const list = [...products];

  switch (sort) {
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "newest":
      return list.reverse();
    case "featured":
    default:
      return list.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
};