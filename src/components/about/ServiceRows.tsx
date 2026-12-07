"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import SmartLink from "@/components/ui/SmartLink";
import { Dock } from "@/components/home/Floaters";
import { PILLARS } from "@/lib/site";
import { prefersReducedMotion } from "@/lib/gsap";

const PHOTO: Record<string, string> = {
  marketing: "about-marketing",
  advisory: "about-advisory",
  directory: "about-marketplace",
  training: "about-training",
};

/**
 * The four services as rows. On hover a small photo floats beside the cursor; the row gets a soft green glow
 * and its name slides over. Touch screens get the plain rows.
 */
export default function ServiceRows() {
  const box = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<number | null>(null);

  // the card trails the cursor with a little lag and leans into the direction it moves
  useEffect(() => {
    const el = box.current!;
    const c = card.current!;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || prefersReducedMotion()) return;
    const tgt = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    let running = false;
    const tick = () => {
      const dx = tgt.x - cur.x;
      cur.x += dx * 0.14;
      cur.y += (tgt.y - cur.y) * 0.14;
      const tilt = Math.max(-8, Math.min(8, dx * 0.08));
      c.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
      if (Math.abs(dx) > 0.2 || Math.abs(tgt.y - cur.y) > 0.2) raf = requestAnimationFrame(tick);
      else running = false;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      // float just above the cursor, over the dimmed row above, so the hovered row stays readable
      tgt.x = e.clientX - r.left + 60;
      tgt.y = e.clientY - r.top - 105;
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const enter = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      cur.x = tgt.x = e.clientX - r.left + 60;
      cur.y = tgt.y = e.clientY - r.top - 105;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerenter", enter);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerenter", enter);
    };
  }, []);

  const p = on === null ? null : PILLARS[on];

  return (
    <div ref={box} className="relative mt-10 md:mt-14" onPointerLeave={() => setOn(null)}>
      {/* the floating card (desktop only) */}
      <div ref={card} aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 hidden [@media(hover:hover)_and_(pointer:fine)]:block">
        {/* just the photo: the row already says what the service is */}
        <div
          className={clsx(
            "relative h-[130px] w-[190px] overflow-hidden rounded-[18px] border border-white/15 shadow-[0_30px_60px_-25px_rgba(0,0,0,.9)] transition-[opacity,scale] duration-500 ease-out-expo",
            p ? "scale-100 opacity-100" : "scale-75 opacity-0",
          )}
        >
          {PILLARS.map((x, i) => (
            <Image key={x.slug} src={`/images/${PHOTO[x.slug]}.jpg`} alt="" fill sizes="190px" className={clsx("object-cover grayscale transition-[opacity,scale] duration-700 ease-out-expo", on === i ? "scale-100 opacity-100" : "scale-110 opacity-0")} />
          ))}
        </div>
      </div>

      <ul className="border-t border-white/10">
        {PILLARS.map((x, i) => (
          <li key={x.slug} className="relative border-b border-white/10" onPointerEnter={() => setOn(i)}>
            {/* a soft green glow across the row, fading out at both ends so it has no hard edge */}
            <span aria-hidden className={clsx("pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-lime/[0.07] to-transparent transition-opacity duration-500", on === i ? "opacity-100" : "opacity-0")} />
            <SmartLink href={x.href} className="group relative grid grid-cols-[56px_1fr_auto] items-center gap-4 py-6 md:grid-cols-[88px_minmax(0,0.9fr)_minmax(0,1.1fr)_auto] md:gap-8 md:py-9">
              <Dock slug={x.slug} pri={2} className="w-12 md:w-16" />
              <span className={clsx("text-[clamp(1.5rem,2.8vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.04em] transition-[color,translate] duration-500 ease-out-expo", on === i ? "translate-x-3 text-lime" : on !== null ? "text-white/35" : "")}>{x.name}</span>
              <span className={clsx("col-span-2 col-start-2 row-start-2 text-[15px] leading-relaxed transition-colors duration-500 md:col-span-1 md:col-start-3 md:row-start-1 md:text-[16px]", on !== null && on !== i ? "text-white/30" : "text-white/60")}>{x.line}</span>
              <span className={clsx("col-start-3 row-start-1 grid size-11 place-items-center rounded-full border transition duration-300 md:col-start-4 md:size-12", on === i ? "border-lime bg-lime text-black" : "border-white/15 text-white/50")}>
                <ArrowUpRight className={clsx("size-5 transition-transform duration-300", on === i && "rotate-45")} />
              </span>
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
