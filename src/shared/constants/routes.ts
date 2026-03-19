export const routes = {
  home: "/",
  catalog: "/catalog",
  lookbook: "/lookbook",
  about: "/about",
  cart: "/cart",
  checkout: "/checkout",
  product: (slug: string) => `/product/${slug}`
} as const;