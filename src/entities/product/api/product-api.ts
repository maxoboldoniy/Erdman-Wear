import { products } from "@/entities/product/config/products";
import { applyProductFilters, applyProductSort } from "@/entities/product/lib/filter-products";
import type { Product, ProductFilters, ProductSort } from "@/entities/product/model/types";
import { wait } from "@/shared/api/http";

export const productApi = {
  async getAll({
    filters,
    sort
  }: {
    filters?: ProductFilters;
    sort?: ProductSort;
  } = {}): Promise<Product[]> {
    await wait(240);

    const filtered = filters ? applyProductFilters(products, filters) : products;
    return sort ? applyProductSort(filtered, sort) : filtered;
  },

  async getBySlug(slug: string): Promise<Product | null> {
    await wait(160);
    return products.find((item) => item.slug === slug) ?? null;
  },

  async getFeatured(): Promise<Product[]> {
    await wait(180);
    return products.filter((item) => item.featured);
  },

  async getByIds(ids: string[]): Promise<Product[]> {
    await wait(120);
    return products.filter((item) => ids.includes(item.id));
  }
};