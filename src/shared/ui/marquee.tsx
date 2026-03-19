import { cn } from "@/shared/lib/utils";

type MarqueeProps = {
  items: string[];
  className?: string;
};

export const Marquee = ({ items, className }: MarqueeProps) => {
  const full = [...items, ...items];

  return (
    <div className={cn("overflow-hidden border-y border-border bg-card/30 py-3", className)}>
      <div className="animate-[marquee_30s_linear_infinite] whitespace-nowrap">
        {full.map((item, idx) => (
          <span key={`${item}-${idx}`} className="mx-5 font-display text-xl uppercase tracking-[0.15em] text-muted-foreground">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};