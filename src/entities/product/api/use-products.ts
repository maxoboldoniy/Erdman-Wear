import { useQuery } from "@tanstack/react-query";

import { productApi } from "@/entities/product/api/product-api";
import type { ProductFilters, ProductSort } from "@/entities/product/model/types";

export const useProductsQuery = (filters?: ProductFilters, sort?: ProductSort) =>
  useQuery({
    queryKey: ["products", filters, sort],
    queryFn: () => productApi.getAll({ filters, sort })
  });

export const useProductQuery = (slug: string) =>
  useQuery({
    queryKey: ["product", slug],
    queryFn: () => productApi.getBySlug(slug),
    enabled: Boolean(slug)
  });

export const useFeaturedProductsQuery = () =>
  useQuery({
    queryKey: ["products", "featured"],
    queryFn: () => productApi.getFeatured()
  });