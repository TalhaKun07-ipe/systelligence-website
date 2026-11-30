import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { site } from "@/site.config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const description =
  "You build the product. We find the law firms that need it, reach their owners and book qualified meetings on your calendar. You own every domain, list and sequence.";

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: "Systelligence | GTM engineering for legal tech",
  description,
  openGraph: {
    title: "Systelligence | GTM engineering for legal tech",
    description,
    url: site.siteUrl,
    siteName: "Systelligence",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Systelligence | GTM engineering for legal tech",
    description,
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
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-btn)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:outline-none"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
