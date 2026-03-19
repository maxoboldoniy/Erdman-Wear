import Link from "next/link";
import Image from "next/image";

import { routes } from "@/shared/constants/routes";
import { Button } from "@/shared/ui/button";

export const Hero = () => (
  <section className="container-x mt-8">
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card/40 p-6 md:p-10">
        <p className="editorial-kicker">SS26 / New Drop</p>
        <h1 className="mt-4 max-w-2xl font-display text-6xl uppercase leading-[0.88] tracking-tightest md:text-8xl">
          Wide Means Freedom.
        </h1>
        <p className="mt-5 max-w-lg text-sm text-muted-foreground md:text-base">
          Washed denim, loose silhouettes, and rare hoodie pieces engineered for a sharp underground profile.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href={routes.catalog}>Shop Drop</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={routes.lookbook}>View Lookbook</Link>
          </Button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-border">
        <Image
          src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1400&q=80"
          alt="ERDMAN denim campaign"
          width={1200}
          height={1500}
          className="h-full min-h-[420px] w-full object-cover"
        />
      </div>
    </div>
  </section>
);