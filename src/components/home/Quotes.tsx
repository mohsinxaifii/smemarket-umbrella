"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { PILLARS } from "@/lib/site";
import { HUE } from "@/lib/hues";
import { Dock } from "./Floaters";

/**
 * PLACEHOLDER QUOTES. These are invented examples to design the section around; they are NOT real clients.
 * The section only renders in development (`npm run dev`), never in a production build, so nothing invented
 * can go live. To launch it: replace QUOTES with real quotes (with the client's permission) and set
 * QUOTES_ARE_REAL to true.
 */
const QUOTES_ARE_REAL = false;
const QUOTES: { service: string; photo: string; quote: string; name: string; business: string }[] = [
  { service: "marketing", photo: "cafe-owners", quote: "Our weekend bookings doubled in three months. One team did the videos, the ads and the website.", name: "Rania K.", business: "Café owner, JLT" },
  { service: "advisory", photo: "salon", quote: "They sold my salon quietly. My staff and regulars only heard once the new owner was in.", name: "Omar S.", business: "Salon owner, Al Barsha" },
  { service: "directory", photo: "accountant", quote: "I needed a VAT accountant within the week. I had three names I could trust the same day.", name: "Priya M.", business: "Trading company, Deira" },
  { service: "training", photo: "shop-counter", quote: "After one morning with them, AI answers our enquiries and I finally leave the shop on time.", name: "Faisal A.", business: "Retail store owner, Sharjah" },
];

const HOLD = 7; // seconds per quote

/**
 * What owners say. Plays by itself: one quote at a time, its words lighting up as if read aloud, the owner's
 * photo opening beside it, a bar filling while it holds. Click a service, use the arrows (or keyboard), or
 * swipe to jump. Pauses while pointed at, off screen, or in a hidden tab. Scrolling never drives it.
 */
export default function Quotes() {
  // not mounted at all until the quotes are real: its hooks would otherwise run against a section that isn't there
  if (!QUOTES_ARE_REAL && process.env.NODE_ENV === "production") return null;
  return <QuotesCarousel />;
}

