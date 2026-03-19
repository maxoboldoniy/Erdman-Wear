"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

import { cn } from "@/shared/lib/utils";

type ProductGalleryProps = {
  images: string[];
  alt: string;
};

export const ProductGallery = ({ images, alt }: ProductGalleryProps) => {
  const [active, setActive] = useState(0);
  const activeSrc = useMemo(() => images[active] ?? images[0], [active, images]);

  return (
    <div className="grid gap-3 lg:grid-cols-[96px_1fr]">
      <div className="order-2 flex gap-2 overflow-x-auto lg:order-1 lg:flex-col">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              "focus-ring shrink-0 overflow-hidden rounded-md border",
              index === active ? "border-primary" : "border-border"
            )}
          >
            <Image src={image} alt={`${alt} thumbnail ${index + 1}`} width={96} height={120} className="h-20 w-16 object-cover lg:h-24 lg:w-20" />
          </button>
        ))}
      </div>
      <div className="order-1 overflow-hidden rounded-xl border border-border bg-card lg:order-2">
        <Image src={activeSrc} alt={alt} width={1000} height={1200} className="h-[520px] w-full object-cover md:h-[680px]" />
      </div>
    </div>
  );
};