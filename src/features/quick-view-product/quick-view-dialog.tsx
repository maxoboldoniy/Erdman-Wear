"use client";

import { useMemo } from "react";
import Image from "next/image";

import { products } from "@/entities/product/config/products";
import { AddToCartButton } from "@/features/add-to-cart/add-to-cart-button";
import { useUiStore } from "@/shared/store/ui-store";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { PriceBlock } from "@/shared/ui/price-block";

export const QuickViewProductDialog = () => {
  const quickViewProductId = useUiStore((state) => state.quickViewProductId);
  const setQuickViewProductId = useUiStore((state) => state.setQuickViewProductId);

  const product = useMemo(
    () => products.find((item) => item.id === quickViewProductId) ?? null,
    [quickViewProductId]
  );

  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => !open && setQuickViewProductId(null)}>
      <DialogContent className="max-w-3xl p-0">
        {product ? (
          <div className="grid gap-0 md:grid-cols-2">
            <Image src={product.gallery[0]} alt={product.name} width={900} height={1200} className="h-full w-full object-cover" />
            <div className="space-y-4 p-6">
              <DialogHeader>
                <DialogTitle className="font-display text-4xl uppercase tracking-tightest">{product.name}</DialogTitle>
                <DialogDescription>{product.subtitle}</DialogDescription>
              </DialogHeader>
              <PriceBlock price={product.price} compareAt={product.compareAtPrice} currency={product.currency} />
              <AddToCartButton
                productId={product.id}
                size={product.sizes[0]}
                color={product.colors[0].name}
                fullWidth
              />
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
};