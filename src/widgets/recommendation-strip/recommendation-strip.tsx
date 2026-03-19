import { productApi } from "@/entities/product/api/product-api";
import { ProductCard } from "@/entities/product/ui/product-card";
import { SectionHeading } from "@/shared/ui/section-heading";

type RecommendationStripProps = {
  ids: string[];
  title?: string;
};

export const RecommendationStrip = async ({ ids, title = "Styled With" }: RecommendationStripProps) => {
  const items = await productApi.getByIds(ids);

  if (!items.length) return null;

  return (
    <section className="space-y-6">
      <SectionHeading kicker="Recommendations" title={title} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {items.slice(0, 3).map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
};