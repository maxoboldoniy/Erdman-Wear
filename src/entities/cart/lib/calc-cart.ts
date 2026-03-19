import type { Product } from "@/entities/product/model/types";
import type { CartLine } from "@/entities/cart/model/types";

export const calcCartTotals = (lines: CartLine[], productMap: Map<string, Product>) => {
  const subtotal = lines.reduce((sum, line) => {
    const product = productMap.get(line.productId);
    if (!product) return sum;
    return sum + product.price * line.quantity;
  }, 0);

  const shipping = subtotal > 350 ? 0 : 18;
  const tax = subtotal * 0.07;

  return {
    subtotal,
    shipping,
    tax,
    total: subtotal + shipping + tax
  };
};