"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowUpRight, Check } from "lucide-react";
import type { Offer } from "@/lib/offers";
import { prefill } from "@/lib/prefill";
import { prefersReducedMotion } from "@/lib/gsap";

/**
 * Every marketing service on one board: pick one on the left (hover works on desktop) and its details
 * fill the panel. Services with a page on Growth Studio link there; the rest drop into the form below.
 * It steps through the list on its own until someone touches it.
 */
export default function ServiceExplorer({ items, form }: { items: Offer[]; form: string }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const o = items[i];

  // autoplay only while the board is on screen
  useEffect(() => {
    if (!auto || prefersReducedMotion()) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    if (box.current) io.observe(box.current);
    const t = setInterval(() => seen && setI((x) => (x + 1) % items.length), 4200);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, [auto, items.length]);

  const pick = (k: number) => {
    setAuto(false);
    setI(k);
  };

  return (
    <div ref={box} className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-6" onMouseEnter={() => setAuto(false)}>
      {/* the list: pills that scroll sideways on phones, a column on desktop */}
      <div role="tablist" aria-label="Marketing services" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {items.map((s, k) => {
          const on = k === i;
          return (
            <button
              key={s.slug}
              role="tab"
              aria-selected={on}
              onClick={() => pick(k)}
              onMouseEnter={() => window.matchMedia("(hover:hover)").matches && pick(k)}
              className={clsx(
                "group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-full border px-4 py-2.5 text-left transition-colors duration-300 lg:rounded-[18px] lg:border-0 lg:px-5 lg:py-4",
                on ? "border-ink bg-ink text-paper" : "border-rule-strong hover:bg-paper-2",
              )}
            >
              <span className={clsx("hidden w-6 text-[13px] font-semibold tabular-nums lg:block", on ? "text-lime" : "text-muted")}>{String(k + 1).padStart(2, "0")}</span>
              <span className="flex-1 whitespace-nowrap text-[15px] font-semibold lg:text-[19px] lg:tracking-tight">{s.name}</span>
              {s.tag && <span className={clsx("rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide", on ? "bg-lime text-ink" : "bg-lime/70 text-ink")}>{s.tag}</span>}
              <ArrowUpRight className={clsx("hidden size-4 transition-transform duration-300 lg:block", on ? "rotate-45 text-lime" : "text-muted group-hover:rotate-45")} />
              {/* autoplay progress */}
              {on && auto && <span key={i} className="absolute inset-x-0 bottom-0 h-[2px] origin-left animate-[grow_4.2s_linear_both] bg-lime" />}
            </button>
          );
        })}
      </div>

      {/* the panel */}
      <div role="tabpanel" className="relative overflow-hidden rounded-[28px] bg-ink text-paper">
        <div key={o.slug} className="flex h-full animate-[pageIn_.6s_cubic-bezier(.16,1,.3,1)_both] flex-col">
          <div className="relative h-[190px] shrink-0 overflow-hidden md:h-[230px]">
            <Image src={o.img} alt="" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            {o.price && <span className="absolute bottom-4 left-4 rounded-full bg-paper px-3 py-1.5 text-[13px] font-semibold text-ink">{o.price}</span>}
          </div>
          <div className="flex flex-1 flex-col p-6 md:p-8">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-lime">{o.href ? "Growth Studio" : "Made to order"}</p>
            <h3 className="mt-2 text-[clamp(1.8rem,2.6vw,2.4rem)] font-semibold leading-[1.05] tracking-tight">{o.name}</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-paper/75 md:text-[17px]">{o.line}</p>
            <ul className="mt-5 space-y-2.5">
              {o.bullets.map((b, k) => (
                <li key={b} className="flex items-start gap-2.5 text-[15px] font-medium" style={{ animation: `pageIn .6s cubic-bezier(.16,1,.3,1) ${150 + k * 70}ms both` }}>
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-lime text-ink">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 pt-7">
              {o.href ? (
                <a href={o.href} target="_blank" rel="noopener" className="group inline-flex h-12 items-center gap-2 rounded-[12px] bg-lime px-5 text-[15px] font-semibold text-ink transition hover:brightness-95">
                  See {o.name.toLowerCase()} <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                </a>
              ) : (
                <button onClick={() => prefill(form, `I'd like to know more about ${o.name.toLowerCase()}.`, o.name)} className="group inline-flex h-12 items-center gap-2 rounded-[12px] bg-lime px-5 text-[15px] font-semibold text-ink transition hover:brightness-95">
                  Ask about {o.name.toLowerCase()} <ArrowUpRight className="size-4 rotate-90 transition-transform duration-300 group-hover:rotate-[135deg]" />
                </button>
              )}
              <button onClick={() => prefill(form, `I'm interested in ${o.name.toLowerCase()}.`, o.name)} className="inline-flex h-12 items-center rounded-[12px] border border-paper/25 px-5 text-[15px] font-semibold transition hover:border-paper">
                Get a quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
