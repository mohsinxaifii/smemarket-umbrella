"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, MessageCircle, Globe, PenTool, ScanSearch, TrendingUp, X } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { SplitHeading } from "@/components/ui/Reveal";
import { prefill } from "@/lib/prefill";
import { waLink } from "@/lib/site";
import MockSite from "./MockSite";
import { TechField, Showcase } from "./HeroShow";
import GooseField from "./GooseField";
import { CtaRow, CtaPair } from "./Enquire";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { WORK } from "./web-data";

/**
 * Websites · plain story, no scroll tricks:
 * the promise (hero) → the difference, side by side → the proof (live work) → three steps → the free audit → form.
 * Only small floating cards drift as you scroll; sections never pin or wait for the reader.
 */

const img = (n: string) => `/images/${n}.jpg`;
const WA = waLink("Hi SMEmarket, I'd like a free audit of my website.");

function startAudit(url: string) {
  const u = url.trim();
  const site = u ? (/^https?:\/\//.test(u) ? u : `https://${u}`) : "";
  const field = document.querySelector<HTMLInputElement>('#ask input[name="site"]');
  if (field && site) field.value = site;
  prefill("marketing", site ? `Please audit ${site}. ` : "I'd like a free website audit. ", "Free conversion audit");
}

function AuditBar({ className = "", dark }: { className?: string; dark?: boolean }) {
  const [url, setUrl] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        startAudit(url);
      }}
      className={`flex w-full max-w-[600px] items-center gap-2 rounded-full bg-white p-2 transition-shadow ${dark ? "shadow-[0_20px_50px_-20px_rgba(0,0,0,.45)] focus-within:!shadow-[0_0_0_4px_rgba(0,0,0,.25)]" : "focus-within:!shadow-[0_0_0_3px_rgba(212,255,63,.8)]"} ${className}`}
    >
      <Globe className="ml-4 size-5 shrink-0 text-black/35" />
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        inputMode="url"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="go"
        aria-label="Your website address"
        placeholder="yourwebsite.com"
        className="audit-in min-w-0 flex-1 bg-transparent py-3 text-[17px] text-black outline-none placeholder:text-black/40"
      />
      <button
        type="submit"
        className={`group relative inline-flex h-14 shrink-0 items-center gap-2 overflow-hidden rounded-full px-5 text-[16px] font-semibold tracking-[-0.01em] transition sm:pl-7 ${dark ? "bg-black text-lime hover:bg-[#1a1a1a]" : "bg-lime text-black shadow-[0_0_0_1px_rgba(0,0,0,.08),0_10px_30px_-6px_rgba(212,255,63,.85),0_0_60px_-10px_rgba(212,255,63,.7)] hover:scale-[1.03] hover:shadow-[0_0_0_1px_rgba(0,0,0,.08),0_14px_40px_-6px_rgba(212,255,63,1),0_0_80px_-6px_rgba(212,255,63,.9)]"}`}
      >
        {/* a light sweep across the button every few seconds */}
        <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 animate-[ctaShine_3.2s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        <span className="relative sm:hidden">Free audit</span>
        <span className="relative hidden sm:inline">Get my free audit</span>
        <span className={`relative grid size-8 place-items-center rounded-full transition-transform group-hover:translate-x-1 ${dark ? "bg-lime text-black" : "bg-black text-lime"}`}>
          <ArrowRight className="size-4" />
        </span>
      </button>
    </form>
  );
}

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

