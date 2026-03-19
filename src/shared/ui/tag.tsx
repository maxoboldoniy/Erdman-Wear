import { cn } from "@/shared/lib/utils";

export const Tag = ({ children, className }: { children: string; className?: string }) => (
  <span className={cn("inline-flex rounded-md border border-border bg-card px-2 py-1 text-xs uppercase tracking-[0.12em]", className)}>
    {children}
  </span>
);