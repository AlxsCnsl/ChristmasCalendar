import type { Metadata, Viewport } from "next";
import { Mountains_of_Christmas, Nunito } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Garland } from "@/components/decor/Garland";
import { Snow } from "@/components/decor/Snow";
import "./globals.css";

const mountains = Mountains_of_Christmas({
  variable: "--font-mountains",
  weight: ["400", "700"],
  subsets: ["latin"],
  // Police fantaisie : Next n'a pas de métriques de repli pour elle.
  adjustFontFallback: false,
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Mes lettres au Père Noël",
    template: "%s · Mes lettres au Père Noël",
  },
  description: "Mes listes au Père Noël, par thème : choisis ce que tu offres, avec les liens pour l'acheter.",
};

// Barre du navigateur mobile aux couleurs du site (sapin foncé, comme le haut de page).
export const viewport: Viewport = {
  themeColor: "#063a20",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${mountains.variable} ${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Snow />
        <div className="sucre-orge h-4" aria-hidden />
        <Garland />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
