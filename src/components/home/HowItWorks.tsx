"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { APP } from "@/lib/site";

const SIDES = {
  buy: {
    label: "I'm buying",
    steps: [
      { t: "Browse listings", d: "Curated UAE businesses with asking prices, revenue and profit. Filter by city, industry and price." },
      { t: "Ask us about it", d: "Message or WhatsApp us about any business. No account, no paperwork." },
      { t: "Meet the owner, then agree", d: "We share the details, arrange a visit, and help you through to the SPA." },
    ],
    cta: { label: "Browse businesses for sale", href: APP.listings },
    note: "A person replies within one business day.",
  },
  sell: {
    label: "I'm selling",
    steps: [
      { t: "Answer 7 quick questions", d: "About two minutes, no account needed. Nothing goes live when you send it." },
      { t: "We prepare your listing", d: "We call you, check the details and write the listing. Your business name stays private." },
      { t: "We handle the buyers", d: "Every enquiry comes to us. You only meet serious buyers, and pay 5% only when it sells." },
    ],
    cta: { label: "List your business for free", href: APP.sell },
    note: "Free to list. 5% only at the SPA.",
  },
};

/**
 * Three stops on one road, buying or selling. No timer: the road draws itself as you scroll down the
 * section, and each stop lights up as the line reaches it.
 */
export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  const [side, setSide] = useState<keyof typeof SIDES>("buy");
  const [p, setP] = useState(0); // 0 → 1 as the section scrolls through the screen
  const s = SIDES[side];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setP(1);
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = root.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        // starts when the section's top is 70% down the screen, done when it's 15% from the top
        setP(Math.min(1, Math.max(0, (vh * 0.7 - r.top) / (vh * 0.55))));
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const lit = (i: number) => p >= [0.12, 0.5, 0.88][i];

  return (
    <section ref={root} id="how" className="section-y overflow-hidden bg-paper-2">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="label">How it works</p>
          <h2 className="display mt-4 text-section">Three stops, whichever side you&apos;re on.</h2>
          <div role="tablist" className="relative mx-auto mt-7 inline-flex w-fit rounded-full bg-paper p-1 ring-1 ring-rule">
            <span className={clsx("absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink transition-transform duration-500 ease-out-expo", side === "sell" && "translate-x-full")} />
            {(Object.keys(SIDES) as (keyof typeof SIDES)[]).map((k) => (
              <button key={k} role="tab" aria-selected={side === k} onClick={() => setSide(k)} className={clsx("relative z-10 w-36 rounded-full py-2.5 text-[15px] font-semibold transition-colors duration-300", side === k ? "text-paper" : "text-ink")}>
                {SIDES[k].label}
              </button>
            ))}
          </div>
        </div>

        {/* the road */}
        <div className="relative mt-12 md:mt-20">
          {/* the line: across on wide screens, down the left on phones */}
          <span className="absolute left-[22px] top-0 h-full w-[3px] rounded-full bg-ink/10 md:left-0 md:top-[22px] md:h-[3px] md:w-full">
            <span className="block h-full w-full origin-top rounded-full bg-ink md:hidden" style={{ transform: `scaleY(${p})` }} />
            <span className="hidden h-full w-full origin-left rounded-full bg-ink md:block" style={{ transform: `scaleX(${p})` }} />
          </span>

          <ol key={side} className="relative grid gap-6 md:grid-cols-3 md:gap-8">
            {s.steps.map((st, i) => (
              <li key={st.t} className="relative flex gap-5 md:block">
                <span className={clsx("relative z-10 grid size-[47px] shrink-0 place-items-center rounded-full text-[16px] font-semibold transition-all duration-500 ease-out-expo", lit(i) ? "scale-110 bg-lime text-ink ring-4 ring-paper-2" : "bg-paper text-ink/40 ring-1 ring-ink/15")}>
                  {i + 1}
                </span>
                <div className={clsx("transition duration-700 ease-out-expo md:mt-8", lit(i) ? "translate-y-0 opacity-100" : "translate-y-3 opacity-30")} style={{ animation: "pageIn .6s cubic-bezier(.16,1,.3,1) both", animationDelay: `${i * 80}ms` }}>
                  <span aria-hidden className="block text-[clamp(3.5rem,7vw,6.5rem)] font-semibold leading-none tracking-[-0.06em] text-ink/[.07]">
                    0{i + 1}
                  </span>
                  <h3 className="-mt-6 text-[22px] font-semibold tracking-tight md:-mt-9 md:text-[26px]">{st.t}</h3>
                  <p className="mt-2 hidden max-w-sm text-[16px] leading-relaxed text-ink-2 sm:block md:text-[17px]">{st.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center md:mt-16">
          <a href={s.cta.href} className="group inline-flex h-14 items-center gap-2 rounded-[12px] bg-ink px-6 text-[16px] font-semibold text-paper transition hover:bg-ink-3">
            {s.cta.label} <ArrowUpRight className="size-4 text-lime transition-transform duration-300 group-hover:rotate-45" />
          </a>
          <p className="text-[15px] text-muted">{s.note}</p>
        </div>
      </div>
    </section>
  );
}
