"use client";

import { ShoppingBag } from "lucide-react";

import { useCartStore } from "@/shared/store/cart-store";
import { Button } from "@/shared/ui/button";

type AddToCartButtonProps = {
  productId: string;
  size: string;
  color: string;
  quantity?: number;
  fullWidth?: boolean;
};

export const AddToCartButton = ({
  productId,
  size,
  color,
  quantity = 1,
  fullWidth
}: AddToCartButtonProps) => {
  const add = useCartStore((state) => state.add);

  return (
    <Button
      className={fullWidth ? "w-full" : undefined}
      onClick={() => add({ productId, size, color, quantity })}
      disabled={!size || !color}
    >
      <ShoppingBag className="mr-2 h-4 w-4" />
      Add To Cart
    </Button>
  );
};