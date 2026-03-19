import { productApi } from "@/entities/product/api/product-api";
import { ProductCard } from "@/entities/product/ui/product-card";
import { Marquee } from "@/shared/ui/marquee";
import { SectionHeading } from "@/shared/ui/section-heading";
import {
  BrandManifest,
  CategoryGrid,
  FeaturedProducts,
  Footer,
  Header,
  Hero,
  LookbookGrid,
  NewsletterBlock
} from "@/widgets";

export const HomePage = async () => {
  const trending = await productApi.getAll({ sort: "newest" });

  return (
    <>
      <Header />
      <main className="pb-16">
        <Hero />
        <Marquee
          items={[
            "Wide means freedom",
            "Not made to fit in",
            "Washed denim sharp attitude",
            "Rare pieces only"
          ]}
          className="mt-10"
        />
        <FeaturedProducts />
        <CategoryGrid />
        <BrandManifest />
        <LookbookGrid />

        <section className="container-x mt-20 space-y-8">
          <SectionHeading
            kicker="Trending Now"
            title="Current Heat"
            description="Fast moving products from this week."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {trending.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <NewsletterBlock />
      </main>
      <Footer />
    </>
  );
};