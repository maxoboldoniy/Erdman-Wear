import { notFound } from "next/navigation";

import { productApi } from "@/entities/product/api/product-api";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { routes } from "@/shared/constants/routes";
import { Footer, Header, ProductGalleryBlock, RecommendationStrip } from "@/widgets";
import { ProductDetailClient } from "@/pages/product-page/product-detail-client";

type ProductPageProps = {
  slug: string;
};

export const ProductPage = async ({ slug }: ProductPageProps) => {
  const product = await productApi.getBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="container-x space-y-12 py-8 pb-24">
        <Breadcrumbs
          items={[
            { label: "Home", href: routes.home },
            { label: "Catalog", href: routes.catalog },
            { label: product.name }
          ]}
        />

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ProductGalleryBlock product={product} />
          <ProductDetailClient product={product} />
        </section>

        <RecommendationStrip ids={product.recommendedProductIds} title="Complete The Look" />
      </main>
      <Footer />
    </>
  );
};