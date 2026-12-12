import type { Metadata, Viewport } from "next";
import { Clapperboard } from "lucide-react";
import { FilmHero, FilmShowcase, FilmCampaign, Storyboard, Formats, Toolkit, FilmSteps, BriefAside } from "@/components/concepts/Film";
import { FilmDock } from "@/components/concepts/FilmDock";
import FormBlock from "@/components/ui/FormBlock";
import AuditForm from "@/components/concepts/AuditForm";
import Faq from "@/components/home/Faq";
import { getPillar } from "@/lib/site";
import { FILM_FAQ, WA_FILM } from "@/components/concepts/film-data";

export const metadata: Metadata = {
  title: "AI Video Studio: brand films, ads and reels made with AI",
  description: "Cinematic brand films, product ads and reels for your business, made with AI and directed by our studio. No crew, no location, no reshoots.",
  robots: { index: false, follow: false },
};

// lets the bottom bar sit above the iPhone home indicator (env(safe-area-inset-bottom))
export const viewport: Viewport = { themeColor: "#050505", width: "device-width", initialScale: 1, viewportFit: "cover" };

/**
 * Ordered for conversion, one offer throughout: a free storyboard of their film.
 * Its own layout (not the Websites page's): a film set, not a product screen.
 * 1. what we sell, the field to claim it, our work playing in every format → act in one step
 * 2. the brand film (muted), then the rest of the campaign             → see it's real work
 * 3. how it works, as a strip of film                                     → see it's easy and safe
 * 4. the storyboard we made; what we make; our AI partners                → see the offer, the fit, the craft
 * 5. the form, with what the storyboard holds beside it; the questions → act, last doubts
 */
export default function Page() {
  const p = getPillar("marketing");
  return (
    <>
      {/* the opening curtain is switched off for now: put <FilmCurtain /> back here to bring it back */}
      <FilmHero />
      <FilmShowcase />
      <FilmCampaign />
      <FilmSteps />
      <Storyboard />
      <Formats />
      <Toolkit />
      <FormBlock
        id="brief"
        eyebrow="Free storyboard"
        title="Get your free storyboard."
        intro="Your brand and how to reach you. A producer replies within one business day, then sends the script, key shots and look of your film. No cost, no obligation."
        person={p.person}
        tone={p.tone}
        wa="Hi SMEmarket, I'd like to talk about an AI video for my brand."
        aside={<BriefAside />}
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
          email={false}
        />
      </FormBlock>
      <div id="faq">
        <Faq tone="bg-paper-2" title="AI films, answered." items={FILM_FAQ} />
      </div>
      <FilmDock />
    </>
  );
}
