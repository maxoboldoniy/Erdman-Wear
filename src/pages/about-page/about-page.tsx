import { Footer, Header } from "@/widgets";

export const AboutPage = () => (
  <>
    <Header />
    <main className="container-x space-y-10 py-10 pb-20">
      <section className="max-w-4xl space-y-5">
        <p className="editorial-kicker">About ERDMAN</p>
        <h1 className="font-display text-7xl uppercase leading-[0.85] tracking-tightest md:text-8xl">
          Premium Underground Denim
        </h1>
        <p className="text-lg text-muted-foreground">
          ERDMAN is a fashion label focused on silhouette-first dressing. We design wide jeans, flared cuts, washed denim,
          and rare pieces that carry presence without noise.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-border bg-card/40 p-5">
          <p className="editorial-kicker">Philosophy</p>
          <p className="mt-3 text-sm text-muted-foreground">
            We build around proportion. Width, flare, drop, and stack define the line before color does.
          </p>
        </article>
        <article className="rounded-xl border border-border bg-card/40 p-5">
          <p className="editorial-kicker">Creative Direction</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Editorial references, indie sleaze tension, and industrial textures. Controlled chaos, not clutter.
          </p>
        </article>
        <article className="rounded-xl border border-border bg-card/40 p-5">
          <p className="editorial-kicker">Mood</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Underground but expensive. Trend-aware but independent. Not for everyone.
          </p>
        </article>
      </section>
    </main>
    <Footer />
  </>
);