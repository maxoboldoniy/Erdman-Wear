import { Footer, Header } from "@/widgets";
import { CartPageClient } from "@/pages/cart-page/cart-page-client";

export const CartPage = () => (
  <>
    <Header />
    <main className="container-x space-y-6 py-8 pb-16">
      <div>
        <p className="editorial-kicker">Cart</p>
        <h1 className="font-display text-6xl uppercase tracking-tightest">Your Selection</h1>
      </div>
      <CartPageClient />
    </main>
    <Footer />
  </>
);