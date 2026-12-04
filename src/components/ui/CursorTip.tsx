"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowUpRight, Check } from "lucide-react";

/**
 * A small card that follows the mouse over anything marked with `data-tip`, so people can see what's
 * behind a link before they click it. Mounted once in the layout; mouse and trackpad only (never on touch).
 *
 *   data-tip="Title"                 required, turns it on
 *   data-tip-body="One line"         optional
 *   data-tip-list="a|b|c"            optional ticks
 *   data-tip-cta="Click to open"     optional, the hint at the bottom
 *   data-tip-num="01"                optional, a small number beside the title
 */
type Tip = { title: string; body?: string; list?: string[]; cta?: string; num?: string };

export default function CursorTip() {
  const box = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current: Element | null = null;
    let visible = false;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      raf = 0;

    const place = () => {
      const el = box.current;
      if (!el) return;
      // keep it on screen: flip to the left / above the cursor near the edges
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const gx = tx + 22 + w > window.innerWidth - 12 ? tx - w - 18 : tx + 22;
      const gy = ty + 22 + h > window.innerHeight - 12 ? ty - h - 14 : ty + 22;
      x += (gx - x) * (reduced ? 1 : 0.2);
      y += (gy - y) * (reduced ? 1 : 0.2);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(gx - x) > 0.3 || Math.abs(gy - y) > 0.3) raf = requestAnimationFrame(place);
      else raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      const t = (e.target as Element | null)?.closest?.("[data-tip]") ?? null;
      if (t !== current) {
        current = t;
        if (t) {
          const d = (t as HTMLElement).dataset;
          setTip({ title: d.tip!, body: d.tipBody, list: d.tipList ? d.tipList.split("|") : undefined, cta: d.tipCta, num: d.tipNum });
          // start right at the cursor the first time it appears, then glide
          if (!visible) {
            x = tx + 22;
            y = ty + 22;
          }
          visible = true;
          setShown(true);
        } else {
          visible = false;
          setShown(false);
        }
      }
      if (current && !raf) raf = requestAnimationFrame(place);
    };
    const hide = () => {
      current = null;
      visible = false;
      setShown(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("smem:navigate", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", hide);
      window.removeEventListener("smem:navigate", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div ref={box} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[80] hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div
        className={clsx(
          "origin-top-left rounded-[18px] bg-paper p-4 text-ink shadow-[0_30px_60px_-20px_rgba(21,19,15,.55)] ring-1 ring-ink/10 transition-[opacity,transform] duration-300 ease-out-expo",
          tip?.list || tip?.body ? "w-[280px]" : "w-max max-w-[260px] px-3.5 py-2.5",
          shown ? "scale-100 opacity-100" : "scale-90 opacity-0",
        )}
      >
        {tip && (
          <div key={tip.title}>
            <p className="flex items-baseline gap-2 text-[16px] font-semibold leading-snug tracking-tight">
              {tip.num && <span className="text-[12px] tabular-nums text-muted">{tip.num}</span>}
              {tip.title}
            </p>
            {tip.body && <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">{tip.body}</p>}
            {tip.list && (
              <ul className="mt-3 space-y-1.5 border-t border-rule pt-3">
                {tip.list.map((l, i) => (
                  <li key={l} className="flex items-start gap-2 text-[13px] font-medium" style={{ animation: `pageIn .4s cubic-bezier(.16,1,.3,1) ${80 + i * 60}ms both` }}>
                    <span className="mt-px grid size-4 shrink-0 place-items-center rounded-full bg-ink text-lime">
                      <Check className="size-2.5" strokeWidth={3.5} />
                    </span>
                    {l}
                  </li>
                ))}
              </ul>
            )}
            {tip.cta && (
              <p className={clsx("flex items-center gap-1.5 text-[13px] font-semibold", tip.body || tip.list ? "mt-3 rounded-lg bg-lime px-2.5 py-1.5" : "mt-0.5 text-muted")}>
                {tip.cta} <ArrowUpRight className="size-3.5" />
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
