import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { siteUrl } from "./site-url";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Living Smart | Rozwiązania dla inteligentnego domu",
    template: "%s | Living Smart"
  },
  description:
    "Projektujemy i wdrażamy systemy Smart Home, automatykę budynkową, KNX, Loxone, Control4, monitoring, alarmy, rolety, audio multiroom i zarządzanie energią.",
  icons: { icon: { url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/favicon-cztery-sceny.svg`, type: "image/svg+xml", sizes: "any" } },
  keywords: [
    "smart home",
    "automatyka budynkowa",
    "inteligentny dom",
    "KNX",
    "Loxone",
    "Control4",
    "monitoring CCTV",
    "multiroom audio",
    "Living Smart"
  ],
  openGraph: {
    title: "Living Smart | Rozwiązania dla inteligentnego domu",
    description:
      "Nowoczesne systemy Smart Home dla domów, apartamentów i biur.",
    url: siteUrl,
    siteName: "Living Smart",
    images: [
      {
        url: new URL("images/dom-przekroj.webp", siteUrl),
        width: 1672,
        height: 941,
        alt: "Przekrój inteligentnego domu z fotowoltaiką, ogrodem i ładowarką samochodową"
      }
    ],
    locale: "pl_PL",
    type: "website"
  },
  alternates: {
    canonical: siteUrl
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#F3EEE5",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="pl" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