export function Hero() {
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
          <AuditBar className="max-w-[560px]" />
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
                Free<span className="hidden sm:inline">, no obligation</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-4 text-lime" strokeWidth={3} /> Reply in 1 business day
            </span>
          </p>
        </div>
        </div>

        {/* the work: live sites we built, standing on the floor */}
        <div ref={stage} className="relative mt-10 w-full max-w-[1120px] animate-[pageIn_1.2s_cubic-bezier(.16,1,.3,1)_.55s_both] pb-16 sm:mt-12 sm:pb-24 md:mt-14 md:pb-32">
          <Showcase />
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

export function Difference() {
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
    <section className="bg-paper py-16 sm:py-24 md:py-36">
      <div className="container-x">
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
        <CtaRow line="Find out where your site is leaking customers." sub="Free audit from our specialists. Clear fixes, in one business day." />
      </div>
    </section>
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

/** On phones the brief and the build list fold away behind one tap; from tablets up they are always open. */
function Story({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className={open ? "animate-[cxRise_.4s_cubic-bezier(.16,1,.3,1)_both]" : "max-sm:hidden"}>{children}</div>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-medium text-white/60 sm:hidden">
        {open ? "Show less" : "Read the story"}
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
    </>
  );
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-20 bg-paper-2 py-16 sm:py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-4 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <SplitHeading className="display text-[clamp(2.6rem,6vw,6rem)] leading-[0.92] lg:col-span-7">Built by us. <em className="accent">Selling</em> right now.</SplitHeading>
          <div className="lg:col-span-5">
            <p className="text-[16px] leading-relaxed text-ink-2 sm:hidden">Live sites we planned, wrote, designed and built. <span className="text-white">Swipe through them.</span></p>
            <p className="hidden text-[18px] leading-relaxed text-ink-2 sm:block">
              Every one of these started with a brief like yours: <span className="text-white">a business that wanted more from its website.</span> We planned, wrote, designed and built each one, and they&apos;re live and selling today.
            </p>
            <p className="mt-5 hidden flex-wrap gap-2 text-[13px] sm:flex">
              {["Heritage food", "Footwear", "Restaurants", "Wellness", "Supplements"].map((t) => (
                <span key={t} className="rounded-full bg-white/[.05] px-3 py-1.5 text-white/65 ring-1 ring-white/10">{t}</span>
              ))}
            </p>
          </div>
        </div>

        <div className="swipe-row mt-8 sm:mt-16 sm:space-y-20 md:mt-24 md:space-y-28">
          {WORK.map((w, n) => (
            <article key={w.k} className="grid content-start items-center gap-5 max-sm:rounded-[24px] max-sm:bg-paper max-sm:p-2.5 max-sm:pb-5 max-sm:ring-1 max-sm:ring-white/10 sm:gap-10 lg:grid-cols-12 lg:gap-14">
              {/* the site itself */}
              <a href={w.url} target="_blank" rel="noopener noreferrer" className={`group block lg:col-span-7 ${n % 2 ? "lg:order-2" : ""}`}>
                <div className="overflow-hidden rounded-[18px] bg-[#1b1b1b] p-[6px] shadow-[0_50px_100px_-40px_rgba(0,0,0,1)] ring-1 ring-white/10 transition duration-700 group-hover:ring-lime/40">
                  <div className="flex items-center gap-1.5 px-3 pb-2.5 pt-1.5 max-sm:hidden">
                    <span className="size-2.5 rounded-full bg-white/15" />
                    <span className="size-2.5 rounded-full bg-white/15" />
                    <span className="size-2.5 rounded-full bg-white/15" />
                    <span className="ml-3 truncate font-mono text-[11.5px] text-white/45">
                      <span className="text-lime/70">https://</span>
                      {w.host}
                    </span>
                    <span className="ml-auto inline-flex items-center gap-1.5 text-[11.5px] text-white/50">
                      <span className="size-1.5 animate-pulse rounded-full bg-lime" /> Live
                    </span>
                  </div>
                  <div className="relative aspect-video overflow-hidden rounded-[12px] bg-black">
                    {w.video ? (
                      <InView src={`/videos/site-${w.k}.webm`} poster={`/images/poster-${w.k}.jpg`} label={`${w.name} live site, being browsed`} />
                    ) : (
                      <Image src={img(w.img)} alt={`${w.name}, designed and built by our team`} fill quality={90} sizes="(min-width:1024px) 58vw, 94vw" className="object-cover object-top transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.03]" />
                    )}
                  </div>
                </div>
              </a>

              {/* the story */}
              <div className={`max-sm:px-2.5 lg:col-span-5 ${n % 2 ? "lg:order-1" : ""}`}>
                <p className="flex items-center gap-3 text-[14px] text-white/50">
                  <span className="font-medium text-lime">0{n + 1}</span>
                  <span className="h-px w-8 bg-white/20" />
                  {w.industry}
                </p>
                <h3 className="mt-3 text-[clamp(1.75rem,3.4vw,3rem)] font-medium leading-none tracking-[-0.05em] sm:mt-4">{w.name}</h3>
                {/* the headline result comes first on phones */}
                <p className="mt-4 rounded-2xl bg-lime/[.08] px-4 py-3 text-[15px] font-medium leading-snug text-lime ring-1 ring-lime/20 sm:hidden">{w.result}</p>
                <Story>
                <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/40">The brief</p>
                <p className="mt-2 text-[15.5px] leading-relaxed text-white/75 sm:text-[17px]">{w.challenge}</p>
                <p className="mt-7 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/40">What we built</p>
                <ul className="mt-3 space-y-2.5">
                  {w.built.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-[15px] leading-snug sm:text-[16px]">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-lime text-black">
                        <Check className="size-3" strokeWidth={3.5} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="mt-7 hidden rounded-2xl bg-lime/[.08] px-5 py-4 text-[16px] font-medium leading-snug text-lime ring-1 ring-lime/20 sm:block">{w.result}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <span className="flex flex-wrap gap-1.5">
                    {w.scope.map((t) => (
                      <span key={t} className="rounded-full bg-white/[.05] px-2.5 py-1 text-[12px] text-white/60 ring-1 ring-white/10">{t}</span>
                    ))}
                  </span>
                </div>
                </Story>
                <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-5">
                  <a href={w.url} target="_blank" rel="noopener noreferrer" className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-4 text-[14.5px] font-semibold text-black transition hover:bg-lime sm:px-5 sm:text-[15px]">
                    <span className="sm:hidden">Live site</span>
                    <span className="hidden sm:inline">Visit the live site</span> <ArrowUpRight className="size-4 transition group-hover:rotate-45" />
                  </a>
                  <button onClick={() => prefill("marketing", `I'd like a site like ${w.name}. `, "New website")} className="inline-flex h-12 items-center justify-center rounded-full text-[14.5px] font-medium text-white/80 ring-1 ring-white/15 transition hover:text-lime sm:h-auto sm:text-[15px] sm:text-white/70 sm:underline sm:decoration-white/25 sm:underline-offset-4 sm:ring-0 sm:hover:decoration-lime">
                    <span className="sm:hidden">One like this</span>
                    <span className="hidden sm:inline">I want one like this</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <CtaRow line="Your site could be next on this list." sub="Start with a free audit, or tell us what you're planning." />
      </div>
    </section>
  );
}

/* ───────────────────────── 4 · three steps ───────────────────────── */

const STEPS = [
  { i: ScanSearch, t: "Free audit", m: "Send your site. Get your fix list in one business day.", d: "Send us your site. Within one business day you get a clear list of what's costing you customers, and what to fix first." },
  { i: PenTool, t: "We build it", m: "We write, design and build it. You approve each stage.", d: "Our team writes, designs and builds it on Shopify, WordPress or custom. You approve every stage. We handle everything else." },
  { i: TrendingUp, t: "You get more customers", m: "Live, fast on every phone, every enquiry tracked.", d: "Live on your domain, fast on every phone, with every enquiry and sale tracked, so you see the return." },
];

export function Steps() {
  return (
    <section className="bg-paper-2 py-16 sm:py-24 md:py-36">
      <div className="container-x">
        <SplitHeading className="display mx-auto max-w-[14ch] text-center text-[clamp(2.6rem,6vw,6rem)] leading-[0.92]">Three steps. The first one&apos;s <em className="accent">free.</em></SplitHeading>
        <ol className="relative mt-8 grid gap-5 sm:mt-16 sm:gap-12 md:grid-cols-3 md:gap-8">
          <span aria-hidden className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-lime via-lime/30 to-white/10 sm:hidden" />
          <span aria-hidden className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-lime via-lime/30 to-white/15 md:block" />
          {STEPS.map((s, i) => (
            <li key={s.t} className="relative grid grid-cols-[48px_1fr] gap-x-4 text-left sm:block sm:text-center">
              <span className={`relative grid size-12 place-items-center sm:mx-auto sm:size-16 rounded-full text-[22px] font-semibold ${i === 0 ? "bg-lime text-black shadow-[0_0_50px_-8px_rgba(212,255,63,.7)]" : "bg-paper-2 text-white ring-1 ring-white/20"}`}>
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
        <CtaPair center className="mt-10 sm:mt-16" />
      </div>
    </section>
  );
}

/* ───────────────────────── 5 · the free audit ───────────────────────── */

export function Offer() {
  return (
    <section className="bg-paper py-12 sm:py-20 md:py-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[28px] bg-lime px-5 py-8 text-black sm:rounded-[32px] sm:px-6 sm:py-10 md:px-12 md:py-12">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 sm:gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full bg-black px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-lime">
                <ScanSearch className="size-3.5" /> Free website audit
              </p>
              <p className="display mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.95]">See what your website is <em className="accent">costing</em> you.</p>
              <p className="mt-3 text-[16px] leading-snug text-black/70 sm:hidden">Our specialists show you what&apos;s stopping visitors buying, and what to fix first. Free.</p>
              <p className="mt-4 hidden max-w-[46ch] text-[17px] leading-relaxed text-black/70 sm:block">Send us your website. Our specialists go through it page by page and show you exactly what&apos;s stopping visitors from buying or enquiring, and what to fix first. Free, no strings, yours to keep.</p>
              <AuditBar dark className="mt-7" />
              <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 pl-2 text-[15px] font-semibold text-black/75 underline decoration-black/25 underline-offset-4 transition hover:text-black">
                <MessageCircle className="size-4 shrink-0" /> Prefer WhatsApp?<span className="hidden sm:inline"> Send us your link there</span>
              </a>
            </div>

            {/* a peek at the report */}
            <div className="min-w-0 lg:col-span-5">
              <div className="mx-auto max-w-[400px] rotate-[2deg] rounded-[20px] bg-[#0b0b0b] p-5 text-white shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]">
                <div className="flex items-center justify-between text-[11px] text-white/45">
                  <span className="font-semibold text-white">Your audit</span>
                  <span>yourbusiness.ae</span>
                </div>
                <div className="mt-4 flex items-end gap-3">
                  <span className="text-[48px] font-medium leading-none tracking-[-0.06em] text-[#ff7a5c]">38</span>
                  <span className="pb-1.5 text-[12.5px] leading-snug text-white/55">/100 at turning visitors into customers</span>
                </div>
                <ol className="mt-4 space-y-2">
                  {["Headline doesn't say what you sell", "Quote form asks for 9 things", "No WhatsApp button on mobile"].map((t, i) => (
                    <li key={t} className="flex items-center gap-2.5 text-[13px]">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-lime text-[10px] font-bold text-black">{i + 1}</span>
                      {t}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
