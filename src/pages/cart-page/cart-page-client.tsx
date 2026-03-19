"use client";

import Image from "next/image";
import Link from "next/link";

import { products } from "@/entities/product/config/products";
import { RemoveFromCartButton } from "@/features/remove-from-cart/remove-from-cart-button";
import { UpdateCartItemQuantity } from "@/features/update-cart-item/update-cart-item-quantity";
import { routes } from "@/shared/constants/routes";
import { formatPrice } from "@/shared/lib/format";
import { useCartStore } from "@/shared/store/cart-store";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { Input } from "@/shared/ui/input";
import { CartSummary } from "@/widgets/cart-summary/cart-summary";

export const CartPageClient = () => {
  const lines = useCartStore((state) => state.lines);

  if (!lines.length) {
    return (
      <EmptyState
        title="Cart Is Empty"
        description="No pieces selected yet. Explore current drop and build your lineup."
        ctaLabel="Go To Catalog"
        ctaHref={routes.catalog}
      />
    );
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        {lines.map((line) => {
          const product = products.find((item) => item.id === line.productId);
          if (!product) return null;

          return (
            <article key={`${line.productId}-${line.size}-${line.color}`} className="rounded-xl border border-border bg-card/40 p-4">
              <div className="flex gap-4">
                <Link href={routes.product(product.slug)} className="shrink-0 overflow-hidden rounded-lg border border-border">
                  <Image
                    src={product.gallery[0]}
                    alt={product.name}
                    width={140}
                    height={170}
                    className="h-28 w-24 object-cover md:h-36 md:w-28"
                  />
                </Link>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-2xl uppercase tracking-tightest">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {line.color} / {line.size}
                      </p>
                    </div>
                    <RemoveFromCartButton productId={line.productId} size={line.size} color={line.color} />
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <UpdateCartItemQuantity
                      productId={line.productId}
                      size={line.size}
                      color={line.color}
                      quantity={line.quantity}
                    />
                    <p className="text-sm font-semibold">{formatPrice(product.price * line.quantity, "USD")}</p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}

        <div className="rounded-xl border border-border bg-card/40 p-4">
          <p className="editorial-kicker">Promo Code</p>
          <div className="mt-3 flex gap-2">
            <Input placeholder="Enter promo" />
            <Button variant="outline">Apply</Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Shipping estimate: free over $350, otherwise $18.</p>
        </div>
      </div>

      <CartSummary />
    </section>
  );
};