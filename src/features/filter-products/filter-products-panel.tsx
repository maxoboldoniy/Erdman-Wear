"use client";

import { useCatalogStore } from "@/shared/store/catalog-store";
import { FilterChip } from "@/shared/ui/filter-chip";
import { Label } from "@/shared/ui/label";

const fitOptions = ["wide", "flared", "loose", "relaxed"] as const;
const washOptions = ["washed black", "acid blue", "vintage indigo", "raw smoke"] as const;
const sizeOptions = ["XS", "S", "M", "L", "XL"] as const;

const priceOptions = [
  { label: "Under 200", min: undefined, max: 200 },
  { label: "200-300", min: 200, max: 300 },
  { label: "300+", min: 300, max: undefined }
] as const;

export const FilterProductsPanel = () => {
  const filters = useCatalogStore((state) => state.filters);
  const setFilter = useCatalogStore((state) => state.setFilter);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Fit</Label>
        <div className="flex flex-wrap gap-2">
          {fitOptions.map((fit) => (
            <FilterChip
              key={fit}
              label={fit}
              active={filters.fit === fit}
              onClick={() => setFilter("fit", filters.fit === fit ? undefined : fit)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Wash</Label>
        <div className="flex flex-wrap gap-2">
          {washOptions.map((wash) => (
            <FilterChip
              key={wash}
              label={wash}
              active={filters.wash === wash}
              onClick={() => setFilter("wash", filters.wash === wash ? undefined : wash)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Size</Label>
        <div className="flex flex-wrap gap-2">
          {sizeOptions.map((size) => (
            <FilterChip
              key={size}
              label={size}
              active={filters.size === size}
              onClick={() => setFilter("size", filters.size === size ? undefined : size)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Price</Label>
        <div className="flex flex-wrap gap-2">
          {priceOptions.map((option) => {
            const active = filters.minPrice === option.min && filters.maxPrice === option.max;

            return (
              <FilterChip
                key={option.label}
                label={option.label}
                active={active}
                onClick={() => {
                  setFilter("minPrice", active ? undefined : option.min);
                  setFilter("maxPrice", active ? undefined : option.max);
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};