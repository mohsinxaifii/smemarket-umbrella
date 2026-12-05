import Image from "next/image";
import { SplitHeading } from "@/components/ui/Reveal";
import type { Body, Cast, Mood } from "@/components/ui/Character";
import { Dock } from "@/components/home/Floaters";

/** Top of an inner page: words on the left, a photo with the person who looks after this on the right. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  actions,
  image,
  alt,
  person,
  tone = "bg-paper-2",
  note,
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
}) {
  return (
    <section className="bg-paper pb-12 pt-[108px] md:pb-20 md:pt-[128px]">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <p className="label animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_both]">{eyebrow}</p>
          <SplitHeading as="h1" immediate className="display mt-4 text-[clamp(2.6rem,min(5.8vw,10vh),5.4rem)]">
            {title}
          </SplitHeading>
          <div className="mt-4 max-w-xl animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.3s_both] text-[17px] leading-relaxed text-ink-2 sm:mt-5 sm:text-[18px] md:text-[20px]">{intro}</div>
          {actions && <div className="mt-8 flex animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.45s_both] flex-col gap-3 sm:flex-row">{actions}</div>}
          {note && <div className="mt-6 hidden animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.55s_both] text-[15px] text-muted sm:block">{note}</div>}
        </div>

        <div className="relative animate-[pageIn_1s_cubic-bezier(.16,1,.3,1)_.2s_both]">
          <div className={`relative aspect-[16/10] overflow-hidden rounded-[24px] sm:aspect-[4/3.4] sm:rounded-[32px] ${tone}`}>
            {image && <Image quality={90} src={image} alt={alt ?? ""} fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />}
            {image && <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />}
          </div>
          {person && (
            <div className="absolute bottom-4 left-4 flex items-center gap-3 md:bottom-6 md:left-6">
              <span className="relative block size-14 shrink-0 md:size-[72px]">
                <Dock slug="page" pri={2} className="absolute inset-0 !aspect-auto" />
              </span>
              <span className="rounded-full border border-white/15 bg-black/45 px-4 py-2 text-[14px] font-medium text-white backdrop-blur-md">{person.role}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
