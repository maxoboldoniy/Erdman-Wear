# ERDMAN - Enterprise Fashion Commerce Frontend

Production-grade Next.js App Router implementation for **ERDMAN**, a premium underground fashion brand with editorial commerce UX.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn-style UI primitives
- Framer Motion
- Zustand
- TanStack Query
- React Hook Form + Zod
- `clsx` + `class-variance-authority`
- `lucide-react`

## Run

```bash
npm install
npm run dev
```

Optional checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Architecture (FSD)

```text
src/
  app/            # Next routes, layout, providers, metadata, loading/error/not-found
  pages/          # Page compositions (home, catalog, product, lookbook, about, cart, checkout)
  widgets/        # Large compositional blocks (hero, header, footer, catalog toolbar, etc.)
  features/       # User interactions/business actions (cart, wishlist, filters, quick view, forms)
  entities/       # Domain models and APIs (product, category, lookbook, cart, brand, user)
  shared/         # Cross-project foundation (ui, config, styles, lib, hooks, store, motion, constants)
```

## Implemented Pages

- `/` Home
- `/catalog` Catalog with filters, sorting, search, loading skeletons, empty state
- `/product/[slug]` Product detail with gallery, zoom, size/color/quantity, cart/wishlist, related strip
- `/lookbook` Editorial campaign grid
- `/about` Brand identity and philosophy
- `/cart` Editable cart lines, promo stub, shipping estimate, summary
- `/checkout` Validated frontend checkout flow and order summary

## Domain + Data

- Strong TS domain types (`entities/*/model`)
- Zod schema for product entity
- Realistic mock inventory with:
  - category, fit, wash, sizes, colors
  - shipping/returns, model info
  - badges, featured flags, recommendation links
- Async-ready API layer (`entities/*/api`) using mocked delays for backend-like behavior

## State Strategy

- Zustand (client state):
  - cart (`shared/store/cart-store.ts`)
  - wishlist (`shared/store/wishlist-store.ts`)
  - UI drawers/quick view (`shared/store/ui-store.ts`)
  - catalog filters/sort/search (`shared/store/catalog-store.ts`)
- TanStack Query (async data):
  - product list/detail/featured hooks

## Design System

`shared/ui` contains reusable primitives and ERDMAN-specific components:

- Core: Button, IconButton, Input, Select, Checkbox, RadioGroup, Tabs, Badge, Card
- Overlay: Drawer, Dialog, Tooltip, Accordion
- Commerce: PriceBlock, QuantitySelector, FilterChip, EmptyState, Skeleton
- Editorial: SectionHeading, Breadcrumbs, Tag, Marquee

## Visual System

- Dark washed palette with denim/chrome accents
- High-contrast typography using `Bebas Neue` + `Manrope`
- Textured/grain layered backgrounds
- Mobile-first responsive layouts
- Restrained premium motion (hover zoom, subtle transitions, smooth drawers/dialogs)

## SEO + Metadata

- Structured `metadata` in `src/app/layout.tsx`
- `robots.ts`
- `sitemap.ts` with static and product URLs

## Notes

- Data/API are mocked but organized for low-friction backend integration.
- Quick view dialog is globally mounted in layout and triggered from product cards.