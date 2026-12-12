import type { Metadata, Viewport } from "next";
import { Clapperboard } from "lucide-react";
import { FilmHero, FilmShowcase, Storyboard, Formats, Craft, Toolkit, FilmSteps, FilmBand } from "@/components/concepts/Film";
import { FilmDock } from "@/components/concepts/FilmDock";
import FormBlock from "@/components/ui/FormBlock";
import AuditForm from "@/components/concepts/AuditForm";
import Faq from "@/components/home/Faq";
import { getPillar } from "@/lib/site";
import { FILM_FAQ, WA_FILM } from "@/components/concepts/film-data";

export const metadata: Metadata = {
  title: "AI Video Studio: brand films that look real, made with AI",
  description: "Cinematic brand films, product ads and reels for your business, made with AI and directed by our studio. No crew, no location, no reshoots.",
  robots: { index: false, follow: false },
};

// lets the bottom bar sit above the iPhone home indicator (env(safe-area-inset-bottom))
export const viewport: Viewport = { themeColor: "#050505", width: "device-width", initialScale: 1, viewportFit: "cover" };

/**
 * Ordered for conversion, one offer throughout: a free storyboard of their film.
 * 1. the offer over the film itself, with the field to claim it → feel the quality, act in one step
 * 2. the film, with sound, and its stills     → believe it's real, and that it's AI
 * 3. the storyboard we made for that film     → see exactly what the free offer is, claim it
 * 4. what we make, in every frame shape       → see it fits their brand
 * 5. a shoot against our studio; the tools    → trust the craft and the saving
 * 6. three steps, the first free; last push   → see it's easy and safe, act
 * 7. the form, then the questions             → claim it, and the last doubts
 */
export default function Page() {
  const p = getPillar("marketing");
  return (
    <>
      <FilmHero />
      <FilmShowcase />
      <Storyboard />
      <Formats />
      <Craft />
      <Toolkit />
      <FilmSteps />
      <FilmBand />
      <FormBlock
        id="brief"
        eyebrow="Free storyboard"
        title="Get your film's storyboard, free."
        intro="Your brand and how to reach you. A producer replies within one business day, then sends the script, key shots and look of your film. No cost, no obligation."
        person={p.person}
        tone={p.tone}
        wa="Hi SMEmarket, I'd like to talk about an AI video for my brand."
        badge={
          <span className="grid size-16 place-items-center rounded-2xl bg-lime text-black">
            <Clapperboard className="size-7" />
          </span>
        }
      >
        <AuditForm
          source="videostudio"
          topics={["Brand film", "Product ad", "Social reels", "AI presenter", "Seasonal campaign", "Other"]}
          subject="a free storyboard for an AI video"
          button="Get my free storyboard"
          siteLabel="Your website or Instagram"
          sitePlaceholder="yourbrand.com or @instagram"
          who="A producer"
          note="What you sell, and where the film will run."
          wa={WA_FILM}
        />
      </FormBlock>
      <div id="faq">
        <Faq tone="bg-paper-2" title="AI films, answered." items={FILM_FAQ} />
      </div>
      <FilmDock />
    </>
  );
}
