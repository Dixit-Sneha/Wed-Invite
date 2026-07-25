import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Great_Vibes } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { FloralAnimation } from "@/components/FloralAnimation";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
});

export const metadata: Metadata = {
  title: "Tarun & Shreya | A Blessed Beginning",
  description: "Join us in celebrating the wedding of Tarun Dixit and Shreya Pandey on November 21st.",
  openGraph: {
    title: "Tarun & Shreya | A Blessed Beginning",
    description: "Join us in celebrating the wedding of Tarun Dixit and Shreya Pandey on November 21st.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorantGaramond.variable} ${manrope.variable} ${greatVibes.variable}`}>
      <body className="min-h-screen bg-[var(--ivory)] text-[var(--charcoal)] relative">

        {/* Floating petals & butterflies — site-wide */}
        <FloralAnimation />

        {/* Fixed ornate left border */}
        <div className="fixed inset-y-0 left-0 w-3 md:w-5 z-50 pointer-events-none flex flex-col">
          <div className="flex-1 border-r border-[var(--warm-gold)]/40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--ivory)] via-transparent to-[var(--ivory)] opacity-60" />
        </div>

        {/* Fixed ornate right border */}
        <div className="fixed inset-y-0 right-0 w-3 md:w-5 z-50 pointer-events-none flex flex-col">
          <div className="flex-1 border-l border-[var(--warm-gold)]/40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--ivory)] via-transparent to-[var(--ivory)] opacity-60" />
        </div>

        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
