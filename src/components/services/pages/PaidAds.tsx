import Image from "next/image";
import { Check, Heart, MessageCircle, Send, Home, Search, SquarePlus, Clapperboard } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import KpiChart from "@/components/services/KpiChart";
import { Hero, Head, Section, Included, Phone, RAIL } from "@/components/services/kit";
import type { Offer } from "@/lib/offers";

/** A finished ad, made by Growth Studio's image model (GPT Image 2.6) for a café. */
function Creative({ img, alt, tall }: { img: string; alt: string; tall?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-black ${tall ? "aspect-[9/14]" : "aspect-square"}`}>
      <Image src={`/images/ai-${img}.jpg`} alt={alt} fill quality={90} sizes="(min-width:768px) 340px, 50vw" className="object-cover" />
    </div>
  );
}

const VARIANTS = [
  { img: "ad-v1", alt: "Ad: Breakfast for two, AED 49", pick: true },
  { img: "ad-v2", alt: "Ad: Your 7am table is ready" },
  { img: "ad-v3", alt: "Ad: Manakish, fresh every morning", pick: true },
  { img: "ad-v4", alt: "Ad: Weekday breakfast, 7 to 11am" },
  { img: "ad-v5", alt: "Ad: Book in one tap" },
  { img: "ad-v6", alt: "Ad: Al Barsha's breakfast spot", pick: true },
];

export default function PaidAds({ o }: { o: Offer }) {
  return (
    <>
      <Hero
        o={o}
        art={
          <div className="relative mx-auto h-[600px] max-w-[520px]">
            {/* the Google ad and a story, behind the phone */}
            <div className="absolute bottom-10 left-0 z-10 w-[240px] -rotate-3 rounded-[16px] bg-white p-4 text-black shadow-2xl ring-1 ring-black/5">
              <p className="text-[11px] text-black/50">
                <b className="font-semibold text-black">Sponsored</b> · beirutcafe.ae
              </p>
              <p className="mt-1 text-[15px] font-medium leading-snug text-[#1a0dab]">Breakfast in Al Barsha | Open from 7am</p>
              <p className="mt-1 text-[12px] leading-snug text-black/60">Fresh manakish, eggs and coffee. Book a table or order on WhatsApp.</p>
            </div>
            <div className="absolute right-0 top-12 w-[150px] rotate-6 overflow-hidden rounded-[18px] shadow-2xl ring-1 ring-white/10">
              <Creative img="ad-hero-story" alt="Story ad: Your 7am table is ready" tall />
            </div>
            <Phone className="absolute left-1/2 top-0 -translate-x-1/2">
              <div className="min-h-0 overflow-hidden">
                <div className="flex items-center gap-2 px-3 pb-2 text-[12px]">
                  <span className="grid size-7 place-items-center rounded-full bg-[#e0663a] text-[10px] font-bold text-white">BC</span>
                  <span className="leading-tight">
                    <b className="block font-semibold">beirutcafe</b>
                    <span className="text-[10px] text-black/50">Sponsored</span>
                  </span>
                </div>
                <Creative img="ad-hero-feed" alt="Feed ad: Breakfast for two, AED 49" />
                <div className="flex items-center justify-between bg-[#efefef] px-3 py-2.5 text-[12px] font-semibold">
                  Send message <span className="text-black/40">›</span>
                </div>
                <div className="flex gap-3 px-3 pt-2.5">
                  <Heart className="size-5" /> <MessageCircle className="size-5" /> <Send className="size-5" />
                </div>
                <p className="px-3 pt-1.5 text-[11px] leading-snug">
                  <b>beirutcafe</b> Weekday breakfast is back. Bring a friend, it&rsquo;s on us after 4 visits ☕
                </p>
                <p className="px-3 pt-1 text-[10.5px] text-black/45">View all 24 comments</p>
                <p className="px-3 pt-0.5 text-[9.5px] text-black/40">2 hours ago</p>
              </div>
              <div className="mt-auto flex shrink-0 items-center justify-around border-t border-black/10 bg-white px-2 pb-[9cqw] pt-[3cqw]">
                <Home className="size-[7cqw]" /> <Search className="size-[7cqw]" /> <SquarePlus className="size-[7cqw]" /> <Clapperboard className="size-[7cqw]" />
                <span className="size-[7cqw] rounded-full bg-[#8a6f5a] ring-1 ring-black" />
              </div>
            </Phone>
          </div>
        }
      />

      {/* one brief in, twenty ads out */}
      <Section alt>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Head label="How it starts" note="Tell Growth Studio about your business once. It writes and designs the ads; you tick the ones you like.">
            One brief in. Twenty ads out.
          </Head>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-[300px_1fr] lg:items-start">
          <div className="rounded-[22px] bg-card p-6 ring-1 ring-rule">
            <p className="text-[13px] text-muted">Your brief</p>
            {[
              ["Business", "Lebanese café, Al Barsha"],
              ["Goal", "More weekday breakfast bookings"],
              ["Customers", "Office workers and families nearby"],
              ["Monthly budget", "AED 3,000"],
            ].map(([k, v]) => (
              <div key={k} className="mt-4 border-t border-white/10 pt-3">
                <span className="block text-[12px] text-white/40">{k}</span>
                <span className="mt-0.5 block text-[15px] font-medium">{v}</span>
              </div>
            ))}
          </div>
          <Reveal className="grid grid-cols-2 gap-3 sm:grid-cols-3" stagger={0.05}>
            {VARIANTS.map((v) => (
              <div key={v.img} data-reveal className={`relative overflow-hidden rounded-[18px] ring-2 ${v.pick ? "ring-lime" : "ring-transparent opacity-60"}`}>
                <Creative img={v.img} alt={v.alt} />
                {v.pick && (
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-lime px-2 py-1 text-[11px] font-medium text-black">
                    <Check className="size-3" strokeWidth={3} /> Picked
                  </span>
                )}
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* where they run */}
      <Section>
        <Head label="Where your ads run">Wherever your customers scroll and search.</Head>
        <div className={`mt-10 grid gap-4 md:mt-12 md:grid-cols-3 ${RAIL}`}>
          <div className="rounded-[24px] bg-card p-5 ring-1 ring-rule">
            <p className="text-[15px] font-medium">Instagram & Facebook</p>
            <p className="mt-1 text-[14px] text-muted">Feed posts, stories and reels.</p>
            <div className="mx-auto mt-6 w-[180px] overflow-hidden rounded-[16px]">
              <Creative img="ad-feed-fatteh" alt="Feed ad: Fatteh Fridays are back" />
            </div>
          </div>
          <div className="rounded-[24px] bg-card p-5 ring-1 ring-rule">
            <p className="text-[15px] font-medium">TikTok</p>
            <p className="mt-1 text-[14px] text-muted">Short vertical videos, made for the feed.</p>
            <div className="relative mx-auto mt-6 w-[130px] overflow-hidden rounded-[16px]">
              <Creative img="ad-video-grill" alt="Video ad: From our grill, 7am" tall />
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-10 place-items-center rounded-full bg-white/85 text-black">▶</span>
              </span>
            </div>
          </div>
          <div className="rounded-[24px] bg-card p-5 ring-1 ring-rule">
            <p className="text-[15px] font-medium">Google</p>
            <p className="mt-1 text-[14px] text-muted">Text ads for people already searching.</p>
            <div className="mt-6 rounded-[14px] bg-white p-4 text-black">
              <p className="rounded-full bg-black/[.06] px-3 py-1.5 text-[12px] text-black/60">breakfast al barsha</p>
              <p className="mt-3 text-[10px] text-black/50">
                <b className="text-black">Sponsored</b> · beirutcafe.ae
              </p>
              <p className="mt-0.5 text-[14px] leading-snug text-[#1a0dab]">Breakfast in Al Barsha | Open from 7am</p>
              <p className="mt-1 text-[11px] leading-snug text-black/60">Fresh manakish, eggs and coffee. Book a table in one tap.</p>
            </div>
          </div>
          <div className="rounded-[24px] bg-card p-5 ring-1 ring-rule">
            <p className="text-[15px] font-medium">LinkedIn</p>
            <p className="mt-1 text-[14px] text-muted">For offices, teams and other businesses.</p>
            <div className="mt-6 overflow-hidden rounded-[14px] bg-white text-black">
              <div className="flex items-center gap-2 p-3 pb-2">
                <span className="grid size-8 place-items-center rounded-[6px] bg-[#e0663a] text-[11px] font-bold text-white">BC</span>
                <span className="leading-tight">
                  <b className="block text-[12px]">Beirut Café</b>
                  <span className="text-[10px] text-black/50">Promoted</span>
                </span>
              </div>
              <p className="px-3 text-[12px] leading-snug">Team breakfast on Thursdays? We deliver manakish, eggs and coffee to offices in Al Barsha and Barsha Heights.</p>
              <div className="mt-3 flex items-center justify-between border-t border-black/10 bg-[#f3f2ef] px-3 py-2.5">
                <span className="text-[12px] font-semibold leading-tight">Office breakfast, from 10 people</span>
                <span className="shrink-0 rounded-full border border-[#0a66c2] px-2.5 py-0.5 text-[11px] font-semibold text-[#0a66c2]">Get a quote</span>
              </div>
            </div>
          </div>
          <div className="rounded-[24px] bg-card p-5 ring-1 ring-rule">
            <p className="text-[15px] font-medium">Reddit</p>
            <p className="mt-1 text-[14px] text-muted">Promoted posts in local communities.</p>
            <div className="mt-6 rounded-[14px] bg-white p-3 text-black">
              <p className="flex items-center gap-1.5 text-[10px] text-black/55">
                <span className="grid size-5 place-items-center rounded-full bg-[#ff4500] text-[9px] font-bold text-white">r/</span>
                <b className="text-black">u/beirutcafe</b> · Promoted
              </p>
              <p className="mt-2 text-[14px] font-semibold leading-snug">New to Al Barsha? Breakfast for two is AED 49 on weekdays</p>
              <p className="mt-1 text-[11px] leading-snug text-black/60">Manakish, foul, eggs and proper tea. Open from 7am.</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="flex items-center gap-3 text-[11px] text-black/55">
                  <span className="rounded-full bg-black/[.06] px-2 py-0.5">▲ 214 ▼</span>
                  <span className="rounded-full bg-black/[.06] px-2 py-0.5">38 comments</span>
                </span>
                <span className="rounded-full bg-[#0045ac] px-2.5 py-0.5 text-[11px] font-semibold text-white">Learn more</span>
              </div>
            </div>
          </div>
          <div className="rounded-[24px] bg-card p-5 ring-1 ring-rule">
            <p className="text-[15px] font-medium">X</p>
            <p className="mt-1 text-[14px] text-muted">Promoted posts, timed to the moment.</p>
            <div className="mt-6 rounded-[14px] bg-white p-3 text-black">
              <div className="flex gap-2.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e0663a] text-[11px] font-bold text-white">BC</span>
                <div className="min-w-0">
                  <p className="text-[12px] leading-tight">
                    <b>Beirut Café</b> <span className="text-black/50">@beirutcafe</span>
                  </p>
                  <p className="mt-1 text-[13px] leading-snug">Raining in Dubai? Hot foul and fresh manakish, delivered across Al Barsha in 30 minutes. ☔️</p>
                  <p className="mt-2 flex items-center justify-between text-[11px] text-black/50">
                    <span>💬 12 · ↻ 31 · ♡ 148</span>
                    <span>Ad</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* the money follows the enquiries */}
      <Section alt>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Head label="Your budget" note="Each day, more of your budget moves to the ads that bring enquiries, and weak ones are paused. You see what every enquiry costs.">
              Your money follows the enquiries.
            </Head>
            <div className="mt-10 space-y-4">
              {[
                ["Instagram", 18, 55],
                ["Google", 24, 35],
                ["TikTok", 41, 10],
              ].map(([ch, cpe, share]) => (
                <div key={ch as string}>
                  <div className="flex justify-between text-[14px]">
                    <span className="font-medium">{ch}</span>
                    <span className="text-white/50">AED {cpe} per enquiry</span>
                  </div>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className="h-full rounded-full bg-lime" style={{ width: `${share}%`, opacity: 0.4 + (share as number) / 100 }} />
                  </div>
                  <span className="mt-1 block text-[12px] text-white/40">{share}% of budget</span>
                </div>
              ))}
            </div>
          </div>
          <KpiChart label={o.kpi} down />
        </div>
      </Section>

      {/* the owner, in charge */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image src={o.img} alt="A café owner checking her phone on the terrace" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover grayscale" style={{ objectPosition: "60% 40%" }} />
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-[16px] bg-white/95 p-3 text-black sm:left-auto sm:w-[290px]">
              <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-black text-[11px] font-medium text-lime">AI</span>
              <span className="leading-tight">
                <span className="block text-[11px] text-black/50">Growth Studio · just now</span>
                <span className="block text-[13px] font-medium">6 new designs are ready for your OK</span>
              </span>
            </div>
          </div>
          <Head label="You stay in charge" note="The ads run from your own ad accounts, and nothing goes live until you approve it. Pause or change the budget whenever you like.">
            Your accounts. Your say.
          </Head>
        </div>
      </Section>

      <Included o={o} alt />
    </>
  );
}
