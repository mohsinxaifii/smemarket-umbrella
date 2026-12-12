"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, KeyRound, MessageCircle, PenLine, MonitorSmartphone, PenTool, ShieldCheck, TrendingUp, X } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { SplitHeading } from "@/components/ui/Reveal";
import { waLink } from "@/lib/site";
import MockSite from "./MockSite";
import { TechField, Showcase } from "./HeroShow";
import GooseField from "./GooseField";
import { CtaRow } from "./Enquire";
import { DesignBar } from "./DesignPreview";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { WORK } from "./web-data";

/**
 * Websites · plain story, no scroll tricks:
 * the promise and the "Design my website" bar (hero) → proof: before/after, then live work → (what you get, More.tsx)
 * → how it works → design it now → form and questions (End.tsx).
 * Only small floating cards drift as you scroll; sections never pin or wait for the reader.
 */

const img = (n: string) => `/images/${n}.jpg`;
const WA = waLink("Hi SMEmarket, I'd like to talk about a new website.");

/** A small card that drifts a little as the page scrolls past. Purely decorative. */
function Drift({ speed = 1, className = "", children }: { speed?: number; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      gsap.fromTo(ref.current, { y: 40 * speed }, { y: -60 * speed, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} aria-hidden className={`pointer-events-none absolute z-20 ${className}`}>
      {children}
    </div>
  );
}


/* ───────────────────────── 1 · the promise ───────────────────────── */

/** The dark pool's mask: a soft oval behind the copy, minus a lens that follows the pointer so the lit bumps show through. */
// the oval is the top layer; "subtract" (source-out in WebKit) removes the lens from it
const POOL_MASK = "radial-gradient(50% 50% at 50% 50%, #000 55%, transparent 100%), radial-gradient(var(--lr) circle at var(--lx) var(--ly), rgba(0,0,0,.85), rgba(0,0,0,.45) 45%, transparent 100%)";

/** The landing pages' hero frame: the lit field, the dark pool behind the copy, and a stage below it. */
export function Hero() {
  return (
    <HeroShell
      stage={<Showcase />}
      copy={
        <>
        <a
          href="#work"
          className="inline-flex animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_both] items-center gap-2.5 whitespace-nowrap rounded-full border border-white/12 bg-black/40 py-1.5 pl-1.5 pr-3.5 text-[13px] sm:gap-3 sm:pr-4 sm:text-[14px] text-white/70 backdrop-blur transition hover:border-lime/40 hover:text-white"
        >
          <span className="rounded-full bg-lime px-2.5 py-0.5 text-[12.5px] font-semibold text-black">Up to 10x</span>
          <span>
            higher conversion<span className="hidden sm:inline"> rates for our clients</span>
          </span>
          <ArrowRight className="size-3.5" />
        </a>
        <SplitHeading as="h1" immediate className="display mt-6 text-[clamp(3rem,min(7.2vw,13vh),7.6rem)] leading-[0.95] tracking-[-0.06em]">
          Websites <span className="text-white/40">built to</span> <em className="accent text-lime">sell.</em>
        </SplitHeading>
        <p className="mt-5 max-w-[30ch] animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.3s_both] text-[17px] leading-snug text-white/65 sm:hidden">
          Shopify, WordPress and custom websites that turn visitors into <span className="text-white">enquiries and sales.</span>
        </p>
        <p className="mt-6 hidden max-w-[52ch] animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.3s_both] text-[17px] leading-relaxed text-white/60 sm:block md:text-[19px]">
          Website design and development that pays for itself. <span className="text-white">Shopify, WordPress and custom builds</span>, made in-house to turn your visitors into enquiries and sales, with every one tracked.
        </p>
        <div className="mt-7 flex w-full animate-[pageIn_.9s_cubic-bezier(.16,1,.3,1)_.45s_both] flex-col items-center">
          <DesignBar className="max-w-[560px]" />
          <div className="mt-5 flex justify-center">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-white/[.06] pl-1.5 pr-4 text-[14.5px] font-medium text-white/85 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/10 hover:text-white hover:ring-[#25D366]/60"
            >
              <span className="grid size-8 place-items-center rounded-full bg-[#25D366] text-white">
                <WhatsAppIcon className="size-[18px]" />
              </span>
              or chat with us on WhatsApp
              <ArrowRight className="size-3.5 text-white/50 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-white/55 sm:text-[14px]">
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-4 text-lime" strokeWidth={3} />
              <span>
                Free<span className="hidden sm:inline">, no sign-up</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-4 text-lime" strokeWidth={3} /> See it in under a minute
            </span>
          </p>
        </div>
        </>
      }
    />
  );
}

export function HeroShell({ copy, stage: show }: { copy: React.ReactNode; stage: React.ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const pool = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);

  // the lens eases after the pointer and opens only while the pointer is over the hero
  useEffect(() => {
    const el = pool.current;
    const sec = hero.current;
    if (!el || !sec) return;
    let tx = 0, ty = 0, x = 0, y = 0, r = 0, tr = 0, raf = 0, idle = 0;
    const set = () => {
      el.style.setProperty("--lx", `${x}px`);
      el.style.setProperty("--ly", `${y}px`);
      el.style.setProperty("--lr", `${r}px`);
    };
    const loop = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      r += (tr - r) * 0.1;
      set();
      raf = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tr - r) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      tx = e.clientX - b.left;
      ty = e.clientY - b.top;
      if (!r) {
        x = tx;
        y = ty;
      }
      tr = e.pointerType === "touch" ? 150 : 210;
      // on touch the lens fades once the finger has been still for a moment
      clearTimeout(idle);
      if (e.pointerType === "touch") idle = window.setTimeout(() => ((tr = 0), wake()), 1400);
      wake();
    };
    const leave = () => {
      tr = 0;
      wake();
    };
    set();
    sec.addEventListener("pointermove", move, { passive: true });
    sec.addEventListener("pointerdown", move, { passive: true });
    sec.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      sec.removeEventListener("pointermove", move);
      sec.removeEventListener("pointerdown", move);
      sec.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section ref={hero} className="relative overflow-hidden bg-black">
      {/* a skin of goosebumps lit by the pointer, then the horizon and grid floor over it */}
      <GooseField fade={stage} className="absolute inset-0 size-full" />
      <TechField anchor={stage} at={0.34} className="absolute inset-0 size-full" />
      <div aria-hidden className="hero-beam pointer-events-none absolute left-1/2 top-0 h-[900px] w-[1400px] -translate-x-1/2" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-paper to-transparent" />

      <div className="container-x relative flex flex-col items-center pt-[112px] text-center md:pt-[128px]">
        {/* the copy sits on its own soft dark pool: darker and slightly blurred under the words, fading out with no edge */}
        <div className="relative isolate flex w-full flex-col items-center">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-[22%] -bottom-20 -top-24 -z-10 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(0,0,0,.94)_0%,rgba(0,0,0,.86)_40%,rgba(0,0,0,.55)_68%,rgba(0,0,0,0)_100%)] backdrop-blur-[3px] max-sm:-inset-x-[30%]"
            ref={pool}
            style={{ ["--lx" as string]: "-999px", ["--ly" as string]: "-999px", ["--lr" as string]: "0px", maskImage: POOL_MASK, WebkitMaskImage: POOL_MASK, maskComposite: "subtract", WebkitMaskComposite: "source-out" } as React.CSSProperties}
          />
          {copy}
        </div>

        {/* the work: live sites we built, standing on the floor */}
        <div ref={stage} className="relative mt-10 w-full max-w-[1120px] animate-[pageIn_1.2s_cubic-bezier(.16,1,.3,1)_.55s_both] pb-16 sm:mt-12 sm:pb-24 md:mt-14 md:pb-32">
          {show}
        </div>
      </div>
    </section>
  );
}


