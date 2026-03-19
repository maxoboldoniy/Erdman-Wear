"use client";

import Link from "next/link";

import { routes } from "@/shared/constants/routes";
import { useHydrated } from "@/shared/hooks/use-hydrated";
import { cn } from "@/shared/lib/utils";
import { useCartStore } from "@/shared/store/cart-store";
import { MobileNav } from "@/widgets/mobile-nav/mobile-nav";

const nav = [
  { label: "Catalog", href: routes.catalog },
  { label: "Lookbook", href: routes.lookbook },
  { label: "About", href: routes.about }
];

export const Header = ({ className }: { className?: string }) => {
  const hydrated = useHydrated();
  const count = useCartStore((state) => state.lines.reduce((sum, line) => sum + line.quantity, 0));

  return (
    <header className={cn("sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl", className)}>
      <div className="container-x flex h-16 items-center justify-between">
        <Link href={routes.home} className="font-display text-3xl uppercase tracking-tightest">
          ERDMAN
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm uppercase tracking-[0.16em] text-muted-foreground transition hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={routes.cart}
            className="focus-ring rounded-md border border-border px-3 py-2 text-xs uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground"
          >
            Cart {hydrated && count > 0 ? `(${count})` : ""}
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
};