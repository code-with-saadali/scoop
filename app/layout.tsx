import type { Metadata } from "next";
import { CartProvider } from "./_components/CartContext";
import { satoshi } from "./fonts";
import "./globals.css";
import Navbar from "./_components/Navbar";
import Footer from "./_components/Footer";
import SmoothScroll from "./_components/SmoothScroll";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://scoop.store";
const SITE_DESC =
  "Scoop is a playful fashion store in gelato colours. Spin the reels, pick a flavour and shop whole looks — jackets, knitwear, tailoring, trousers and shoes.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Scoop — Playful Fashion in Gelato Colours",
    template: "%s · Scoop",
  },
  description: SITE_DESC,
  applicationName: "Scoop",
  keywords: [
    "Scoop",
    "fashion store",
    "gelato colours",
    "jackets",
    "knitwear",
    "tailoring",
    "trousers",
    "shoes",
    "women's fashion",
    "men's fashion",
    "shop the look",
    "Milan",
  ],
  authors: [{ name: "Scoop" }],
  creator: "Scoop",
  publisher: "Scoop",
  category: "shopping",
  openGraph: {
    type: "website",
    siteName: "Scoop",
    title: "Scoop — Playful Fashion in Gelato Colours",
    description: SITE_DESC,
    url: SITE_URL,
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Scoop" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Scoop — Playful Fashion in Gelato Colours",
    description: SITE_DESC,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  name: "Scoop",
  description: SITE_DESC,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og.png`,
  email: "hello@scoop.store",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via della Spiga 12",
    addressLocality: "Milan",
    addressCountry: "IT",
  },
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${satoshi.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <SmoothScroll>
          <CartProvider>
            <Navbar />
            {children} <Footer />
          </CartProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
