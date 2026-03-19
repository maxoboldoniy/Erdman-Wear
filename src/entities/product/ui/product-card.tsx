"use client";

import { motion } from "framer-motion";
import { Eye, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Product } from "@/entities/product/model/types";
import { routes } from "@/shared/constants/routes";
import { cn } from "@/shared/lib/utils";
import { useUiStore } from "@/shared/store/ui-store";
import { useWishlistStore } from "@/shared/store/wishlist-store";
import { Badge } from "@/shared/ui/badge";
import { PriceBlock } from "@/shared/ui/price-block";

type ProductCardProps = {
  product: Product;
  className?: string;
};

export const ProductCard = ({ product, className }: ProductCardProps) => {
  const has = useWishlistStore((state) => state.ids.includes(product.id));
  const toggle = useWishlistStore((state) => state.toggle);
  const setQuickViewProductId = useUiStore((state) => state.setQuickViewProductId);

  return (
    <article className={cn("group relative overflow-hidden rounded-xl border border-border bg-card", className)}>
      <Link href={routes.product(product.slug)} className="block overflow-hidden">
        <motion.div whileHover={{ scale: 1.04 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
          <Image
            src={product.gallery[0]}
            alt={product.name}
            width={600}
            height={760}
            className="h-[380px] w-full object-cover md:h-[420px]"
          />
        </motion.div>
      </Link>

      <div className="absolute right-3 top-3 flex gap-2">
        <button
          type="button"
          aria-label="Quick view"
          onClick={() => setQuickViewProductId(product.id)}
          className="focus-ring rounded-full border border-border bg-background/60 p-2 backdrop-blur-sm"
        >
          <Eye className="h-4 w-4 text-muted-foreground" />
        </button>
        <button
          type="button"
          aria-label="Toggle wishlist"
          onClick={() => toggle(product.id)}
          className="focus-ring rounded-full border border-border bg-background/60 p-2 backdrop-blur-sm"
        >
          <Heart className={cn("h-4 w-4", has ? "fill-foreground text-foreground" : "text-muted-foreground")} />
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex flex-wrap gap-2">
          {product.badges.slice(0, 2).map((badge) => (
            <Badge key={badge} variant="subtle">
              {badge}
            </Badge>
          ))}
        </div>
        <div>
          <h3 className="font-display text-2xl uppercase leading-none tracking-tightest">{product.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{product.subtitle}</p>
        </div>
        <PriceBlock price={product.price} compareAt={product.compareAtPrice} currency={product.currency} />
      </div>
    </article>
  );
};