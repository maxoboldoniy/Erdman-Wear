import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { productApi } from "@/entities/product/api/product-api";
import { ProductPage } from "@/pages/product-page";

type Params = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = await productApi.getBySlug(params.slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.subtitle,
    openGraph: {
      images: [product.gallery[0]]
    }
  };
}

export default async function ProductRoute({ params }: Params) {
  const product = await productApi.getBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return <ProductPage slug={params.slug} />;
}