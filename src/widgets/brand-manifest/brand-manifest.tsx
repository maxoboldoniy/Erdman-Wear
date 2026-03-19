import { brandManifest } from "@/entities/brand/config/manifest";
import { SectionHeading } from "@/shared/ui/section-heading";

export const BrandManifest = () => (
  <section className="container-x mt-20">
    <div className="rounded-2xl border border-border bg-card/20 p-6 md:p-10">
      <SectionHeading kicker="Manifest" title={brandManifest.title} description={brandManifest.statement} />
      <ul className="mt-8 grid gap-3 md:grid-cols-3">
        {brandManifest.values.map((value) => (
          <li key={value} className="rounded-lg border border-border bg-background/60 p-4 text-sm text-muted-foreground">
            {value}
          </li>
        ))}
      </ul>
    </div>
  </section>
);