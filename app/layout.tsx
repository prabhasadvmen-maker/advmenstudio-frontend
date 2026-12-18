import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ScrollReveals } from "@/components/shared/ScrollReveals";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { StructuredData } from "@/components/shared/StructuredData";
import { SITE_URL, studio } from "@/lib/site";
import { siteMedia } from "@/lib/frames";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ADVMEN STUDIO — Photography, Videography & Creative Production",
    template: "%s | ADVMEN STUDIO",
  },
  description: studio.description,
  applicationName: studio.name,
  keywords: [
    "photography studio",
    "videography",
    "creative production house",
    "product photography",
    "event photography",
    "brand films",
    "reels production",
    "YouTube video production",
    "commercial film production",
    "ADVMEN STUDIO",
  ],
  authors: [{ name: studio.name }],
  creator: studio.name,
  publisher: studio.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: studio.name,
    title: "ADVMEN STUDIO — We Create Visual Stories",
    description: studio.description,
    url: SITE_URL,
    locale: "en_IN",
    images: [
      {
        url: siteMedia.hero.poster,
        width: 1600,
        height: 1067,
        alt: "ADVMEN STUDIO — professional camera setup in the production space",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ADVMEN STUDIO — We Create Visual Stories",
    description: studio.description,
    images: [siteMedia.hero.poster],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "Photography & Video Production",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-ink">
        <StructuredData />
        <Preloader />
        <SmoothScroll>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-white"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
        <FloatingButtons />
        <ScrollReveals />
      </body>
    </html>
  );
}
