import type { MetadataRoute } from "next";

import { products } from "@/entities/product/config/products";
import { siteConfig } from "@/shared/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/catalog", "/lookbook", "/about", "/cart", "/checkout"];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date()
  }));

  const productEntries = products.map((product) => ({
    url: `${siteConfig.url}/product/${product.slug}`,
    lastModified: new Date()
  }));

  return [...staticEntries, ...productEntries];
}