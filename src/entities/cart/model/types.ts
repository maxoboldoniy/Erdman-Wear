export type CartLine = {
  productId: string;
  size: string;
  color: string;
  quantity: number;
};

export type Cart = {
  lines: CartLine[];
};