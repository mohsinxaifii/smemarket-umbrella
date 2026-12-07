import Image from "next/image";
import { Play } from "lucide-react";
import { Hero, Head, Section, Included } from "@/components/services/kit";
import type { Offer } from "@/lib/offers";

const DAY = [
  ["8:30", "Crew arrives", "Lights and sound set up, quietly, around your opening hours."],
  ["9:30", "Your space", "The room, the counter, the details customers notice."],
  ["11:00", "Your product", "Close-ups of what you make or sell, done properly."],
  ["13:00", "Your people", "You and your team at work, plus a short piece to camera if you want one."],
  ["15:00", "Wrap", "Packed up. Edits start the next day."],
];

export default function VideoProduction({ o }: { o: Offer }) {
  return (
    <>
      <Hero
        o={o}
        art={
          <div className="mx-auto max-w-[580px] rounded-[22px] bg-[#141414] p-3 shadow-[0_40px_100px_-30px_rgba(0,0,0,.95)] ring-1 ring-white/12">
            <div className="relative aspect-video overflow-hidden rounded-[14px]">
              <Image src={o.img} alt="A chef plating a dish, filmed for a restaurant's brand video" fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" style={{ objectPosition: "40% 60%" }} />
              <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-md bg-black/60 px-2 py-1 text-[11px] font-medium text-white">
                <span className="size-2 animate-pulse rounded-full bg-[#ff3b30]" /> REC
              </span>
              <span className="absolute right-3 top-3 rounded-md bg-black/60 px-2 py-1 font-mono text-[11px] text-white">00:00:42:18</span>
              <span className="absolute inset-x-6 bottom-6 text-[clamp(1rem,2vw,1.35rem)] font-medium text-white drop-shadow">Every plate, made by hand.</span>
            </div>
            {/* the edit */}
            <div className="mt-3 space-y-1.5 px-1">
              <div className="flex gap-1">
                {[22, 10, 16, 8, 18, 12, 14].map((w, i) => (
                  <span key={i} className="relative h-9 overflow-hidden rounded-[5px] ring-1 ring-white/10" style={{ width: `${w}%` }}>
                    <Image src={o.img} alt="" fill sizes="80px" className="object-cover opacity-70" style={{ objectPosition: `${(i * 17) % 100}% ${40 + (i % 3) * 15}%` }} />
                  </span>
                ))}
              </div>
              <div className="h-4 rounded-[4px] bg-[repeating-linear-gradient(90deg,#d4ff3f55_0_2px,transparent_2px_5px)]" />
              <div className="flex items-center justify-between pt-1 text-[11px] text-white/45">
                <span>Brand film · 60s · edit 2</span>
                <span>Music · captions · colour</span>
              </div>
            </div>
          </div>
        }
      />

      {/* the shoot day */}
      <Section alt>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Head label="The shoot day" note="We plan the shot list with you first, then our crew comes to you, anywhere in the UAE. Here is what a typical day looks like.">
            One day at your place.
          </Head>
          <ol className="relative border-l border-white/10 pl-8">
            {DAY.map(([t, h, d]) => (
              <li key={t} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[38px] top-1 size-3.5 rounded-full bg-lime ring-4 ring-paper-2" />
                <span className="text-[13px] tabular-nums text-lime">{t}</span>
                <p className="mt-1 text-[19px] font-medium tracking-tight">{h}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* many cuts */}
      <Section>
        <Head label="What you get" note="One shoot becomes a set of finished videos, each cut and sized for where it will play.">
          One shoot. Many videos.
        </Head>
        <div className="mt-12 grid grid-cols-2 items-end gap-4 md:grid-cols-[2fr_1fr_1fr_1.2fr]">
          {[
            ["aspect-video col-span-2 md:col-span-1", "35% 55%", "Brand film", "60s · website & YouTube"],
            ["aspect-[9/16]", "55% 70%", "Reel", "15s · Instagram & TikTok"],
            ["aspect-[9/16]", "20% 30%", "Reel", "15s · behind the scenes"],
            ["aspect-square", "45% 75%", "Ad versions", "1:1 · for paid ads"],
          ].map(([r, pos, t, d], i) => (
            <figure key={i}>
              <div className={`relative overflow-hidden rounded-[16px] ring-1 ring-white/10 ${r}`}>
                <Image src={o.img} alt="" fill sizes="(min-width:768px) 30vw, 50vw" className="object-cover" style={{ objectPosition: pos }} />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-10 place-items-center rounded-full bg-white/85">
                    <Play className="size-4 fill-black text-black" />
                  </span>
                </span>
              </div>
              <figcaption className="mt-3">
                <span className="block text-[16px] font-medium">{t}</span>
                <span className="block text-[13px] text-white/45">{d}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Included o={o} alt />
    </>
  );
}
