"use client";

import { useState } from "react";
import Image from "next/image";

import type { Product } from "@/entities/product/model/types";
import { ZoomableImage } from "@/features/product-image-zoom/zoomable-image";
import { cn } from "@/shared/lib/utils";

export const ProductGalleryBlock = ({ product }: { product: Product }) => {
  const [active, setActive] = useState(0);
  const activeImage = product.gallery[active] ?? product.gallery[0];

  return (
    <div className="grid gap-3 lg:grid-cols-[96px_1fr]">
      <div className="order-2 flex gap-2 overflow-x-auto lg:order-1 lg:flex-col">
        {product.gallery.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              "focus-ring shrink-0 overflow-hidden rounded-md border",
              index === active ? "border-primary" : "border-border"
            )}
          >
            <Image
              src={image}
              alt={`${product.name} thumbnail ${index + 1}`}
              width={96}
              height={120}
              className="h-20 w-16 object-cover lg:h-24 lg:w-20"
            />
          </button>
        ))}
      </div>
      <ZoomableImage src={activeImage} alt={product.name} className="order-1 h-[520px] lg:order-2 lg:h-[680px]" />
    </div>
  );
};