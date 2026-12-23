import type { Metadata } from "next";
import { Libre_Caslon_Display, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { JsonLd } from "@/components/seo/JsonLd";

const caslon = Libre_Caslon_Display({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-caslon",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — A Wedding in Motion`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — A Wedding in Motion`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero/palace-courtyard-hero.jpg",
        width: 1600,
        height: 900,
        alt: "Love April Weddings — A Wedding in Motion",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — A Wedding in Motion`,
    description: siteConfig.description,
    images: ["/images/hero/palace-courtyard-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/love-april-favicon.png",
    apple: "/images/love-april-favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${caslon.variable} ${inter.variable}`}>
      <body className="bg-porcelain text-charcoal antialiased">
        <JsonLd />
        <ScrollToTop />
        <SmoothScrollProvider>
          <SiteHeader />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
