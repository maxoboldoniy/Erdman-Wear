"use client";

import { useState } from "react";

export const useSizeSelection = (initial?: string) => {
  const [size, setSize] = useState(initial ?? "");

  return {
    size,
    setSize
  };
};