import { Footer, Header } from "@/widgets";
import { CatalogPageClient } from "@/pages/catalog-page/catalog-page-client";

export const CatalogPage = () => (
  <>
    <Header />
    <main>
      <CatalogPageClient />
    </main>
    <Footer />
  </>
);