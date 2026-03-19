"use client";

import { useCatalogStore } from "@/shared/store/catalog-store";
import { Select } from "@/shared/ui/select";

const options = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" }
];

export const SortProductsSelect = () => {
  const sort = useCatalogStore((state) => state.sort);
  const setSort = useCatalogStore((state) => state.setSort);

  return <Select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)} options={options} />;
};