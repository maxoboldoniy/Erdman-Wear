"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type WishlistStore = {
  ids: string[];
  toggle: (id: string) => void;
  clear: () => void;
};

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) =>
        set((state) => ({
          ids: state.ids.includes(id) ? state.ids.filter((value) => value !== id) : [...state.ids, id]
        })),
      clear: () => set({ ids: [] })
    }),
    { name: "erdman-wishlist" }
  )
);