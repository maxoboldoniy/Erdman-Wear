"use client";

import { Search } from "lucide-react";

import { useCatalogStore } from "@/shared/store/catalog-store";
import { Input } from "@/shared/ui/input";

export const SearchProductsInput = () => {
  const search = useCatalogStore((state) => state.filters.search ?? "");
  const setSearch = useCatalogStore((state) => state.setSearch);

  return (
    <label className="relative block">
      <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
      <Input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search product, collection, mood"
        className="pl-9"
      />
    </label>
  );
};