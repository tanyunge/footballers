import type { Metadata } from "next";
import "./globals.css";
import { JsonLd } from "@/components/seo/JsonLd";
import { CookieConsent } from "@/components/compliance";

export const metadata: Metadata = {
  metadataBase: new URL("https://footballers.com"),
  title: {
    default: "Footballers | Growth Partner for Brands & Apps",
    template: "%s | Footballers",
  },
  description: "A football-focused growth partner for brands, apps, and global campaigns. We help advertisers connect with football-driven audiences through vertical expertise, strategic packaging, and product-backed execution.",
  keywords: ["football marketing", "World Cup campaign", "sports app growth", "football audience marketing", "global sports campaign"],
  authors: [{ name: "Footballers" }],
  creator: "Footballers",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://footballers.com",
    siteName: "Footballers",
    title: "Footballers | Growth Partner for Brands & Apps",
    description: "A football-focused growth partner for brands, apps, and global campaigns.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Footballers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Footballers | Growth Partner for Brands & Apps",
    description: "A football-focused growth partner for brands, apps, and global campaigns.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-dark-950">
        <JsonLd />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
