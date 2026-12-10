import type { Metadata, Viewport } from "next";
import { Hero, Difference, Work, Steps, Offer } from "@/components/concepts/Focus";
import { Help, Included, Platforms, Team } from "@/components/concepts/More";
import Who from "@/components/concepts/Who";
import End from "@/components/concepts/End";
import { EnquiryDock, EnquiryPopup } from "@/components/concepts/Enquire";

export const metadata: Metadata = {
  title: "Websites that sell: more customers from the same traffic",
  description: "We rebuild websites to sell. Shopify, WordPress or custom, designed and engineered in-house. Start with a free audit of your current site.",
  robots: { index: false, follow: false },
};

// lets the bottom bar sit above the iPhone home indicator (env(safe-area-inset-bottom))
export const viewport: Viewport = { themeColor: "#050505", width: "device-width", initialScale: 1, viewportFit: "cover" };

/**
 * Phones: promise → proof → before/after → what we build → free audit → who for → steps → included → team → platforms → form.
 * Websites · promise → why most sites fail → how we help → who for → proof → what's included
 * → platforms → team → steps → free audit → form.
 */
export default function Page() {
  return (
    <>
      {/* phones read in a different order: proof and the offer first, the detail after */}
      <div className="flex flex-col">
        <div className="max-md:order-1"><Hero /></div>
        <div id="results" className="scroll-mt-4 max-md:order-3"><Difference /></div>
        <div id="services" className="scroll-mt-4 max-md:order-4"><Help /></div>
        <div id="who" className="scroll-mt-4 max-md:order-6"><Who /></div>
        <div className="max-md:order-2"><Work /></div>
        <div id="included" className="scroll-mt-4 max-md:order-8"><Included /></div>
        <div id="platforms" className="scroll-mt-4 max-md:order-10"><Platforms /></div>
        <div id="process" className="scroll-mt-4 max-md:order-9"><Team /></div>
        <div className="max-md:order-7"><Steps /></div>
        <div className="max-md:order-5"><Offer /></div>
        <div className="max-md:order-11"><End source="webstudio" /></div>
      </div>
      <EnquiryDock />
      <EnquiryPopup />
    </>
  );
}
