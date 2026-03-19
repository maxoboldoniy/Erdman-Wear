import { NewsletterForm } from "@/features/subscribe-newsletter/newsletter-form";
import { SectionHeading } from "@/shared/ui/section-heading";

export const NewsletterBlock = () => (
  <section className="container-x mt-20">
    <div className="rounded-2xl border border-border bg-card/30 p-6 md:p-10">
      <SectionHeading
        kicker="Private Access"
        title="Join The Inner List"
        description="Drop alerts, editorial previews, and limited release windows."
      />
      <div className="mt-6 max-w-xl">
        <NewsletterForm />
      </div>
    </div>
  </section>
);