import Link from "next/link";

import { routes } from "@/shared/constants/routes";

export const Footer = () => (
  <footer className="mt-20 border-t border-border bg-card/20">
    <div className="container-x grid gap-10 py-12 md:grid-cols-3">
      <div>
        <p className="font-display text-4xl uppercase tracking-tightest">ERDMAN</p>
        <p className="mt-2 max-w-xs text-sm text-muted-foreground">
          Premium underground denim and rare pieces designed around silhouette.
        </p>
      </div>
      <div>
        <p className="editorial-kicker">Navigate</p>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li>
            <Link href={routes.catalog}>Catalog</Link>
          </li>
          <li>
            <Link href={routes.lookbook}>Lookbook</Link>
          </li>
          <li>
            <Link href={routes.about}>About</Link>
          </li>
        </ul>
      </div>
      <div>
        <p className="editorial-kicker">Client Service</p>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li>Shipping in 24-48h</li>
          <li>Returns in 14-30 days</li>
          <li>Support: studio@erdman.example</li>
        </ul>
      </div>
    </div>
  </footer>
);