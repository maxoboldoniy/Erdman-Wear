import type { Category } from "@/entities/category/model/types";

export const categories: Category[] = [
  {
    id: "cat-jeans",
    slug: "jeans",
    name: "Denim",
    description: "Wide, flared, washed silhouettes.",
    image: "/models/1/model-08-street-wear.png"
  },
  {
    id: "cat-hoodies",
    slug: "hoodies",
    name: "Hoodies",
    description: "Heavy fleece and niche pigment fades.",
    image: "/models/1/model-07-room.png"
  },
  {
    id: "cat-outerwear",
    slug: "outerwear",
    name: "Outerwear",
    description: "Cropped shells with underground polish.",
    image: "/models/1/model-04-metro.png"
  }
];
