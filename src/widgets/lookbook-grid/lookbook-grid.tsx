import Image from "next/image";

import { lookbookCampaigns } from "@/entities/lookbook/config/lookbook-campaigns";
import { SectionHeading } from "@/shared/ui/section-heading";

export const LookbookGrid = () => (
  <section className="container-x mt-20 space-y-8">
    <SectionHeading
      kicker="Editorial"
      title="Lookbook Feed"
      description="Campaign-led styling from current ERDMAN archives."
    />

    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {lookbookCampaigns[0].shots.map((shot, index) => (
        <article key={shot.id} className="overflow-hidden rounded-xl border border-border bg-card">
          <Image
            src={shot.image}
            alt={shot.title}
            width={960}
            height={1200}
            className={`w-full object-cover ${index % 2 === 0 ? "h-[500px]" : "h-[430px]"}`}
          />
          <div className="p-4">
            <h3 className="font-display text-2xl uppercase tracking-tightest">{shot.title}</h3>
            <p className="text-sm text-muted-foreground">{shot.caption}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);