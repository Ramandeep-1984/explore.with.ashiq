import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SITE } from "@/data/brand";
import "./globals.css";

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@600;700&family=Playfair+Display:ital,wght@0,700;0,900;1,400;1,700&display=swap";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  keywords: [
    "Gulmarg",
    "Kashmir",
    "Explore with Ashiq",
    "Gulmarg travel guide",
    "Kashmir mountains",
    "snowboarding Gulmarg",
    "skiing Gulmarg",
    "Gulmarg photography",
    "winter adventures Kashmir",
    "local guide Baramulla",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Ashiq snowboarding in Gulmarg, Kashmir",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: SITE.themeColor,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link href={FONT_HREF} rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
