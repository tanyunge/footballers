import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import LegalModalHost from "@/components/LegalModalHost";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RouteScrollManager from "@/components/RouteScrollManager";

export const metadata: Metadata = {
  title: "Footballers | Independent Football Coverage",
  description: "Editorial football coverage focused on World Cup 2026, analysis, and the stories shaping the game.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased flex flex-col">
        <Suspense fallback={null}>
          <RouteScrollManager />
        </Suspense>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <Suspense fallback={null}>
          <LegalModalHost />
        </Suspense>
        <Suspense fallback={null}>
          <CookieBanner />
        </Suspense>
      </body>
    </html>
  );
}
