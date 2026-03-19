"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { CartLine } from "@/entities/cart/model/types";

type AddPayload = {
  productId: string;
  size: string;
  color: string;
  quantity?: number;
};

type CartStore = {
  lines: CartLine[];
  add: (payload: AddPayload) => void;
  remove: (payload: Pick<AddPayload, "productId" | "size" | "color">) => void;
  updateQuantity: (payload: Pick<AddPayload, "productId" | "size" | "color"> & { quantity: number }) => void;
  clear: () => void;
};

const isSameLine = (
  line: CartLine,
  payload: Pick<AddPayload, "productId" | "size" | "color">
) => line.productId === payload.productId && line.size === payload.size && line.color === payload.color;

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      lines: [],
      add: (payload) =>
        set((state) => {
          const quantity = payload.quantity ?? 1;
          const existing = state.lines.find((line) => isSameLine(line, payload));

          if (existing) {
            return {
              lines: state.lines.map((line) =>
                isSameLine(line, payload) ? { ...line, quantity: line.quantity + quantity } : line
              )
            };
          }

          return {
            lines: [
              ...state.lines,
              {
                productId: payload.productId,
                size: payload.size,
                color: payload.color,
                quantity
              }
            ]
          };
        }),
      remove: (payload) =>
        set((state) => ({
          lines: state.lines.filter((line) => !isSameLine(line, payload))
        })),
      updateQuantity: (payload) =>
        set((state) => ({
          lines: state.lines
            .map((line) => (isSameLine(line, payload) ? { ...line, quantity: Math.max(1, payload.quantity) } : line))
            .filter((line) => line.quantity > 0)
        })),
      clear: () => set({ lines: [] })
    }),
    { name: "erdman-cart" }
  )
);