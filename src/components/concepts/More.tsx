"use client";
import Image from "next/image";
import { ArrowRight, Check, BarChart3, Code2, Gauge, Globe, Languages, LayoutTemplate, Megaphone, MessageCircle, PenLine, Search, ShoppingBag, KeyRound, Inbox } from "lucide-react";
import { Logo, type LogoKey } from "./logos";
import { SplitHeading, Reveal } from "@/components/ui/Reveal";
import { prefill } from "@/lib/prefill";
import { KIT } from "./web-data";
import { CtaRow } from "./Enquire";

/** The middle of the Websites page: what you get (what we build, what's included, on which platform). */

const ask = (text: string, topic: string) => prefill("marketing", text, topic);

function Head({ k, children, note, center }: { k: string; children: React.ReactNode; note?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-[860px] text-center" : "max-w-[760px]"}>
      <p className="text-[15px] text-lime">{k}</p>
      <SplitHeading className={`display mt-4 text-[clamp(2.5rem,5.4vw,5.4rem)] leading-[0.93] ${center ? "mx-auto" : ""}`}>{children}</SplitHeading>
      {note && <p className={`mt-6 hidden max-w-[48ch] text-[18px] leading-relaxed text-ink-2 sm:block ${center ? "mx-auto" : ""}`}>{note}</p>}
    </div>
  );
}

/* ───────────────────────── how we can help ───────────────────────── */

const HELP: { icon: typeof Globe; t: string; d: string; on: string; topic: string; img: string; logos: LogoKey[] }[] = [
  { icon: Globe, t: "A new website", d: "Launch with a site that brings in enquiries from week one. We plan, write, design and build all of it.", on: "WordPress or custom", topic: "New website", img: "new", logos: ["wordpress", "nextdotjs", "laravel"] },
  { icon: LayoutTemplate, t: "A redesign that sells", d: "Keep your domain and your Google rankings. We rebuild the pages that leak customers, and you see the difference.", on: "Any platform", topic: "Redesign", img: "redesign", logos: ["shopify", "wordpress", "react"] },
  { icon: ShoppingBag, t: "An online store", d: "A store that's easy to buy from: fast checkout, Apple Pay, cards and pay-later, with delivery set up properly.", on: "Shopify", topic: "Online store", img: "store", logos: ["shopify", "applepay", "stripe"] },
  { icon: Megaphone, t: "Landing pages for your ads", d: "Stop paying for clicks that bounce. One page per campaign, built to convert and tracked back to Google and Meta.", on: "Any platform", topic: "New website", img: "ads", logos: ["googleads", "meta", "googleanalytics"] },
  { icon: Code2, t: "Custom sites and portals", d: "Booking rules, quote calculators, customer portals, live stock. If your business needs it, our engineers build it.", on: "Custom-built", topic: "New website", img: "custom", logos: ["nextdotjs", "react", "laravel"] },
  { icon: Languages, t: "Arabic and English", d: "Both languages, written properly and laid out right-to-left, so every customer feels at home.", on: "Any platform", topic: "New website", img: "arabic", logos: ["wordpress", "shopify", "nextdotjs"] },
];

/** The picture at the top of a help card. */
function HelpArt({ img, icon: I, t }: { img: string; icon: typeof Globe; t: string }) {
  return (
    <span className="relative block aspect-[16/9] overflow-hidden rounded-[18px] bg-[#121212] ring-1 ring-white/10">
      <Image src={`/images/ai-websvc-${img}.jpg`} alt={t} fill quality={75} sizes="(min-width:1024px) 30vw, (min-width:640px) 46vw, 92vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
      <span className={`absolute left-3 top-3 grid size-11 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 ${["redesign", "ads", "arabic"].includes(img) ? "bg-black text-lime" : "bg-lime text-black shadow-[0_10px_30px_-8px_rgba(212,255,63,.7)]"}`}>
        <I className="size-5" />
      </span>
    </span>
  );
}

/** What you get: what we build, everything that comes with it, and on which platform. */
export function Help() {
  return (
    <section className="bg-paper-2 py-16 sm:py-24 md:py-36">
      <div className="container-x">
        <Head k="What we build" note="Every site we build has one job: turn more of your visitors into customers. Tell us where you're starting from.">
          Pick what you need. We&apos;ll make it <em className="accent">sell.</em>
        </Head>
        <Reveal className="swipe-row mt-8 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {HELP.map((h) => (
            <button
              key={h.t}
              data-reveal
              onClick={() => ask(`I need ${h.t.toLowerCase()}. `, h.topic)}
              className="group flex flex-col rounded-[24px] bg-paper p-2.5 pb-5 text-left sm:p-3 sm:pb-6 ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:ring-lime/50"
            >
              <HelpArt img={h.img} icon={h.icon} t={h.t} />
              <span className="mt-4 px-2.5 text-[21px] font-medium leading-tight tracking-[-0.035em] sm:mt-6 sm:px-4 sm:text-[24px]">{h.t}</span>
              <span className="mt-2 flex-1 px-2.5 text-[15px] leading-relaxed text-ink-2 sm:mt-3 sm:px-4 sm:text-[16px]">{h.d}</span>
              <span className="mx-2.5 mt-5 flex sm:mx-4 sm:mt-7 items-center justify-between border-t border-white/10 pt-5 text-[14px]">
                <span className="flex items-center gap-2.5 text-white/45" title={`Built on: ${h.on}`}>
                  {h.logos.map((k) => (
                    <Logo key={k} k={k} className="size-[18px] text-white/55" />
                  ))}
                </span>
                <span className="inline-flex items-center gap-1.5 text-white/70 transition group-hover:text-lime">
                  Get a quote <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
            </button>
          ))}
        </Reveal>
        <Included />
        <CtaRow line="Not sure which one you need?" sub="See your new homepage first. We'll recommend the right build, free." />
      </div>
    </section>
  );
}

