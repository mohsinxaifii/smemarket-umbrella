"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, GraduationCap, Rocket, BarChart3, Code2, Database, Gauge, Globe, Languages, LayoutTemplate, Megaphone, MessageCircle, Palette, PenLine, Search, ShieldCheck, ShoppingBag, KeyRound, Inbox } from "lucide-react";
import { Logo, type LogoKey } from "./logos";
import { SplitHeading, Reveal } from "@/components/ui/Reveal";
import { prefill } from "@/lib/prefill";
import { PLATFORMS, KIT } from "./web-data";
import { CtaRow } from "./Enquire";

/** The middle of the Websites page: what we can do, who for, what's included, on what, and by whom. Plain sections, no scroll tricks. */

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
        <CtaRow className="max-md:hidden" line="Not sure which one you need?" sub="Tell us about your business. We'll recommend the right build, free." />
      </div>
    </section>
  );
}

/* ───────────────────────── everything included ───────────────────────── */

/** An icon for each KIT item, in KIT order. */
const KIT_ICONS: (typeof Globe)[] = [BarChart3, MessageCircle, Inbox, Gauge, Search, Languages, PenLine, KeyRound];

export function Included() {
  return (
    <section className="relative overflow-hidden bg-paper py-16 sm:py-24 md:py-36">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-1/3 size-[620px] rounded-full bg-lime/[.06] blur-[120px]" />
      <div className="container-x relative grid items-center gap-8 sm:gap-14 lg:grid-cols-12 lg:gap-10">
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
    </section>
  );
}

/* ───────────────────────── platforms ───────────────────────── */

const PLAT_LOGOS: Record<string, LogoKey[]> = { shopify: ["shopify"], wordpress: ["wordpress", "woocommerce"], custom: ["nextdotjs", "react"], cms: ["strapi", "sanity"] };

