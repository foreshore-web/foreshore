import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import RepeatHashScroll from "@/components/site/RepeatHashScroll";
import { getSite, getSiteUrl } from "@/lib/content";

/* Self-hosted font files (Inter, Bricolage Grotesque and Anton, all free open-source fonts). */
const inter = localFont({
  src: [
    { path: "../fonts/inter-latin.woff2", weight: "400 600", style: "normal" },
    { path: "../fonts/inter-latin-ext.woff2", weight: "400 600", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const bricolage = localFont({
  src: [
    { path: "../fonts/bricolage-latin.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/bricolage-latin-ext.woff2", weight: "200 800", style: "normal" },
  ],
  variable: "--font-bricolage",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

/* Used by the hero headline only. */
const anton = localFont({
  src: [
    { path: "../fonts/anton-latin.woff2", weight: "400", style: "normal" },
    { path: "../fonts/anton-latin-ext.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-poster",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

const site = getSite();

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: site.seo.title,
  description: site.seo.description,
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    siteName: site.studioName,
    locale: "en_CA",
    type: "website",
    images: site.seo.shareImage ? [site.seo.shareImage] : [],
  },
  icons: "/icon.svg",
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${inter.variable} ${bricolage.variable} ${anton.variable}`}>
      <body>
        {children}
        <RepeatHashScroll />
      </body>
    </html>
  );
}
