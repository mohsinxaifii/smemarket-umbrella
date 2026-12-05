"use client";
import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Cluster } from "./Floaters";
import { HUE } from "@/lib/hues";

const ell = (rx: number, ry: number) => `M ${rx} 0 A ${rx} ${ry} 0 1 1 ${-rx} 0 A ${rx} ${ry} 0 1 1 ${rx} 0`;
const ORBIT_DOTS = [
  { c: HUE.marketing, path: ell(92, 44), t: 38, delay: 0 },
  { c: HUE.advisory, path: ell(66, 31), t: 28, delay: -9 },
  { c: HUE.directory, path: ell(92, 44), t: 38, delay: -19 },
  { c: HUE.training, path: ell(66, 31), t: 28, delay: -23 },
];

import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { getLenis } from "@/components/layout/SmoothScroll";
import { onReveal } from "@/lib/reveal";

/**
 * Black and grainy.
 * A soft light follows the cursor. One line rises word by word; the four services sit beneath it.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.set(q("[data-word]"), { yPercent: 110 });
      gsap.set(q("[data-in]"), { autoAlpha: 0, y: 20 });
      const cancel = onReveal(() => {
        gsap
          .timeline({ delay: 0.1 })
          .to(q("[data-word]"), { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.06 }, 0.1)
          .to(q("[data-in]"), { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.1 }, 0.6);
      });
      return cancel;
    },
    { scope: root },
  );

  // cursor: a light that follows with a little lag, lighting up the grain beneath it; the four tiles drift
  // against the pointer at different depths so the hero feels like a space you can look around in
  useEffect(() => {
    const el = root.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    const tiles = [...el.querySelectorAll<HTMLElement>("[data-cluster] > span")];
    const tx = tiles.map((t) => gsap.quickTo(t, "x", { duration: 1.2, ease: "power3.out" }));
    const ty = tiles.map((t) => gsap.quickTo(t, "y", { duration: 1.2, ease: "power3.out" }));
    const DEPTH = [38, -26, -44, 30];
    const head = el.querySelector("h1");
    // with no cursor on the hero (not arrived yet, left, or a touch screen) the light rests on the heading and drifts slowly round it
    let over = false;
    const idle = (time: number) => {
      const r = el.getBoundingClientRect();
      const h = head?.getBoundingClientRect();
      const cx = h ? h.left - r.left + h.width / 2 : r.width / 2;
      const cy = h ? h.top - r.top + h.height / 2 : r.height * 0.45;
      const s = still ? 0 : time / 1000;
      tgt.x = cx + Math.sin(s * 0.35) * (h ? h.width * 0.3 : 200);
      tgt.y = cy + Math.sin(s * 0.5 + 1) * (h ? h.height * 0.35 : 80);
      tgt.a = 0.8;
    };
    const cur = { x: innerWidth / 2, y: innerHeight * 0.45, a: 0 };
    const tgt = { ...cur };
    const onMove = (e: PointerEvent) => {
      if (!fine || still) return;
      over = true;
      const r = el.getBoundingClientRect();
      tgt.x = e.clientX - r.left;
      tgt.y = e.clientY - r.top;
      tgt.a = 1;
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      tiles.forEach((_, i) => {
        tx[i](nx * DEPTH[i]);
        ty[i](ny * DEPTH[i]);
      });
    };
    const onLeave = () => (over = false);
    let raf = 0;
    // only run while the hero is on screen
    let seen = true;
    const io = new IntersectionObserver(([e]) => {
      const was = seen;
      seen = e.isIntersecting;
      if (seen && !was) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    const tick = (time: number) => {
      if (!seen) return;
      raf = requestAnimationFrame(tick);
      if (!over) idle(time);
      const k = over ? 0.12 : 0.04;
      cur.x += (tgt.x - cur.x) * k;
      cur.y += (tgt.y - cur.y) * k;
      cur.a += (tgt.a - cur.a) * 0.05;
      el.style.setProperty("--mx", `${cur.x}px`);
      el.style.setProperty("--my", `${cur.y}px`);
      el.style.setProperty("--ma", cur.a.toFixed(3));
    };
    idle(performance.now());
    cur.x = tgt.x;
    cur.y = tgt.y;
    raf = requestAnimationFrame(tick);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section ref={root} data-dark className="hero-light relative flex min-h-svh flex-col overflow-hidden text-white">
      {/* the cursor light and the grain it reveals */}
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
      <div aria-hidden className="hero-grain pointer-events-none absolute inset-0" />

      {/* two thin orbits the four services sit on, with a dot of each colour travelling round */}
      <svg aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[118vh] w-[min(150vw,1700px)] -translate-x-1/2 -translate-y-1/2 opacity-90" viewBox="-100 -60 200 120" preserveAspectRatio="xMidYMid meet">
        <ellipse rx="92" ry="44" fill="none" stroke="rgba(255,255,255,.09)" strokeWidth=".15" />
        <ellipse rx="66" ry="31" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth=".15" strokeDasharray=".6 1.2" className="orbit-spin" />
        {ORBIT_DOTS.map((d) => (
          <circle key={d.c} r=".55" fill={d.c} style={{ offsetPath: `path("${d.path}")`, animation: `orbit ${d.t}s linear infinite`, animationDelay: `${d.delay}s`, filter: `drop-shadow(0 0 1.2px ${d.c})` }} />
        ))}
      </svg>

      <Cluster layout="hero" />

      <div className="container-x relative flex flex-1 flex-col items-center justify-center pb-24 pt-32 text-center">
        <h1 className="max-w-[13ch] text-[clamp(3rem,min(7.6vw,12.5vh),7.6rem)] font-medium leading-[0.98] tracking-[-0.06em]">
          {"One team for your whole business.".split(" ").map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <span data-word className={`inline-block ${i >= 4 ? "hero-word-c" : "hero-word"}`}>
                {w}&nbsp;
              </span>
            </span>
          ))}
        </h1>
        <div data-in className="mt-10 md:mt-12">
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              const to = root.current!.offsetTop + root.current!.offsetHeight;
              const l = getLenis();
              if (l) l.scrollTo(to, { duration: 1.1, lock: true, force: true });
              else scrollTo({ top: to, behavior: "smooth" });
            }}
            className="glow-btn group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[16px] font-medium text-black transition-colors hover:bg-white/90"
          >
            See how we help <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
