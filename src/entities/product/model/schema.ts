import { z } from "zod";

export const productSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  subtitle: z.string(),
  price: z.number(),
  compareAtPrice: z.number().optional(),
  currency: z.string(),
  category: z.enum(["jeans", "hoodies", "outerwear", "tops"]),
  collection: z.string(),
  sizes: z.array(z.enum(["XS", "S", "M", "L", "XL"])),
  colors: z.array(
    z.object({
      name: z.string(),
      hex: z.string()
    })
  ),
  fit: z.enum(["wide", "flared", "loose", "relaxed"]),
  wash: z.enum(["washed black", "acid blue", "vintage indigo", "raw smoke"]),
  materials: z.array(z.string()),
  description: z.string(),
  gallery: z.array(z.string()).min(1),
  badges: z.array(z.string()),
  stockStatus: z.enum(["in_stock", "low_stock", "sold_out"]),
  featured: z.boolean(),
  recommendedProductIds: z.array(z.string()),
  modelInfo: z.object({
    height: z.string(),
    wearing: z.enum(["XS", "S", "M", "L", "XL"]),
    fitNote: z.string()
  }),
  shippingInfo: z.object({
    dispatchWindow: z.string(),
    returnsWindow: z.string()
  })
});

export type ProductSchema = z.infer<typeof productSchema>;