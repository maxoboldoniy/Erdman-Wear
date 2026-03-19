import { productApi } from "@/entities/product/api/product-api";
import { ProductCard } from "@/entities/product/ui/product-card";
import { SectionHeading } from "@/shared/ui/section-heading";

export const FeaturedProducts = async () => {
  const items = await productApi.getFeatured();

  return (
    <section className="container-x mt-20 space-y-8">
      <SectionHeading
        kicker="Featured Denim"
        title="Signature Pieces"
        description="Core wide and flared fits from the current ERDMAN selection."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};