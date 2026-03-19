import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/shared/lib/utils";

type Crumb = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: Crumb[];
  className?: string;
};

export const Breadcrumbs = ({ items, className }: BreadcrumbsProps) => (
  <nav aria-label="Breadcrumb" className={cn("flex items-center text-xs uppercase tracking-[0.2em]", className)}>
    <ol className="flex items-center gap-2 text-muted-foreground">
      {items.map((item, index) => {
        const last = index === items.length - 1;

        return (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {last || !item.href ? (
              <span className="text-foreground">{item.label}</span>
            ) : (
              <Link className="transition hover:text-foreground" href={item.href}>
                {item.label}
              </Link>
            )}
            {!last ? <ChevronRight className="h-3 w-3" /> : null}
          </li>
        );
      })}
    </ol>
  </nav>
);