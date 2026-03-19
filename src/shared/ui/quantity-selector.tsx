"use client";

import { Minus, Plus } from "lucide-react";

import { IconButton } from "@/shared/ui/icon-button";

type QuantitySelectorProps = {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
};

export const QuantitySelector = ({ value, min = 1, max = 10, onChange }: QuantitySelectorProps) => {
  const dec = () => onChange(Math.max(min, value - 1));
  const inc = () => onChange(Math.min(max, value + 1));

  return (
    <div className="flex items-center gap-2">
      <IconButton aria-label="Decrease quantity" onClick={dec} disabled={value <= min}>
        <Minus className="h-4 w-4" />
      </IconButton>
      <span className="min-w-8 text-center text-sm font-medium">{value}</span>
      <IconButton aria-label="Increase quantity" onClick={inc} disabled={value >= max}>
        <Plus className="h-4 w-4" />
      </IconButton>
    </div>
  );
};