import Image from "next/image";

import { lookbookCampaigns } from "@/entities/lookbook/config/lookbook-campaigns";
import { Footer, Header } from "@/widgets";

export const LookbookPage = () => (
  <>
    <Header />
    <main className="pb-16">
      <section className="container-x py-8">
        <p className="editorial-kicker">Lookbook</p>
        <h1 className="mt-3 font-display text-7xl uppercase leading-[0.85] tracking-tightest md:text-8xl">
          Campaign Frames
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          ERDMAN styling archives. Image-led sequences built around wide structure, washed texture, and raw confidence.
        </p>
      </section>

      <section className="container-x space-y-14">
        {lookbookCampaigns.map((campaign) => (
          <article key={campaign.id} className="space-y-5">
            <div>
              <p className="editorial-kicker">{campaign.season}</p>
              <h2 className="font-display text-5xl uppercase tracking-tightest">{campaign.title}</h2>
              <p className="text-sm text-muted-foreground">{campaign.mood}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {campaign.shots.map((shot) => (
                <figure key={shot.id} className="space-y-2 overflow-hidden rounded-xl border border-border bg-card">
                  <Image src={shot.image} alt={shot.title} width={1200} height={1500} className="h-[520px] w-full object-cover" />
                  <figcaption className="p-4">
                    <p className="font-display text-2xl uppercase tracking-tightest">{shot.title}</p>
                    <p className="text-sm text-muted-foreground">{shot.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
    <Footer />
  </>
);