"use client";

import { Trash2 } from "lucide-react";

import { useCartStore } from "@/shared/store/cart-store";
import { IconButton } from "@/shared/ui/icon-button";

type RemoveFromCartButtonProps = {
  productId: string;
  size: string;
  color: string;
};

export const RemoveFromCartButton = ({ productId, size, color }: RemoveFromCartButtonProps) => {
  const remove = useCartStore((state) => state.remove);

  return (
    <IconButton aria-label="Remove item" onClick={() => remove({ productId, size, color })}>
      <Trash2 className="h-4 w-4" />
    </IconButton>
  );
};