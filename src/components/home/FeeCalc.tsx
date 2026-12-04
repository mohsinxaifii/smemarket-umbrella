"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "@/lib/useInView";
import { ArrowUpRight } from "lucide-react";
import { APP } from "@/lib/site";

const fmt = (n: number) => `AED ${Math.round(n).toLocaleString("en-US")}`;
const MIN = 100_000;
const MAX = 5_000_000;
const STEP = 25_000;

/** Drag the price; see exactly what selling costs. The answer is the pitch: nothing until it sells. */
export default function FeeCalc() {
  const [price, setPrice] = useState(750_000);
  const [touched, setTouched] = useState(false);
  const root = useRef<HTMLElement>(null);
  const seen = useInView(root, 0.35);
  // until someone touches it, the slider demonstrates itself
  useEffect(() => {
    if (!seen || touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const DEMO = [450_000, 1_200_000, 2_500_000, 750_000];
    let k = 0;
    let raf = 0;
    let from = DEMO[DEMO.length - 1];
    const glideTo = (to: number) => {
      const start = performance.now();
      const a = from;
      const step = (t: number) => {
        const p = Math.min(1, (t - start) / 800);
        const e = 1 - Math.pow(1 - p, 3);
        setPrice(Math.round((a + (to - a) * e) / STEP) * STEP);
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
      from = to;
    };
    const t = setInterval(() => {
      k = (k + 1) % DEMO.length;
      glideTo(DEMO[k]);
    }, 2200);
    return () => {
      clearInterval(t);
      cancelAnimationFrame(raf);
    };
  }, [seen, touched]);
  const pct = ((price - MIN) / (MAX - MIN)) * 100;

  return (
    <section ref={root} className="section-y bg-paper">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[28px] bg-ink px-5 py-10 text-center text-paper md:rounded-[36px] md:px-12 md:py-16 lg:px-20">
          <p className="text-[15px] font-semibold text-lime">Selling with SMEmarket</p>
          <h2 className="display mx-auto mt-4 max-w-3xl text-section">Free to list. You only pay when it sells.</h2>

          {/* the one number that matters */}
          <div className="mt-10 md:mt-14">
            <p className="text-[16px] text-paper/60 md:text-[18px]">You keep</p>
            <p className="mt-1 text-[clamp(2.8rem,9vw,7.5rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums">{fmt(price * 0.95)}</p>
            <p className="mt-3 text-[16px] text-paper/60 md:text-[18px]">
              from a <span className="font-semibold text-paper">{fmt(price)}</span> sale
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-3xl md:mt-10">
            <label htmlFor="price" className="sr-only">
              Asking price
            </label>
            <input
              id="price"
              type="range"
              min={MIN}
              max={MAX}
              step={STEP}
              value={price}
              onChange={(e) => (setTouched(true), setPrice(+e.target.value))}
              onPointerDown={() => setTouched(true)}
              className="h-2.5 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:size-8 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[5px] [&::-moz-range-thumb]:border-ink [&::-moz-range-thumb]:bg-lime [&::-webkit-slider-thumb]:size-8 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[5px] [&::-webkit-slider-thumb]:border-ink [&::-webkit-slider-thumb]:bg-lime [&::-webkit-slider-thumb]:shadow-[0_0_0_2px_#d4ff3f]"
              style={{ background: `linear-gradient(to right, #d4ff3f ${pct}%, rgba(242,238,230,.15) ${pct}%)` }}
            />
            <div className="mt-3 flex justify-between text-[13px] text-paper/50">
              <span className="whitespace-nowrap">{fmt(MIN)}</span>
              <span className="hidden sm:inline">Drag to your asking price</span>
              <span className="whitespace-nowrap">{fmt(MAX)}+</span>
            </div>
          </div>

          {/* what it costs, at each moment */}
          <dl className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-2 text-left md:mt-12 lg:grid-cols-4 lg:gap-3">
            {[
              ["To list it", "AED 0", "today"],
              ["While it's listed", "AED 0", "every month"],
              ["If it doesn't sell", "AED 0", "ever"],
            ].map(([k, v, n]) => (
              <div key={k} className="rounded-[20px] border border-rule-dark p-4 md:p-5">
                <dt className="text-[15px] text-paper/60">{k}</dt>
                <dd className="mt-2 text-[22px] font-semibold tracking-tight md:text-[26px]">
                  {v} <span className="text-[14px] font-normal text-paper/50">{n}</span>
                </dd>
              </div>
            ))}
            <div className="rounded-[20px] bg-lime p-4 text-ink md:p-5">
              <dt className="text-[15px] font-semibold">When the SPA is signed</dt>
              <dd className="mt-2 text-[22px] font-semibold tracking-tight tabular-nums md:text-[26px]">
                {fmt(price * 0.05)} <span className="text-[14px] font-normal text-ink/60">5%</span>
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-col items-center gap-3 md:mt-12">
            <a href={APP.sell} className="group inline-flex h-14 items-center gap-2 rounded-[12px] bg-lime px-7 text-[16px] font-semibold text-ink transition hover:brightness-95">
              Start your free listing <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>
            <p className="text-[14px] text-paper/50">7 quick questions, about two minutes.<span className="hidden sm:inline"> No account needed. Your business name stays private.</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