export function Platforms() {
  return (
    <section className="bg-paper-2 py-16 sm:py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-4 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Head k="Shopify, WordPress or custom">The right platform for <em className="accent">you.</em> Not for us.</Head>
          </div>
          <p className="max-w-[40ch] text-[16px] leading-relaxed text-ink-2 sm:text-[18px] lg:col-span-5"><span className="sm:hidden">We recommend what fits your business. Swipe to compare.</span><span className="hidden sm:inline">We&apos;re experts in all of them, so we recommend what fits your business, not what&apos;s easiest for us. You&apos;ll know the running costs before you spend a thing.</span></p>
        </div>
        <div className="swipe-row mt-8 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORMS.map((p) => (
            <div key={p.k} className="group flex flex-col rounded-[24px] bg-[radial-gradient(90%_60%_at_100%_0%,rgba(212,255,63,.09),transparent_70%)] p-6 sm:p-7 ring-1 ring-white/10 transition duration-500 hover:ring-lime/40">
              <span className="flex items-center gap-2">
                {PLAT_LOGOS[p.k].map((l) => (
                  <span key={l} className="grid size-12 place-items-center rounded-2xl bg-white text-black transition-transform duration-500 group-hover:-rotate-6">
                    <Logo k={l} className="size-6" />
                  </span>
                ))}
                {p.k === "cms" && (
                  <span className="grid size-12 place-items-center rounded-2xl bg-lime text-black">
                    <Database className="size-5" />
                  </span>
                )}
              </span>
              <p className="mt-7 text-[28px] font-medium tracking-[-0.045em]">{p.name}</p>
              <p className="mt-1 text-[15px] text-lime">Best for {p.short.toLowerCase()}</p>
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-2 sm:mt-5 sm:text-[15.5px]">{p.bestFor}</p>
              <span className="mt-6 flex flex-wrap gap-1.5">
                {p.stack.map((t) => (
                  <span key={t} className="rounded-full bg-white/[.05] px-2.5 py-1 text-[12px] text-white/60 ring-1 ring-white/10">{t}</span>
                ))}
              </span>
              <p className="mt-6 hidden border-t border-white/10 pt-5 text-[14px] leading-relaxed text-white/50 sm:block">{p.watch}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── with you all the way ───────────────────────── */

/** Each stage of a project: what our team does, next to the little you do. */
const STAGES: { i: typeof Globe; t: string; we: string; you: string }[] = [
  { i: Search, t: "Get to know you", we: "We study your customers, your competitors and what makes people buy from you.", you: "One call about your business." },
  { i: PenLine, t: "Plan and write", we: "We plan every page and write every word, in English and Arabic.", you: "Read it, tell us what's off." },
  { i: Palette, t: "Design", we: "We design every page for phone and desktop, in your brand. Nothing gets built until you love it.", you: "Approve it." },
  { i: Code2, t: "Build and connect", we: "We build it, connect payments, WhatsApp, forms, your CRM and tracking, and test everything.", you: "Nothing." },
  { i: Rocket, t: "Launch", we: "We handle the domain, hosting, redirects and Google, so nothing breaks and no rankings are lost.", you: "Say go." },
  { i: GraduationCap, t: "After launch", we: "We train your team, then handle every change and fix you send your project lead.", you: "Run your business." },
];

const TASKS: [string, string][] = [
  ["Kick-off call", "PL"],
  ["Page plan and sitemap", "UX"],
  ["Homepage words, EN + AR", "CW"],
  ["Homepage design", "UI"],
  ["Your feedback applied", "UI"],
  ["Payments, WhatsApp and CRM", "BE"],
  ["Speed and Google checks", "QA"],
  ["Launch", "PL"],
];
/** Which of the 14 days each task lands on, for the little calendar. */
const TASK_DAY = [0, 1, 3, 4, 6, 8, 10, 12];

/** A project tracker that ticks tasks off one after another, then starts again. */
function Tracker() {
  const [done, setDone] = useState(3);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDone(5);
      return;
    }
    const t = setInterval(() => setDone((d) => (d >= TASKS.length + 2 ? 1 : d + 1)), 1300);
    return () => clearInterval(t);
  }, []);
  const n = Math.min(done, TASKS.length);
  const pct = Math.round((n / TASKS.length) * 100);
  const today = TASK_DAY[Math.min(n, TASKS.length - 1)];
  return (
    <div aria-hidden className="overflow-hidden rounded-[26px] bg-[#111] ring-1 ring-white/10">
      {/* header */}
      <div className="flex items-center justify-between border-b border-white/[.08] px-5 py-4">
        <span>
          <span className="block text-[15px] font-semibold">Your website project</span>
          <span className="block text-[12px] text-white/45">{n === TASKS.length ? "Live" : `${TASKS.length - n} tasks to launch`}</span>
        </span>
        <span className="flex gap-1 rounded-full bg-white/[.06] p-1 text-[12px]">
          <span className="rounded-full bg-white px-3 py-1 font-medium text-black">Board</span>
          <span className="px-3 py-1 text-white/50">Calendar</span>
        </span>
      </div>

      {/* progress */}
      <div className="px-5 pt-4">
        <div className="flex items-baseline justify-between text-[12px] text-white/50">
          <span>Progress</span>
          <span className="text-[20px] font-semibold tracking-[-0.03em] text-white tabular-nums">{pct}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[.08]">
          <div className="h-full rounded-full bg-lime transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {/* two-week calendar */}
      <div className="grid grid-cols-7 gap-1 px-5 pt-4 text-center text-[10px]">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i} className="text-white/35">{d}</span>
        ))}
        {Array.from({ length: 14 }, (_, d) => {
          const k = TASK_DAY.indexOf(d);
          const isDone = k > -1 && k < n;
          return (
            <span
              key={d}
              className={`relative grid h-7 place-items-center rounded-md tabular-nums transition-colors duration-500 ${d === today ? "bg-white text-black" : isDone ? "bg-lime/20 text-lime" : "bg-white/[.04] text-white/45"}`}
            >
              {d + 8}
              {k > -1 && <span className={`absolute bottom-1 size-1 rounded-full ${isDone ? "bg-lime" : d === today ? "bg-black" : "bg-white/40"}`} />}
            </span>
          );
        })}
      </div>

      {/* tasks */}
      <ul className="mt-4 divide-y divide-white/[.06] border-t border-white/[.08]">
        {TASKS.map(([t, who], i) => {
          const st = i < n ? "done" : i === n ? "doing" : "next";
          return (
            <li key={t} className="flex items-center gap-3 px-5 py-2.5 text-[13.5px]">
              <span className={`grid size-5 shrink-0 place-items-center rounded-full transition duration-500 ${st === "done" ? "scale-100 bg-lime text-black" : st === "doing" ? "ring-2 ring-lime" : "ring-1 ring-white/25"}`}>
                {st === "done" && <Check className="size-3" strokeWidth={3.5} />}
                {st === "doing" && <span className="size-1.5 animate-pulse rounded-full bg-lime" />}
              </span>
              <span className={`flex-1 transition-colors duration-500 ${st === "done" ? "text-white/40 line-through decoration-white/25" : "text-white"}`}>{t}</span>
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${st === "done" ? "bg-lime/15 text-lime" : st === "doing" ? "bg-white text-black" : "bg-white/[.06] text-white/45"}`}>
                {st === "done" ? "Done" : st === "doing" ? "In progress" : "Up next"}
              </span>
              <span className="grid size-6 place-items-center rounded-full bg-white/10 text-[9.5px] font-semibold text-white/70">{who}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Team() {
  return (
    <section className="bg-paper-2 py-16 sm:py-24 md:py-36">
      <div className="container-x">
        <Head k="How we work with you" note="One project lead runs everything, with our designers, writers and engineers behind them. Here's exactly who does what.">
          We do the work. You make the <em className="accent">calls.</em>
        </Head>

        <div className="mt-8 grid gap-8 sm:mt-16 sm:gap-12 lg:grid-cols-12 lg:gap-10">
          {/* your part vs our part */}
          <div className="flex flex-col lg:col-span-8">
            <div className="hidden grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,.8fr)] gap-6 max-sm:order-2 px-6 pb-4 text-[13px] font-medium uppercase tracking-[0.12em] md:grid">
              <span className="text-white/40">Stage</span>
              <span className="text-lime">What we do</span>
              <span className="text-white/40">What you do</span>
            </div>
            <Reveal as="ol" className="grid grid-cols-2 gap-2 max-sm:order-2 sm:block sm:space-y-2" stagger={0.06}>
              {STAGES.map((st, n) => (
                <li
                  key={st.t}
                  data-reveal
                  className="group grid content-start gap-2 rounded-[20px] bg-paper p-3.5 ring-1 ring-white/10 sm:gap-3 sm:p-5 transition duration-500 hover:ring-lime/40 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,.8fr)] md:items-center md:gap-6 md:px-6"
                >
                  <span className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3.5">
                    <span className="grid size-9 shrink-0 sm:size-11 place-items-center rounded-2xl bg-lime/10 text-lime ring-1 ring-lime/25 transition duration-500 group-hover:bg-lime group-hover:text-black">
                      <st.i className="size-5" />
                    </span>
                    <span>
                      <span className="block text-[12px] tabular-nums text-white/35">0{n + 1}</span>
                      <span className="block text-[16px] font-medium leading-tight tracking-[-0.03em] sm:text-[19px]">{st.t}</span>
                    </span>
                  </span>
                  <span className="hidden gap-2.5 text-[15.5px] leading-relaxed text-white/85 sm:flex">
                    <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-lime md:hidden" />
                    <span>
                      <span className="mr-1 font-medium text-lime md:hidden">We:</span>
                      {st.we}
                    </span>
                  </span>
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-snug text-white/50 sm:text-[15px]">
                    <span className="font-medium md:hidden">You:</span>
                    <span className={st.you === "Nothing." ? "rounded-full bg-white/[.06] px-2.5 py-0.5 text-white/80 sm:px-3 sm:py-1" : ""}>{st.you}</span>
                  </span>
                </li>
              ))}
            </Reveal>
            <div className="mt-4 flex flex-col gap-1 rounded-[20px] bg-lime px-5 py-4 text-black max-sm:order-1 max-sm:mb-2 max-sm:mt-0 sm:px-6 sm:py-5 md:flex-row md:items-center md:justify-between">
              <span className="text-[18px] font-semibold leading-tight tracking-[-0.03em] sm:text-[20px]">Your part: a few calls and your approvals.</span>
              <span className="text-[16px] font-medium text-black/70">Everything else is on us.</span>
            </div>
          </div>

          {/* always know where things stand */}
          <div className="self-start lg:sticky lg:top-28 lg:col-span-4">
            <p className="mb-4 hidden text-[15px] text-white/55 sm:block">
              <span className="text-white">You always know where things stand.</span> Every task, who&apos;s on it and when it lands, in one place.
            </p>
            <div className="hidden sm:block">
              <Tracker />
            </div>
            <ul className="flex flex-wrap gap-2 sm:mt-5">
              {(
                [
                  [KeyRound, "You own everything"],
                  [PenLine, "Edit it yourself"],
                  [ShieldCheck, "No lock-in"],
                ] as const
              ).map(([I, t]) => (
                <li key={t} className="flex items-center gap-2 whitespace-nowrap rounded-full bg-paper px-4 py-2.5 text-[14px] ring-1 ring-white/10">
                  <I className="size-4 text-lime" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <CtaRow line="Ready to hand it over to a team that delivers?" sub="Talk to a project lead today. No obligation." />
      </div>
    </section>
  );
}