function QuotesCarousel() {
  const root = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  const prev = useRef(0);
  const bar = useRef<gsap.core.Tween | null>(null);
  const paused = useRef({ hover: false, away: true });
  const n = QUOTES.length;
  const go = useCallback((i: number) => setIdx(((i % n) + n) % n), [n]);

  // the transition between quotes, plus the progress bar that advances to the next one
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const slides = q("[data-slide]"), photos = q("[data-photo]"), bars = q("[data-bar]");
      const reduce = prefersReducedMotion();
      const from = prev.current;
      prev.current = idx;
      slides.forEach((el, i) => gsap.set(el, { pointerEvents: i === idx ? "auto" : "none" }));
      bars.forEach((b, i) => gsap.set(b, { scaleX: i < idx ? 1 : 0 }));

      if (reduce) {
        slides.forEach((el, i) => gsap.set(el, { autoAlpha: i === idx ? 1 : 0 }));
        photos.forEach((el, i) => gsap.set(el, { autoAlpha: i === idx ? 1 : 0 }));
      } else {
        const tl = gsap.timeline();
        if (from !== idx) tl.to(slides[from], { autoAlpha: 0, y: -24, filter: "blur(6px)", duration: 0.45, ease: "power2.in" });
        slides.forEach((el, i) => i !== idx && i !== from && gsap.set(el, { autoAlpha: 0 }));
        tl.fromTo(slides[idx], { autoAlpha: 0, y: 28, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.6, ease: "power3.out" }, from !== idx ? "-=0.1" : 0)
          .fromTo(slides[idx].querySelectorAll("[data-w]"), { opacity: 0.12 }, { opacity: 1, stagger: 0.05, duration: 0.3, ease: "none" }, "<0.1")
          .fromTo(slides[idx].querySelectorAll("[data-meta]"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "<0.4");
        photos.forEach((el, i) => gsap.set(el, { zIndex: i === idx ? 2 : i === from ? 1 : 0 }));
        gsap.fromTo(photos[idx], { clipPath: "inset(100% 0% 0% 0% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 0.9, ease: "power3.inOut" });
        gsap.fromTo(photos[idx].querySelector("img"), { scale: 1.2 }, { scale: 1, duration: 1.4, ease: "power3.out" });
      }

      bar.current?.kill();
      bar.current = gsap.fromTo(bars[idx], { scaleX: 0 }, { scaleX: 1, duration: HOLD, ease: "none", onComplete: () => go(idx + 1) });
      const p = paused.current;
      if (p.hover || p.away) bar.current.pause();
    },
    { scope: root, dependencies: [idx] },
  );

  // pause off screen / in a hidden tab
  useEffect(() => {
    const sync = () => {
      const p = paused.current;
      if (p.hover || p.away || document.hidden) bar.current?.pause();
      else bar.current?.resume();
    };
    const io = new IntersectionObserver(([e]) => {
      paused.current.away = !e.isIntersecting;
      sync();
    }, { threshold: 0.4 });
    io.observe(root.current!);
    document.addEventListener("visibilitychange", sync);
    const el = root.current!;
    const enter = () => ((paused.current.hover = true), sync());
    const leave = () => ((paused.current.hover = false), sync());
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  // swipe on touch
  const sx = useRef<number | null>(null);
  const onDown = (e: React.PointerEvent) => (sx.current = e.pointerType === "touch" ? e.clientX : null);
  const onUp = (e: React.PointerEvent) => {
    if (sx.current == null) return;
    const dx = e.clientX - sx.current;
    if (Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1));
    sx.current = null;
  };

  return (
    <section
      ref={root}
      data-dark
      aria-roledescription="carousel"
      aria-label="What owners say"
      onKeyDown={(e) => (e.key === "ArrowRight" ? go(idx + 1) : e.key === "ArrowLeft" ? go(idx - 1) : null)}
      onPointerDown={onDown}
      onPointerUp={onUp}
      className="relative py-20 text-white md:py-36"
    >
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(2.2rem,min(4.6vw,8vh),4.4rem)] font-medium leading-[0.98] tracking-[-0.055em]">In their words.</h2>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(idx - 1)} aria-label="Previous quote" className="grid size-12 place-items-center rounded-full border border-white/15 transition hover:border-white/60 hover:bg-white/5">
              <ArrowLeft className="size-4" />
            </button>
            <button type="button" onClick={() => go(idx + 1)} aria-label="Next quote" className="grid size-12 place-items-center rounded-full border border-white/15 transition hover:border-white/60 hover:bg-white/5">
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid items-center gap-8 md:mt-14 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl md:aspect-[4/5] md:max-h-[60vh]">
            {QUOTES.map((q, i) => (
              <div key={q.photo} data-photo className="absolute inset-0 overflow-hidden rounded-3xl" style={{ zIndex: i === 0 ? 2 : 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/${q.photo}.jpg`} alt="" className="h-full w-full object-cover grayscale" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            ))}
          </div>

          <div className="grid" aria-live="polite">
            {QUOTES.map((q, i) => (
              <figure key={q.name} data-slide aria-hidden={i !== idx} className="[grid-area:1/1]" style={i ? { opacity: 0, visibility: "hidden" } : undefined}>
                <div className="flex items-center justify-between gap-4">
                  <p data-meta className="text-[15px]" style={{ color: HUE[q.service] }}>{PILLARS.find((p) => p.slug === q.service)?.name}</p>
                  <Dock slug={q.service} pri={2} className="w-14 md:w-20" />
                </div>
                <blockquote className="mt-5 text-[clamp(1.7rem,min(3.4vw,5.6vh),3.2rem)] font-medium leading-[1.12] tracking-[-0.04em]">
                  {`“${q.quote}”`.split(" ").map((w, j) => (
                    <span key={j} data-w className="inline-block">
                      {w}&nbsp;
                    </span>
                  ))}
                </blockquote>
                <figcaption data-meta className="mt-8 flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full text-[14px] font-medium text-black" style={{ background: HUE[q.service] }}>
                    {q.name.replace(".", "").split(" ").map((w) => w[0]).join("")}
                  </span>
                  <span>
                    <span className="block text-[16px] font-medium">{q.name}</span>
                    <span className="block text-[14px] text-white/50">{q.business}</span>
                  </span>
                </figcaption>
              </figure>
            ))}

            {/* the four services as tabs, each with its own progress bar. Phones: one row of four story-style
                segments (the service name already sits above the quote), each with a tall tap area */}
            <div role="tablist" aria-label="Choose a quote" className="mt-10 grid grid-cols-4 gap-2 md:mt-12 md:gap-x-4">
              {QUOTES.map((q, i) => (
                <button
                  key={q.name}
                  type="button"
                  role="tab"
                  aria-selected={i === idx}
                  onClick={() => go(i)}
                  aria-label={PILLARS.find((p) => p.slug === q.service)?.name}
                  className={`group py-3 text-left transition-colors md:py-0 ${i === idx ? "text-white" : "text-white/45 hover:text-white/80"}`}
                >
                  <span className="block h-[3px] overflow-hidden rounded-full bg-white/15 md:h-[2px] md:rounded-none">
                    <span data-bar className="block h-full origin-left scale-x-0" style={{ background: HUE[q.service] }} />
                  </span>
                  <span aria-hidden className="mt-3 block text-[14px] font-medium leading-tight max-md:hidden">{PILLARS.find((p) => p.slug === q.service)?.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