/* ───────────────────────── everything included ───────────────────────── */

/** An icon for each KIT item, in KIT order. */
const KIT_ICONS: (typeof Globe)[] = [BarChart3, MessageCircle, Inbox, Gauge, Search, Languages, PenLine, KeyRound];

const PLAT_LOGOS: LogoKey[] = ["shopify", "wordpress", "woocommerce", "nextdotjs", "react"];

/** Everything that comes with every website, and the platforms it's built on. Part of "What you get". */
function Included() {
  return (
    <div id="included" className="relative mt-16 scroll-mt-4 sm:mt-24 md:mt-32">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-1/3 hidden size-[620px] rounded-full bg-lime/[.06] blur-[120px] lg:block" />
      <div className="relative grid items-center gap-8 sm:gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="text-[15px] text-lime">Everything included</p>
          <SplitHeading className="display mt-4 text-[clamp(2.5rem,5.2vw,5.2rem)] leading-[0.93]">All of this comes with your website.</SplitHeading>
          <p className="mt-4 text-[16px] leading-snug text-ink-2 sm:hidden">
            <span className="text-white">Eight things other agencies charge extra for.</span> With us they&apos;re standard.
          </p>
          <p className="mt-6 hidden max-w-[44ch] text-[18px] leading-relaxed text-ink-2 sm:block">
            Other agencies charge for these as extras after you sign. With us they come <span className="text-white">as standard, on every website we build</span>, on any platform. One price, the full job.
          </p>
          <div className="mt-10 hidden items-center gap-5 sm:flex">
            <span className="grid size-28 shrink-0 -rotate-12 place-items-center rounded-full bg-lime text-center text-black shadow-[0_20px_60px_-10px_rgba(212,255,63,.55)]">
              <span className="leading-none">
                <span className="block text-[34px] font-semibold tracking-[-0.05em]">8 of 8</span>
                <span className="mt-1 block text-[12px] font-semibold uppercase tracking-[0.12em]">included</span>
              </span>
            </span>
            <p className="max-w-[26ch] text-[16px] leading-relaxed text-white/70">No add-ons, no surprise invoices. You get the full list, every time.</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6 sm:mt-10">
            <span className="flex gap-1.5">
              {PLAT_LOGOS.map((k) => (
                <span key={k} className="grid size-9 place-items-center rounded-xl bg-white text-black">
                  <Logo k={k} className="size-[18px]" />
                </span>
              ))}
            </span>
            <p className="max-w-[34ch] text-[15px] leading-snug text-white/60">
              <span className="text-white">Shopify, WordPress or custom.</span> We recommend what fits your business, with running costs up front.
            </p>
          </div>
        </div>

        {/* the receipt: every line says Included */}
        <div className="lg:col-span-7">
          <div className="relative mx-auto max-w-[640px] rounded-[22px] bg-[#f6f6f1] p-5 text-black sm:rotate-[1deg] sm:p-6 shadow-[0_50px_100px_-30px_rgba(0,0,0,.9)] md:p-8">
            <div className="flex items-baseline justify-between border-b-2 border-dashed border-black/15 pb-4">
              <span className="text-[20px] font-semibold tracking-[-0.03em]">Your new website</span>
              <span className="text-[13px] text-black/45">What&apos;s in the price</span>
            </div>
            <Reveal as="ul" className="divide-y divide-black/[.07]" stagger={0.05}>
              {KIT.map((k, i) => {
                const I = KIT_ICONS[i];
                return (
                  <li key={k.t} data-reveal className="flex items-center gap-3 py-2.5 sm:gap-4 sm:py-3.5">
                    <span className="grid size-9 shrink-0 sm:size-10 place-items-center rounded-xl bg-black text-lime">
                      <I className="size-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-semibold leading-tight tracking-[-0.02em] sm:text-[16px]">{k.t}</span>
                      <span className="mt-0.5 hidden text-[13.5px] leading-snug text-black/55 sm:block">{k.d}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-lime p-1 text-[12px] font-semibold sm:px-2.5 sm:py-1">
                      <Check className="size-3.5" strokeWidth={3} /> <span className="sr-only sm:not-sr-only">Included</span>
                    </span>
                  </li>
                );
              })}
            </Reveal>
            <div className="mt-2 flex items-center justify-between border-t-2 border-dashed border-black/15 pt-5">
              <span className="text-[15px] font-medium text-black/60">Extras to pay for later</span>
              <span className="text-[22px] font-semibold tracking-[-0.03em]">None</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
