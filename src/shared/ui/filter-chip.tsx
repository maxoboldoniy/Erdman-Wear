import { cn } from "@/shared/lib/utils";

type FilterChipProps = {
  label: string;
  active?: boolean;
  onClick?: () => void;
};

export const FilterChip = ({ label, active, onClick }: FilterChipProps) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      "focus-ring rounded-full border px-3 py-1.5 text-xs uppercase tracking-[0.12em] transition",
      active
        ? "border-primary/60 bg-primary/20 text-primary"
        : "border-border bg-card text-muted-foreground hover:text-foreground"
    )}
  >
    {label}
  </button>
);