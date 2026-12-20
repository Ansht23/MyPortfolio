import type { Metadata } from "next";
import { siteUrl, siteTitle, siteDescription, indexable } from "../data/site";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/caveat";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: "/" },
  authors: [{ name: "Ansh Tiwari", url: siteUrl.href }],
  robots: { index: indexable, follow: true },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl.href,
    siteName: "Ansh Tiwari",
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription, images: [{ url: "/opengraph-image", alt: "Ansh Tiwari, full-stack developer" }] },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
