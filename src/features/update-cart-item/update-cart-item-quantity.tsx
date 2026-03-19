"use client";

import { useCartStore } from "@/shared/store/cart-store";
import { QuantitySelector } from "@/shared/ui/quantity-selector";

type UpdateCartItemQuantityProps = {
  productId: string;
  size: string;
  color: string;
  quantity: number;
};

export const UpdateCartItemQuantity = ({
  productId,
  size,
  color,
  quantity
}: UpdateCartItemQuantityProps) => {
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  return (
    <QuantitySelector
      value={quantity}
      onChange={(next) => updateQuantity({ productId, size, color, quantity: next })}
    />
  );
};