/* ───────────────────────── 2 · the difference, side by side ───────────────────────── */

const BEFORE = ["Doesn't say what you sell", "Nine links, no clear next step", "An eight-field form", "Takes 6.8s to load on a phone"];
const AFTER = ["Says what you sell in one line", "One button, always in view", "Reviews right next to it", "Three fields, or one tap on WhatsApp", "Loads in 1.2s, every lead tracked"];

function Frame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[14px] bg-[#1b1b1b] p-[5px] ring-1 ring-white/10">
      <div className="flex items-center gap-1.5 px-3 pb-2 pt-1">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="ml-2 text-[10px] text-white/40">{url}</span>
      </div>
      <div className="overflow-hidden rounded-[10px]">{children}</div>
    </div>
  );
}

/** Before and after, side by side: the opening of the work section. */
function Difference() {
  // below lg the two sites would stack into a very long scroll: show one, with a switch
  const [side, setSide] = useState<0 | 1>(0);
  const [touched, setTouched] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || touched) return;
    let t = 0;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) t = window.setTimeout(() => setSide(1), 2600);
      else clearTimeout(t);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, [touched]);
  const pick = (n: 0 | 1) => {
    setTouched(true);
    setSide(n);
  };
  return (
    <div>
        <div className="mx-auto max-w-[900px] text-center">
          <SplitHeading className="display text-[clamp(2.6rem,6vw,6rem)] leading-[0.92]">Same business. Different <em className="accent">website.</em></SplitHeading>
          <p className="mx-auto mt-4 max-w-[34ch] text-[16px] leading-relaxed text-ink-2 sm:hidden">Same visitors, ten times the enquiries. Here&apos;s what changes.</p>
          <p className="mx-auto mt-6 hidden max-w-[48ch] text-[18px] leading-relaxed text-ink-2 sm:block">Most websites leak customers in the same few places. We know exactly where to look and exactly what to fix. Here&apos;s a typical site, before and after we rebuild it.</p>
        </div>

        {/* the switch, phones and tablets */}
        <div ref={box} role="tablist" aria-label="Before and after" className="relative mx-auto mt-8 grid max-w-[420px] grid-cols-2 rounded-full bg-white/[.06] p-1 ring-1 ring-white/10 sm:mt-12 lg:hidden">
          <span aria-hidden className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${side ? "translate-x-full bg-lime" : "bg-white/15"}`} />
          {(["Before", "After"] as const).map((l, n) => (
            <button key={l} role="tab" aria-selected={side === n} onClick={() => pick(n as 0 | 1)} className={`relative z-10 flex h-11 items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-colors ${side === n ? (n ? "text-black" : "text-white") : "text-white/55"}`}>
              {l}
              <span className={`text-[13px] font-medium ${side === n ? (n ? "text-black/60" : "text-[#ff9a80]") : "text-white/35"}`}>{n ? "8%" : "0.8%"}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-14 sm:mt-10 lg:mt-16 lg:grid-cols-2 lg:gap-8">
          {/* before */}
          <div className={side ? "max-lg:hidden" : "max-lg:animate-[cxRise_.45s_cubic-bezier(.16,1,.3,1)_both]"}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[19px] font-medium tracking-[-0.03em] text-white/60 sm:text-[22px]">Before</p>
              <p className="text-[15px] text-white/50">
                <span className="text-[30px] font-medium tracking-[-0.04em] text-[#ff7a5c]">0.8%</span> of visitors enquire
              </p>
            </div>
            <div className="mt-4 opacity-80">
              <Frame url="oasispools.ae">
                <MockSite s={0} />
              </Frame>
            </div>
            <ul className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
              {BEFORE.map((b) => (
                <li key={b} className="flex items-center gap-3 text-[15px] text-white/60 sm:text-[16px]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#ff7a5c]/15 text-[#ff7a5c]">
                    <X className="size-3.5" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* after */}
          <div className={`relative ${side ? "max-lg:animate-[cxRise_.45s_cubic-bezier(.16,1,.3,1)_both]" : "max-lg:hidden"}`}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[19px] font-medium tracking-[-0.03em] sm:text-[22px]">After we rebuild it</p>
              <p className="text-[15px] text-white/50">
                <span className="text-[30px] font-medium tracking-[-0.04em] text-lime">8%</span> enquire
              </p>
            </div>
            <div className="mt-4 rounded-[16px] shadow-[0_0_0_1px_rgba(212,255,63,.35),0_40px_120px_-40px_rgba(212,255,63,.35)]">
              <Frame url="oasispools.ae">
                <MockSite s={5} />
              </Frame>
            </div>
            <ul className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
              {AFTER.map((a) => (
                <li key={a} className="flex items-center gap-3 text-[15px] sm:text-[16px]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-lime text-black">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {a}
                </li>
              ))}
            </ul>
            <Drift speed={1.4} className="-right-3 top-[34%] md:-right-12">
              <span className="grid size-20 place-items-center rounded-full bg-lime text-center text-black shadow-[0_20px_60px_-10px_rgba(212,255,63,.6)] sm:size-24 md:size-28">
                <span>
                  <span className="block text-[26px] font-semibold leading-none tracking-[-0.05em] sm:text-[30px] md:text-[34px]">10x</span>
                  <span className="mt-1 block text-[11px] font-medium leading-tight">more enquiries</span>
                </span>
              </span>
            </Drift>
          </div>
        </div>
    </div>
  );
}

/* ───────────────────────── 3 · live work ───────────────────────── */

/** Plays a site recording only while it's on screen. */
function InView({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // starts loading a screen before it arrives, plays only while on screen
    const near = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && v.preload === "none") {
        v.preload = "auto";
        near.disconnect();
      }
    }, { rootMargin: "100% 0px" });
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.25 });
    near.observe(v);
    io.observe(v);
    v.defaultPlaybackRate = v.playbackRate = 1.5;
    return () => {
      io.disconnect();
      near.disconnect();
    };
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline disablePictureInPicture preload="none" aria-label={label} className="absolute inset-0 size-full object-cover object-top" />;
}

/** The live work as one showcase: the list of projects beside one player, moving on by itself until someone picks one. */
export function Work() {
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false); // someone picked a project: stop moving on
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (held || !box.current) return;
    let t = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(t);
      if (e.isIntersecting) t = window.setInterval(() => setAt((n) => (n + 1) % WORK.length), 9000);
    }, { threshold: 0.4 });
    io.observe(box.current);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, [held]);
  const pick = (n: number) => {
    setHeld(true);
    setAt(n);
  };
  const w = WORK[at];

  return (
    <section id="work" className="scroll-mt-20 bg-paper-2 py-16 sm:py-24 md:py-32">
      <div className="container-x">
        <Difference />

        <div className="mt-20 grid gap-4 sm:mt-28 sm:gap-8 md:mt-36 lg:grid-cols-12 lg:items-end">
          <SplitHeading className="display text-[clamp(2.6rem,6vw,6rem)] leading-[0.92] lg:col-span-7">Built by us. <em className="accent">Selling</em> right now.</SplitHeading>
          <p className="text-[16px] leading-relaxed text-ink-2 sm:text-[18px] lg:col-span-5">
            Live sites we planned, wrote, designed and built. <span className="text-white">Every one started with a brief like yours.</span>
          </p>
        </div>

        <div ref={box} className="mx-auto mt-8 max-w-[1100px] sm:mt-14">
          {/* the player */}
          <a href={w.url} target="_blank" rel="noopener noreferrer" aria-label={`${w.name}, open the live site`} className="block overflow-hidden rounded-[18px] bg-[#1b1b1b] p-[6px] shadow-[0_50px_100px_-40px_rgba(0,0,0,1)] ring-1 ring-white/10">
            <div className="relative aspect-video overflow-hidden rounded-[12px] bg-black">
              {w.video ? (
                <InView key={w.k} src={`/videos/site-${w.k}.webm`} poster={`/images/poster-${w.k}.jpg`} label={`${w.name} live site, being browsed`} />
              ) : (
                <Image key={w.k} src={img(w.img)} alt={`${w.name}, designed and built by our team`} fill quality={90} sizes="(min-width:1024px) 1100px, 94vw" className="object-cover object-top" />
              )}
            </div>
          </a>

          {/* the projects, as plain names; the chosen one's result underneath */}
          <div role="tablist" aria-label="Our work" className="-mx-4 mt-6 flex gap-x-7 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
            {WORK.map((p, n) => (
              <button key={p.k} role="tab" aria-selected={n === at} onClick={() => pick(n)} className={`shrink-0 border-b-2 pb-2 text-[15px] font-medium transition sm:text-[16px] ${n === at ? "border-lime text-white" : "border-transparent text-white/40 hover:text-white/75"}`}>
                {p.name}
              </button>
            ))}
          </div>
          <p className="mx-auto mt-5 max-w-[56ch] text-center text-[15.5px] leading-relaxed text-white/60 sm:text-[17px]">
            {w.result}{" "}
            <a href={w.url} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap font-medium text-white underline decoration-white/25 underline-offset-4 transition hover:text-lime">
              Visit the live site <ArrowUpRight className="inline size-4" />
            </a>
          </p>
        </div>
        <CtaRow line="Your site could be next on this list." sub="See your new homepage first. It takes under a minute, and it's free." />
      </div>
    </section>
  );
}

/* ───────────────────────── 4 · how it works ───────────────────────── */

const STEPS = [
  { i: MonitorSmartphone, t: "See your new homepage", m: "Type your website. See it redesigned in under a minute.", d: "Type your website and see your new homepage, in your own logo, fonts and colours, in under a minute. Free." },
  { i: PenTool, t: "We build it", m: "We write, design and build it. You approve each stage.", d: "One project lead, with our writers, designers and engineers, on Shopify, WordPress or custom. You approve every stage." },
  { i: TrendingUp, t: "You get more customers", m: "Live, fast on every phone, every enquiry tracked.", d: "Live on your domain, fast on every phone, with every enquiry and sale tracked, so you see the return." },
];

export function Steps() {
  return (
    <section id="process" className="scroll-mt-4 bg-paper pb-16 pt-12 sm:pb-24 sm:pt-16 md:pb-28 md:pt-20">
      <div className="container-x">
        <SplitHeading className="display mx-auto max-w-[14ch] text-center text-[clamp(2.6rem,6vw,6rem)] leading-[0.92]">Three steps. The first one&apos;s <em className="accent">free.</em></SplitHeading>
        <ol className="relative mt-8 grid gap-5 sm:mt-16 sm:gap-12 md:grid-cols-3 md:gap-8">
          <span aria-hidden className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-lime via-lime/30 to-white/10 sm:hidden" />
          <span aria-hidden className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-lime via-lime/30 to-white/15 md:block" />
          {STEPS.map((s, i) => (
            <li key={s.t} className="relative grid grid-cols-[48px_1fr] gap-x-4 text-left sm:block sm:text-center">
              <span className={`relative grid size-12 place-items-center sm:mx-auto sm:size-16 rounded-full text-[22px] font-semibold ${i === 0 ? "bg-lime text-black shadow-[0_0_50px_-8px_rgba(212,255,63,.7)]" : "bg-paper text-white ring-1 ring-white/20"}`}>
                <s.i className="size-5 sm:size-6" />
              </span>
              <span>
                <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-white/40 sm:mt-6 sm:text-[13px]">Step {i + 1}</p>
                <p className="mt-1 text-[21px] font-medium tracking-[-0.035em] sm:mt-2 sm:text-[26px]">{s.t}</p>
                <p className="mt-1 text-[15px] leading-snug text-ink-2 sm:hidden">{s.m}</p>
                <p className="mx-auto mt-3 hidden max-w-[32ch] text-[16px] leading-relaxed text-ink-2 sm:block">{s.d}</p>
              </span>
            </li>
          ))}
        </ol>

        {/* the team promise: who does the work, and what stays theirs */}
        <div className="mx-auto mt-12 flex max-w-[980px] flex-col gap-4 rounded-[24px] bg-white/[.04] px-5 py-5 ring-1 ring-white/10 sm:mt-16 sm:px-8 sm:py-6 md:flex-row md:items-center md:justify-between">
          <span>
            <span className="block text-[19px] font-semibold leading-tight tracking-[-0.03em] sm:text-[22px]">Your part: a few calls and your <span className="text-lime">approvals.</span></span>
            <span className="mt-1 block text-[15px] text-white/55">One project lead runs everything. Everything else is on us.</span>
          </span>
          <ul className="flex flex-wrap gap-2">
            {(
              [
                [KeyRound, "You own everything"],
                [PenLine, "Edit it yourself"],
                [ShieldCheck, "No lock-in"],
              ] as const
            ).map(([I, t]) => (
              <li key={t} className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white/[.05] px-3.5 py-2 text-[14px] font-medium ring-1 ring-white/10">
                <I className="size-4 text-lime" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 5 · the last push: design it now ───────────────────────── */

export function DesignBand() {
  return (
    <section className="bg-paper pb-16 pt-10 sm:pb-24 sm:pt-14 md:pb-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[28px] bg-lime px-5 py-10 text-center text-black sm:rounded-[32px] sm:px-8 sm:py-14 md:py-20">
          <p className="display mx-auto max-w-[16ch] text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.95]">See your new homepage <em className="accent">now.</em></p>
          <p className="mx-auto mt-4 max-w-[46ch] text-[16px] leading-relaxed text-black/70 sm:text-[17px]">Your logo, your fonts, your colours and your products, redesigned to sell. Free, in under a minute, no sign-up.</p>
          <DesignBar dark className="mx-auto mt-8" />
          <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-black/75 underline decoration-black/25 underline-offset-4 transition hover:text-black">
            <MessageCircle className="size-4 shrink-0" /> Rather talk? WhatsApp a project lead
          </a>
        </div>
      </div>
    </section>
  );
}
