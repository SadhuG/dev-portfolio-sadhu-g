import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Footer } from "@/components/site/footer";
import { TopBar } from "@/components/site/top-bar";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SadhuG: websites designed and built by Sudhansh Singh",
    template: "%s · SadhuG",
  },
  description:
    "I design and build websites, landing pages and custom tools for studios, agencies and small businesses, so the right clients find you, trust what they see and get in touch.",
  applicationName: "SadhuG",
  authors: [{ name: "Sudhansh Singh" }],
  creator: "Sudhansh Singh",
  openGraph: { type: "website", siteName: "SadhuG", locale: "en_IN" },
  twitter: { card: "summary_large_image", creator: "@iamsudhug" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3f5f7",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-white focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <TopBar />
        <div id="main">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
