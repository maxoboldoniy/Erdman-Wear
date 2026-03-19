import Link from "next/link";

import { Button } from "@/shared/ui/button";

type EmptyStateProps = {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export const EmptyState = ({ title, description, ctaLabel, ctaHref }: EmptyStateProps) => (
  <div className="rounded-xl border border-dashed border-border bg-card/60 p-8 text-center">
    <h3 className="font-display text-3xl uppercase">{title}</h3>
    <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">{description}</p>
    {ctaLabel && ctaHref ? (
      <Button asChild className="mt-6">
        <Link href={ctaHref}>{ctaLabel}</Link>
      </Button>
    ) : null}
  </div>
);