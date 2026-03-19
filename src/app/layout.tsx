import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import "@/app/globals.css";

import { Providers } from "@/app/providers";
import { QuickViewProductDialog } from "@/features/quick-view-product/quick-view-dialog";
import { siteConfig } from "@/shared/config/site";

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display"
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Wide Means Freedom`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    url: siteConfig.url,
    images: [siteConfig.ogImage]
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage]
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${display.variable} ${body.variable} bg-background font-body text-foreground antialiased`}>
        <Providers>
          {children}
          <QuickViewProductDialog />
        </Providers>
      </body>
    </html>
  );
}