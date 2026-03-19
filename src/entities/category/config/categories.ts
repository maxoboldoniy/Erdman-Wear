import type { Category } from "@/entities/category/model/types";

export const categories: Category[] = [
  {
    id: "cat-jeans",
    slug: "jeans",
    name: "Denim",
    description: "Wide, flared, washed silhouettes.",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "cat-hoodies",
    slug: "hoodies",
    name: "Hoodies",
    description: "Heavy fleece and niche pigment fades.",
    image: "https://images.unsplash.com/photo-1618677831708-0e7fda3142f9?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "cat-outerwear",
    slug: "outerwear",
    name: "Outerwear",
    description: "Cropped shells with underground polish.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=80"
  }
];