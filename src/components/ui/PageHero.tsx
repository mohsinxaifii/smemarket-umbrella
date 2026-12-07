import Image from "next/image";
import { SplitHeading } from "@/components/ui/Reveal";
import type { Body, Cast, Mood } from "@/components/ui/Character";
import { Dock } from "@/components/home/Floaters";

/**
 * Top of an inner page, all inside the first screen: the title, a line and the buttons on the left; a tall
 * photo on the right with the service's tile in its corner and, if given, something live on top (`live`).
 * (`note`, `tone` and `person.role` are accepted for older callers but not shown.)
 */
export default function PageHero({
  eyebrow,
  title,
  intro,
  actions,
  image,
  alt,
  person,
  pos = "50% 40%",
  live,
}: {
  eyebrow: string;
  title: string;
  intro: React.ReactNode;
  actions?: React.ReactNode;
  image?: string;
  alt?: string;
  person?: { who: Cast; mood: Mood; body: Body; role: string };
  tone?: string;
  note?: React.ReactNode;
  pos?: string;
  live?: React.ReactNode;
}) {
  return (
    <section className="bg-paper pb-14 pt-[100px] md:pb-20 lg:flex lg:min-h-[min(100svh,900px)] lg:items-center lg:pb-12 lg:pt-[92px]">
      <div className="container-x grid w-full items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div>
          <p className="label animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_both]">{eyebrow}</p>
          <SplitHeading as="h1" immediate className="display mt-4 pb-[0.08em] text-[clamp(2.6rem,min(5.2vw,10vh),5.2rem)]">
            {title}
          </SplitHeading>
          <div className="mt-5 max-w-[40ch] animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.3s_both] text-[17px] leading-relaxed text-ink-2 md:text-[19px]">{intro}</div>
          {actions && <div className="mt-8 flex animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.45s_both] flex-wrap items-center gap-3">{actions}</div>}
        </div>

        {image && (
          <div className="relative animate-[pageIn_1s_cubic-bezier(.16,1,.3,1)_.2s_both]">
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-[24px] bg-paper-2 sm:rounded-[32px] lg:aspect-auto lg:h-[min(640px,calc(100svh-180px))]">
              <Image quality={90} src={image} alt={alt ?? ""} fill priority sizes="(min-width:1024px) 48vw, 100vw" className="object-cover grayscale" style={{ objectPosition: pos }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
            </div>
            {person && (
              <span className="absolute bottom-4 left-4 block size-14 md:bottom-6 md:left-6 md:size-[72px]">
                <Dock slug="page" pri={2} className="absolute inset-0 !aspect-auto" />
              </span>
            )}
            {live && <div className="absolute bottom-3 right-3 md:bottom-5 md:right-5">{live}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
