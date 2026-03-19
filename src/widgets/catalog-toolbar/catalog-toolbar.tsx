"use client";

import { SlidersHorizontal } from "lucide-react";

import { FilterProductsPanel } from "@/features/filter-products/filter-products-panel";
import { SearchProductsInput } from "@/features/search-products/search-products-input";
import { SortProductsSelect } from "@/features/sort-products/sort-products-select";
import { useUiStore } from "@/shared/store/ui-store";
import { Button } from "@/shared/ui/button";
import { Drawer, DrawerContent } from "@/shared/ui/drawer";

export const CatalogToolbar = () => {
  const mobileFiltersOpen = useUiStore((state) => state.mobileFiltersOpen);
  const setMobileFiltersOpen = useUiStore((state) => state.setMobileFiltersOpen);

  return (
    <div className="sticky top-16 z-30 rounded-xl border border-border bg-background/85 p-3 backdrop-blur lg:top-20">
      <div className="grid gap-3 md:grid-cols-[1fr_220px]">
        <SearchProductsInput />
        <div className="flex items-center gap-2">
          <div className="hidden flex-1 md:block">
            <SortProductsSelect />
          </div>
          <Button variant="outline" className="w-full md:hidden" onClick={() => setMobileFiltersOpen(true)}>
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>
      </div>

      <Drawer open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <DrawerContent>
          <p className="editorial-kicker mb-4">Filters</p>
          <FilterProductsPanel />
          <div className="mt-4">
            <SortProductsSelect />
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
};