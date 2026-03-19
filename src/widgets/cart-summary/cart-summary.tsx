"use client";

import Link from "next/link";

import { products } from "@/entities/product/config/products";
import { calcCartTotals } from "@/entities/cart/lib/calc-cart";
import { useCartStore } from "@/shared/store/cart-store";
import { routes } from "@/shared/constants/routes";
import { formatPrice } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";

export const CartSummary = () => {
  const lines = useCartStore((state) => state.lines);
  const productMap = new Map(products.map((product) => [product.id, product]));
  const totals = calcCartTotals(lines, productMap);

  return (
    <aside className="rounded-xl border border-border bg-card/40 p-5">
      <p className="editorial-kicker">Summary</p>
      <div className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span>{formatPrice(totals.subtotal, "USD")}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Shipping</span>
          <span>{totals.shipping === 0 ? "Free" : formatPrice(totals.shipping, "USD")}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Tax</span>
          <span>{formatPrice(totals.tax, "USD")}</span>
        </div>
        <div className="flex justify-between border-t border-border pt-3 text-foreground">
          <span>Total</span>
          <span>{formatPrice(totals.total, "USD")}</span>
        </div>
      </div>
      <Button asChild className="mt-6 w-full">
        <Link href={routes.checkout}>Proceed To Checkout</Link>
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">Shipping estimate and payment calculated at checkout.</p>
    </aside>
  );
};