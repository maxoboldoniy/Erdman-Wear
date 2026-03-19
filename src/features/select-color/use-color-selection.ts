"use client";

import { useState } from "react";

export const useColorSelection = (initial?: string) => {
  const [color, setColor] = useState(initial ?? "");

  return {
    color,
    setColor
  };
};