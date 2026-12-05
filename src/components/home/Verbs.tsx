"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { Dock } from "./Floaters";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { PILLARS } from "@/lib/site";
import SmartLink from "@/components/ui/SmartLink";

/** One verb per service, same order as PILLARS, with its own photo and one plain line. */
const VERBS: Record<string, { verb: string; line: string; img: string; alt: string }> = {
  marketing: { verb: "Grow.", line: "Customers, from video, ads and social.", img: "cafe-counter", alt: "A café counter" },
  advisory: { verb: "Sell.", line: "Or buy. Every buyer checked.", img: "keys", alt: "Keys handed over" },
  directory: { verb: "Find.", line: "Providers we know and trust.", img: "accounts", alt: "Accounts on a desk" },
  training: { verb: "Learn.", line: "AI bootcamps, on your own work.", img: "whiteboard", alt: "A whiteboard session" },
};

/**
 * Four tall photo strips side by side, all visible at once: nothing to hover or click to read them.
 * As the section scrolls in, the strips rise one after another and their photos settle.
 */
export default function Verbs() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      // phones: a plain swipeable row, no scroll-driven reveal (it left the strips half-risen at odd heights)
      if (prefersReducedMotion() || innerWidth < 768) return;
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 15%", scrub: 0.6 } });
      tl.fromTo(q("[data-strip]"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power3.out", stagger: 0.12, duration: 1 }, 0)
        .fromTo(q("[data-img]"), { scale: 1.3 }, { scale: 1, ease: "power2.out", stagger: 0.12, duration: 1.2 }, 0)
        .fromTo(q("[data-verb]"), { yPercent: 100 }, { yPercent: 0, ease: "power3.out", stagger: 0.12, duration: 0.8 }, 0.35);
    },
    { scope: root },
  );

  // phones: the row slides on by itself every few seconds, looping; a touch pauses it for a while,
  // and it waits while off screen. Desktop shows all four at once, so nothing runs there.
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = row.current!;
    if (innerWidth >= 768 || prefersReducedMotion()) return;
    let visible = false;
    let holdUntil = 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    const hold = () => (holdUntil = Date.now() + 6000);
    el.addEventListener("touchstart", hold, { passive: true });
    const id = window.setInterval(() => {
      if (!visible || document.hidden || Date.now() < holdUntil) return;
      const cards = [...el.children] as HTMLElement[];
      const now = cards.findIndex((c) => c.offsetLeft - el.scrollLeft > -c.offsetWidth / 2);
      const next = cards[(now + 1) % cards.length] ?? cards[0];
      el.scrollTo({ left: next === cards[0] ? 0 : next.offsetLeft - 20, behavior: "smooth" });
    }, 2800);
    return () => {
      clearInterval(id);
      io.disconnect();
      el.removeEventListener("touchstart", hold);
    };
  }, []);

  return (
    <section ref={root} data-dark className="pb-10 pt-16 text-white md:px-4 md:pb-8 md:pt-[92px]">
      <div ref={row} className="mx-auto flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 [scrollbar-width:none] md:grid md:h-[calc(100svh-120px)] md:max-h-[820px] md:min-h-[560px] md:max-w-[1600px] md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
        {PILLARS.map((p) => {
          const v = VERBS[p.slug];
          return (
            <SmartLink key={p.slug} href={p.href} data-strip className="relative flex h-[64svh] max-h-[560px] w-[78vw] max-w-[340px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[22px] md:h-auto md:max-h-none md:w-auto md:max-w-none md:rounded-[28px]">
              <div data-img className="absolute inset-0">
                <Image src={`/images/${v.img}.jpg`} alt={v.alt} fill sizes="(min-width:768px) 50vw, 100vw" quality={90} className="object-cover grayscale" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
              <Dock slug={p.slug} pri={2} className="absolute left-5 top-5 w-14 md:left-7 md:top-7 md:w-20" />
              <div className="relative p-5 md:p-7">
                <span className="block overflow-hidden pb-[0.06em]">
                  <span data-verb className="block text-[clamp(2.6rem,5.6vw,6rem)] font-medium leading-[0.95] tracking-[-0.06em]">
                    {v.verb}
                  </span>
                </span>
                <p className="mt-3 text-[15px] leading-snug text-white/75 md:text-[17px]">{v.line}</p>
                <p className="mt-4 flex items-center gap-1.5 text-[14px] font-medium text-white md:mt-5 md:text-[15px]">
                  {p.name} <ArrowRight className="size-4" />
                </p>
              </div>
            </SmartLink>
          );
        })}
      </div>
    </section>
  );
}
