import type { Metadata } from "next";
import { CartProvider } from "./_components/CartContext";
import { satoshi } from "./fonts";
import "./globals.css";
import Navbar from "./_components/Navbar";
import Footer from "./_components/Footer";

export const metadata: Metadata = {
  title: "Scoop — Playful Fashion Store",
  description:
    "Discover your next look. Mix and match a playful wardrobe with Scoop.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${satoshi.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <Navbar />
          {children} <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
