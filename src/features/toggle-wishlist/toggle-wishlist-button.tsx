"use client";

import { Heart } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { useWishlistStore } from "@/shared/store/wishlist-store";
import { IconButton } from "@/shared/ui/icon-button";

type ToggleWishlistButtonProps = {
  productId: string;
};

export const ToggleWishlistButton = ({ productId }: ToggleWishlistButtonProps) => {
  const ids = useWishlistStore((state) => state.ids);
  const toggle = useWishlistStore((state) => state.toggle);
  const active = ids.includes(productId);

  return (
    <IconButton aria-label="Toggle wishlist" onClick={() => toggle(productId)}>
      <Heart className={cn("h-4 w-4", active ? "fill-foreground text-foreground" : "text-muted-foreground")} />
    </IconButton>
  );
};