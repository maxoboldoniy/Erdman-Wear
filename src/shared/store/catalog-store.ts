"use client";

import { create } from "zustand";

import type { ProductFilters, ProductSort } from "@/entities/product/model/types";

type CatalogStore = {
  filters: ProductFilters;
  sort: ProductSort;
  setSort: (sort: ProductSort) => void;
  setSearch: (search: string) => void;
  setFilter: <K extends keyof ProductFilters>(key: K, value?: ProductFilters[K]) => void;
  reset: () => void;
};

const initialFilters: ProductFilters = {};

export const useCatalogStore = create<CatalogStore>((set) => ({
  filters: initialFilters,
  sort: "featured",
  setSort: (sort) => set({ sort }),
  setSearch: (search) =>
    set((state) => ({
      filters: {
        ...state.filters,
        search: search || undefined
      }
    })),
  setFilter: (key, value) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: value || undefined
      }
    })),
  reset: () => set({ filters: initialFilters, sort: "featured" })
}));