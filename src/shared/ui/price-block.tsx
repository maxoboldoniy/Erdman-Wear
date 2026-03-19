import { formatPrice } from "@/shared/lib/format";
import { cn } from "@/shared/lib/utils";

type PriceBlockProps = {
  price: number;
  currency: string;
  compareAt?: number;
  className?: string;
};

export const PriceBlock = ({ price, currency, compareAt, className }: PriceBlockProps) => (
  <div className={cn("flex items-center gap-2", className)}>
    <span className="text-lg font-semibold text-foreground">{formatPrice(price, currency)}</span>
    {compareAt ? <span className="text-sm text-muted-foreground line-through">{formatPrice(compareAt, currency)}</span> : null}
  </div>
);