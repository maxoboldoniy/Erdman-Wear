"use client";

import { Button } from "@/shared/ui/button";
import { FilterProductsPanel } from "@/features/filter-products/filter-products-panel";
import { useCatalogStore } from "@/shared/store/catalog-store";

export const FiltersSidebar = () => {
  const reset = useCatalogStore((state) => state.reset);

  return (
    <aside className="rounded-xl border border-border bg-card/40 p-4">
      <div className="mb-4 flex items-center justify-between">
        <p className="editorial-kicker">Filters</p>
        <Button variant="ghost" size="sm" onClick={reset}>
          Reset
        </Button>
      </div>
      <FilterProductsPanel />
    </aside>
  );
};