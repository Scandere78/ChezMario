import type { Metadata } from "next";
import { Fraunces, EB_Garamond, Pinyon_Script, JetBrains_Mono, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "opsz"],
  display: "swap"
});

const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-garamond",
  display: "swap"
});

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap"
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-italic",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-noir",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Chez Mario — Trattoria & Pizzeria · Saint-Germain-en-Laye",
  description:
    "Restaurant italien & pizzeria à Saint-Germain-en-Laye. Pizzas au feu de bois, pâtes fraîches, viandes & poissons. Sur place, à emporter, retrait au pas de porte.",
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${garamond.variable} ${pinyon.variable} ${mono.variable} ${playfair.variable}`}
    >
      <body className="grain antialiased">
        <Navbar />
        <main className="overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
