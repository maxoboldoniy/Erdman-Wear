import { Footer, Header } from "@/widgets";
import { CheckoutPageClient } from "@/pages/checkout-page/checkout-page-client";

export const CheckoutPage = () => (
  <>
    <Header />
    <main className="container-x space-y-6 py-8 pb-16">
      <div>
        <p className="editorial-kicker">Checkout</p>
        <h1 className="font-display text-6xl uppercase tracking-tightest">Complete Your Order</h1>
      </div>
      <CheckoutPageClient />
    </main>
    <Footer />
  </>
);