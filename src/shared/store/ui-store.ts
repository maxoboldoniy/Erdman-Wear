"use client";

import { create } from "zustand";

type UiStore = {
  mobileNavOpen: boolean;
  mobileFiltersOpen: boolean;
  quickViewProductId: string | null;
  setMobileNavOpen: (value: boolean) => void;
  setMobileFiltersOpen: (value: boolean) => void;
  setQuickViewProductId: (value: string | null) => void;
};

export const useUiStore = create<UiStore>((set) => ({
  mobileNavOpen: false,
  mobileFiltersOpen: false,
  quickViewProductId: null,
  setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
  setMobileFiltersOpen: (mobileFiltersOpen) => set({ mobileFiltersOpen }),
  setQuickViewProductId: (quickViewProductId) => set({ quickViewProductId })
}));