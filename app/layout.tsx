import type { Metadata } from "next";
import { CartProvider } from "@/lib/cart";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrueField Harvest — Farm-Fresh Produce, Pre-Booked for Tomorrow",
  description:
    "Pre-book tomorrow's harvest from real Indian farms. Get farm-fresh vegetables, herbs, and GI-tagged premium fruits delivered with unmatched freshness and transparency.",
  keywords: [
    "farm fresh",
    "organic produce",
    "harvest booking",
    "GI tagged fruits",
    "farm to home",
    "India",
    "fresh vegetables",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-1 pt-16 sm:pt-18">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
