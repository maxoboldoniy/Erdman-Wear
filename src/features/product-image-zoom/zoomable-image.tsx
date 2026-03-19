"use client";

import { useState } from "react";
import Image from "next/image";

import { cn } from "@/shared/lib/utils";

type ZoomableImageProps = {
  src: string;
  alt: string;
  className?: string;
};

export const ZoomableImage = ({ src, alt, className }: ZoomableImageProps) => {
  const [zoomed, setZoomed] = useState(false);

  return (
    <button
      type="button"
      className={cn("group relative block overflow-hidden rounded-xl border border-border", className)}
      onMouseEnter={() => setZoomed(true)}
      onMouseLeave={() => setZoomed(false)}
      onFocus={() => setZoomed(true)}
      onBlur={() => setZoomed(false)}
    >
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={1600}
        className={cn("h-full w-full object-cover transition duration-500", zoomed && "scale-110")}
      />
    </button>
  );
};