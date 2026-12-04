"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { onReveal } from "@/lib/reveal";
import { PILLARS } from "@/lib/site";
import SmartLink from "@/components/ui/SmartLink";

/** One scene per service, in the same order as PILLARS: what the line says, and the photo behind it. */
const SCENES = [
  { says: "more customers", img: "/images/cafe-owners.jpg", alt: "Two café owners behind their counter" },
  { says: "buying or selling", img: "/images/handshake.jpg", alt: "Two business owners shaking hands on a deal" },
  { says: "trusted providers", img: "/images/desk-docs.jpg", alt: "A business owner going through paperwork" },
  { says: "ready-made services", img: "/images/accountant.jpg", alt: "An accountant at work" },
  { says: "putting AI to work", img: "/images/team-meeting.jpg", alt: "A team in a workshop" },
];

const MS = 3600;

/**
 * One promise over a full-screen photo that changes with each service. Every few seconds the next service's
 * photo fades in over the last, the line under the headline changes, and its name along the bottom fills
 * its progress line, like stories. Hover a name to jump to it.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const [k, setK] = useState(0);
  const [held, setHeld] = useState(false);
  const [live, setLive] = useState(false);

  const show = (i: number) => setK(i);
  // hovering across the names shouldn't flick through every photo: wait a beat before switching
  const hover = useRef(0);
  const hoverTo = (i: number) => {
    clearTimeout(hover.current);
    hover.current = window.setTimeout(() => show(i), 140);
  };
  useEffect(() => () => clearTimeout(hover.current), []);

  // phones: keep the current service's name in view as the row scrolls sideways
  useEffect(() => {
    const ul = row.current;
    const li = ul?.children[k] as HTMLElement | undefined;
    if (!ul || !li || ul.scrollWidth <= ul.clientWidth) return;
    ul.scrollTo({ left: li.offsetLeft - 20, behavior: "smooth" });
  }, [k]);

  useEffect(() => {
    if (held || prefersReducedMotion()) return;
    let t = 0;
    const cancel = onReveal(() => {
      setLive(true);
      t = window.setInterval(() => show((k + 1) % SCENES.length), MS);
    });
    return () => {
      cancel();
      clearInterval(t);
    };
  }, [held, k]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const intro = gsap.timeline({ paused: true });
      intro
        .fromTo("[data-photo-wrap]", { scale: 1.15 }, { scale: 1, duration: 2.4, ease: "expo.out" }, 0)
        .from("[data-line]", { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.1 }, 0.1)
        .from("[data-fade]", { y: 16, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }, 0.45)
        .from("[data-tab]", { y: 24, opacity: 0, duration: 0.8, ease: "expo.out", stagger: 0.07 }, 0.7);
      const cancel = onReveal(() => intro.play());
      return cancel;
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper md:min-h-[max(100svh,680px)]">
      {/* the photos: a slow crossfade between services; each settles from a light zoom while it shows,
          and only resets once it's hidden again, so nothing ever jumps */}
      <div data-photo-wrap className="absolute inset-0">
        {SCENES.map((s, i) => {
          const on = i === k;
          return (
            <div
              key={s.img}
              aria-hidden={!on}
              className={clsx("absolute inset-0 overflow-hidden transition-opacity duration-[1200ms] ease-in-out will-change-[opacity]", on ? "z-[2] opacity-100" : "z-[1] opacity-0")}
            >
              <Image
                src={s.img}
                alt={s.alt}
                fill
                {...(i === 0 ? { priority: true } : { loading: "eager" as const })}
                quality={90}
                sizes="100vw"
                className={clsx(
                  "object-cover will-change-transform",
                  on && live ? "scale-100 transition-transform duration-[7000ms] ease-out" : "scale-[1.08] transition-transform delay-[1200ms] duration-0",
                )}
              />
            </div>
          );
        })}
      </div>
      <div className="absolute inset-0 z-[3] bg-ink/55" />
      <div className="absolute inset-x-0 bottom-0 z-[3] h-3/4 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
      <div className="absolute inset-x-0 top-0 z-[3] h-40 bg-gradient-to-b from-ink/60 to-transparent" />

      {/* the promise */}
      <div className="container-x relative z-[4] flex flex-1 flex-col items-center justify-center pb-10 pt-[120px] text-center md:pt-[clamp(110px,15vh,150px)]">
        <h1 className="font-semibold leading-[0.95] tracking-[-0.055em]">
          <span className="-mx-[0.12em] -mb-[0.14em] block overflow-hidden px-[0.12em] pb-[0.16em]">
            <span data-line className="block text-[clamp(3.2rem,min(8.4vw,13vh),8.5rem)]">
              One stop for
            </span>
          </span>
          <span className="-mx-[0.12em] -mb-[0.14em] block overflow-hidden px-[0.12em] pb-[0.16em]">
            <span data-line className="block text-[clamp(3.2rem,min(8.4vw,13vh),8.5rem)]">
              your <span className="text-lime">SME.</span>
            </span>
          </span>
        </h1>

        <p data-fade className="mt-[clamp(0.8rem,2.4vh,1.4rem)] text-[clamp(1.15rem,min(1.8vw,3vh),1.65rem)] font-medium text-paper/75">
          We help with{" "}
          <span className="relative inline-flex overflow-hidden align-bottom">
            <span key={k} className="inline-block animate-[wordIn_.7s_cubic-bezier(.16,1,.3,1)_both] font-semibold text-paper">
              {SCENES[k].says}.
            </span>
          </span>
        </p>

        <div data-fade className="mt-[clamp(1.4rem,4vh,2.4rem)] flex flex-col gap-3 sm:flex-row">
          <SmartLink href={PILLARS[0].href} className="group inline-flex h-14 items-center justify-center gap-2 rounded-[14px] bg-lime px-7 text-[17px] font-semibold text-ink transition hover:brightness-95">
            Grow my business <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
          </SmartLink>
          <a href="#services" className="inline-flex h-14 items-center justify-center rounded-[14px] border border-paper/30 px-7 text-[17px] font-semibold backdrop-blur-sm transition hover:border-paper hover:bg-paper hover:text-ink">
            See all services
          </a>
        </div>
      </div>

      {/* the five services, like stories: the current one fills its line */}
      <nav aria-label="Our services" className="container-x relative z-[4] pb-6 md:pb-10" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
        <ul ref={row} className="-mx-5 flex gap-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-5 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {PILLARS.map((p, i) => {
            const on = i === k;
            return (
              <li key={p.slug} data-tab className="w-[62%] shrink-0 md:w-auto">
                <SmartLink
                  href={p.href}
                  data-tip={p.name}
                  data-tip-num={p.num}
                  data-tip-body={p.line}
                  data-tip-list={p.bullets.join("|")}
                  data-tip-cta="Click to open"
                  onMouseEnter={() => hoverTo(i)} onMouseLeave={() => clearTimeout(hover.current)} onFocus={() => show(i)} className="group block">
                  <span className="block h-[3px] overflow-hidden rounded-full bg-paper/20">
                    <span
                      key={on ? `${k}-${held}` : "x"}
                      className="block h-full origin-left rounded-full bg-lime"
                      style={on ? (held || !live ? undefined : { animation: `grow ${MS}ms linear both` }) : { transform: "scaleX(0)" }}
                    />
                  </span>
                  <span className="mt-4 flex items-baseline gap-2">
                    <span className={clsx("text-[13px] font-semibold tabular-nums transition-colors duration-500", on ? "text-lime" : "text-paper/40")}>{p.num}</span>
                    <span className={clsx("text-[17px] font-semibold leading-tight tracking-tight transition-colors duration-500 md:text-[19px]", on ? "text-paper" : "text-paper/55 group-hover:text-paper")}>{p.name}</span>
                  </span>
                  <span className={clsx("mt-1 block pl-[26px] text-[14px] transition-colors duration-500", on ? "text-paper/70" : "text-paper/35")}>{p.job}</span>
                </SmartLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </section>
  );
}
