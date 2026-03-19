"use client";

import { categories } from "@/entities/category/config/categories";
import { CategoryChip } from "@/entities/category/ui/category-chip";
import { useProductsQuery } from "@/entities/product/api/use-products";
import type { ProductCategory } from "@/entities/product/model/types";
import { ProductCard } from "@/entities/product/ui/product-card";
import { ProductGridSkeleton } from "@/entities/product/ui/product-grid-skeleton";
import { useCatalogStore } from "@/shared/store/catalog-store";
import { EmptyState } from "@/shared/ui/empty-state";
import { CatalogToolbar, FiltersSidebar } from "@/widgets";

export const CatalogPageClient = () => {
  const filters = useCatalogStore((state) => state.filters);
  const sort = useCatalogStore((state) => state.sort);
  const setFilter = useCatalogStore((state) => state.setFilter);

  const productsQuery = useProductsQuery(filters, sort);

  return (
    <section className="container-x grid gap-6 py-8 lg:grid-cols-[280px_1fr]">
      <div className="hidden lg:block">
        <FiltersSidebar />
      </div>

      <div className="space-y-5">
        <CatalogToolbar />

        <div className="flex flex-wrap gap-2">
          <CategoryChip label="All" active={!filters.category} onClick={() => setFilter("category", undefined)} />
          {categories.map((category) => (
            <CategoryChip
              key={category.id}
              label={category.name}
              active={filters.category === category.slug}
              onClick={() =>
                setFilter(
                  "category",
                  filters.category === category.slug ? undefined : (category.slug as ProductCategory)
                )
              }
            />
          ))}
        </div>

        {productsQuery.isPending ? (
          <ProductGridSkeleton count={9} />
        ) : productsQuery.data && productsQuery.data.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {productsQuery.data.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No Match"
            description="Try a wider fit, different wash, or clear filters to explore more pieces."
          />
        )}
      </div>
    </section>
  );
};