"use client";

import { useState } from "react";

import type { Product } from "@/entities/product/model/types";
import { AddToCartButton } from "@/features/add-to-cart/add-to-cart-button";
import { ToggleWishlistButton } from "@/features/toggle-wishlist/toggle-wishlist-button";
import { useColorSelection } from "@/features/select-color/use-color-selection";
import { useSizeSelection } from "@/features/select-size/use-size-selection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  PriceBlock,
  QuantitySelector
} from "@/shared/ui";

type ProductDetailClientProps = {
  product: Product;
};

export const ProductDetailClient = ({ product }: ProductDetailClientProps) => {
  const { size, setSize } = useSizeSelection(product.sizes[0]);
  const { color, setColor } = useColorSelection(product.colors[0]?.name);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="space-y-6 lg:sticky lg:top-24">
      <div className="space-y-3">
        <p className="editorial-kicker">{product.collection}</p>
        <h1 className="font-display text-5xl uppercase leading-[0.9] tracking-tightest">{product.name}</h1>
        <p className="text-muted-foreground">{product.subtitle}</p>
        <PriceBlock price={product.price} compareAt={product.compareAtPrice} currency={product.currency} />
      </div>

      <div className="flex flex-wrap gap-2">
        {product.badges.map((badge) => (
          <Badge key={badge} variant="subtle">
            {badge}
          </Badge>
        ))}
      </div>

      <div className="space-y-3">
        <p className="editorial-kicker">Size</p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((value) => (
            <button
              key={value}
              type="button"
              className={`focus-ring rounded-md border px-3 py-2 text-sm ${
                size === value
                  ? "border-primary bg-primary/20 text-primary"
                  : "border-border bg-card text-muted-foreground"
              }`}
              onClick={() => setSize(value)}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <p className="editorial-kicker">Color</p>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((value) => (
            <button
              key={value.name}
              type="button"
              className={`focus-ring flex items-center gap-2 rounded-md border px-3 py-2 text-sm ${
                color === value.name
                  ? "border-primary bg-primary/20 text-primary"
                  : "border-border bg-card text-muted-foreground"
              }`}
              onClick={() => setColor(value.name)}
            >
              <span className="h-3 w-3 rounded-full border border-white/30" style={{ background: value.hex }} />
              {value.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-border bg-card p-3">
        <span className="text-sm text-muted-foreground">Quantity</span>
        <QuantitySelector value={quantity} onChange={setQuantity} />
      </div>

      <div className="flex gap-2">
        <AddToCartButton
          productId={product.id}
          size={size}
          color={color}
          quantity={quantity}
          fullWidth
        />
        <ToggleWishlistButton productId={product.id} />
      </div>

      <div className="lg:hidden">
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur">
          <AddToCartButton
            productId={product.id}
            size={size}
            color={color}
            quantity={quantity}
            fullWidth
          />
        </div>
      </div>

      <Accordion type="multiple" className="border-t border-border">
        <AccordionItem value="description">
          <AccordionTrigger>Description</AccordionTrigger>
          <AccordionContent>{product.description}</AccordionContent>
        </AccordionItem>
        <AccordionItem value="fit">
          <AccordionTrigger>Fit and Materials</AccordionTrigger>
          <AccordionContent>
            <p>{product.modelInfo.fitNote}</p>
            <p className="mt-2">Materials: {product.materials.join(", ")}</p>
            <p className="mt-2">Model: {product.modelInfo.height}, wears {product.modelInfo.wearing}</p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="shipping">
          <AccordionTrigger>Shipping and Returns</AccordionTrigger>
          <AccordionContent>
            {product.shippingInfo.dispatchWindow}. {product.shippingInfo.returnsWindow}.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};