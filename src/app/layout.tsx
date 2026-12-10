import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE, OG_IMAGE } from "@/lib/site";
import Header from "@/components/layout/Header";
import FooterSwitch from "@/components/layout/FooterSwitch";
import Footer from "@/components/layout/Footer";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Curtain from "@/components/layout/Curtain";
import Intro from "@/components/home/Intro";
import { INTRO_GATE } from "@/lib/intro";
import CursorTip from "@/components/ui/CursorTip";
import Toaster from "@/components/ui/Toast";
import EmailCapture from "@/components/layout/EmailCapture";

const sans = Geist({ subsets: ["latin"], variable: "--ff-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--ff-mono", display: "swap" });
/** Accent face: one italic word per heading, never whole lines. */
const accent = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--ff-accent", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "SMEmarket | Everything your UAE SME needs, in one place",
    template: "%s | SMEmarket",
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: "SMEmarket | Everything your SME needs, in one place",
    description: SITE.description,
    locale: "en_AE",
    url: "/",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: "SMEmarket | Everything your SME needs, in one place", description: SITE.description, images: [OG_IMAGE.url] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  legalName: SITE.legal,
  url: SITE.url,
  email: SITE.email,
  telephone: SITE.phone,
  description: SITE.description,
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
  sameAs: ["https://growth.smemarket.ae"],
  address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE", streetAddress: "Meydan Free Zone" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${accent.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-black">
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main" className="bg-paper">
          {children}
        </main>
        <FooterSwitch>
          <Footer />
        </FooterSwitch>
        <WhatsAppFab />
        <Toaster />
        <Curtain />
        <Intro />
        <CursorTip />
        <EmailCapture />
      </body>
    </html>
  );
}
