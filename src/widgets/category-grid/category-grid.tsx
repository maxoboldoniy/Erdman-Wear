import Image from "next/image";
import Link from "next/link";

import { categories } from "@/entities/category/config/categories";
import { routes } from "@/shared/constants/routes";
import { SectionHeading } from "@/shared/ui/section-heading";

export const CategoryGrid = () => (
  <section className="container-x mt-20 space-y-8">
    <SectionHeading
      kicker="Category Focus"
      title="Silhouette Blocks"
      description="Built to browse by shape, wash, and mood."
    />

    <div className="grid gap-4 md:grid-cols-3">
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`${routes.catalog}?category=${category.slug}`}
          className="group relative overflow-hidden rounded-xl border border-border"
        >
          <Image
            src={category.image}
            alt={category.name}
            width={900}
            height={1100}
            className="h-[380px] w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-5 left-5 z-10">
            <h3 className="font-display text-4xl uppercase leading-none tracking-tightest">{category.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{category.description}</p>
          </div>
        </Link>
      ))}
    </div>
  </section>
);