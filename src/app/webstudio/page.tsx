import type { Metadata, Viewport } from "next";
import { Hero, Work, Steps, DesignBand } from "@/components/concepts/Focus";
import { Help } from "@/components/concepts/More";
import End from "@/components/concepts/End";
import { EnquiryDock, EnquiryPopup } from "@/components/concepts/Enquire";
import { DesignStudio } from "@/components/concepts/DesignPreview";

export const metadata: Metadata = {
  title: "See your new website in under a minute, free",
  description: "Type your website and see a new homepage for your business, in your own logo, fonts and colours. Then we build it: Shopify, WordPress or custom, designed and engineered in-house.",
  robots: { index: false, follow: false },
};

// lets the bottom bar sit above the iPhone home indicator (env(safe-area-inset-bottom))
export const viewport: Viewport = { themeColor: "#050505", width: "device-width", initialScale: 1, viewportFit: "cover" };

/**
 * Ordered for conversion, the same on every screen, with one offer throughout ("Design my website"):
 * 1. the promise and the design bar        → act now
 * 2. proof: before/after, then live work   → believe it works
 * 3. what you get                          → know what you're buying
 * 4. how it works, the first step free     → see it's easy and safe
 * 5. design it now                         → act, second chance
 * 6. talk to a project lead, then the FAQ  → the ones who want a person, and the last doubts
 */
export default function Page() {
  return (
    <>
      <Hero />
      <div id="results" className="scroll-mt-4"><Work /></div>
      <div id="services" className="scroll-mt-4"><Help /></div>
      <Steps />
      <div id="design"><DesignBand /></div>
      <End source="webstudio" />
      <EnquiryDock />
      <EnquiryPopup />
      <DesignStudio />
    </>
  );
}
