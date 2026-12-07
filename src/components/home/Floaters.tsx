"use client";
import { useEffect, useRef } from "react";
import { GraduationCap, KeyRound, Search, TrendingUp } from "lucide-react";
import { HUE } from "@/lib/hues";

/**
 * Four glossy shapes, one per service, that travel down the whole home page. Sections mark spots with
 * <Dock slug="…" pri={1|2} />; each frame every shape glides toward the best visible spot for its service, so
 * as you scroll they float from the hero into their cards, onto the verbs, beside the quotes and into the close.
 * pri 2 spots (inside a card, strip or quote) win over pri 1 spots (loose clusters around headings).
 * A spot counts only when it is on screen, not covered by a later card, and its quote slide is showing.
 */
export const ORDER = ["marketing", "advisory", "directory", "training"] as const;
const BASE = 160;

const ICON = { marketing: TrendingUp, advisory: KeyRound, directory: Search, training: GraduationCap } as const;

/** A frosted glass tile with a fine-line icon in the service's colour. */
export function ServiceTile({ slug, glass = true }: { slug: (typeof ORDER)[number]; glass?: boolean }) {
  const c = HUE[slug];
  const Icon = ICON[slug];
  return (
    <div
      className={`relative grid h-full w-full place-items-center overflow-hidden rounded-[30%] border border-white/15 ${glass ? "backdrop-blur-xl" : ""}`}
      style={{
        background: `linear-gradient(150deg, rgba(255,255,255,.16), rgba(255,255,255,.03) 55%), radial-gradient(120% 90% at 50% 120%, ${c}40, transparent 60%)`,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,.25), inset 0 -18px 40px -20px ${c}66, 0 30px 60px -25px rgba(0,0,0,.8)`,
      }}
    >
      <Icon className="h-[46%] w-[46%]" strokeWidth={1.6} style={{ color: c, filter: `drop-shadow(0 0 5px ${c}66)` }} />
    </div>
  );
}

/** A spot a floating shape can dock in. Size it with className (its width sets the shape's size). */
export function Dock({ slug, pri = 1, className = "" }: { slug: string; pri?: 1 | 2; className?: string }) {
  return <span aria-hidden data-dock={slug} data-pri={pri} className={`pointer-events-none block aspect-square ${className}`} />;
}

type Slug = (typeof ORDER)[number];
type Spot = { x: number; y: number; w: number; pri: number; ok: boolean; key: Element };

/**
 * On a service page (`only`), the page's one tile travels between focus points: the hero badge spot
 * (<Dock slug="page" />) and every section heading, sitting in the left gutter beside it (or just after the
 * heading's first line when there is no gutter). The heading nearest the upper third of the screen wins.
 */
function headingSpots(heads: Iterable<HTMLElement>): Spot[] {
  const out: Spot[] = [];
  for (const h of heads) {
    const r = h.getBoundingClientRect();
    if (r.width < 2) continue;
    const range = document.createRange();
    range.selectNodeContents(h);
    // the range gives one box per word or span; fold them into real lines (same top), each with its right end
    const lines: { top: number; height: number; right: number }[] = [];
    for (const b of range.getClientRects()) {
      if (b.width < 2) continue;
      const l = lines.find((x) => Math.abs(x.top - b.top) < b.height * 0.5);
      if (l) l.right = Math.max(l.right, b.right);
      else lines.push({ top: b.top, height: b.height, right: b.right });
    }
    lines.sort((a, b) => a.top - b.top);
    const line = lines[0] ?? { top: r.top, height: r.height, right: r.right };
    if (innerWidth >= 768) {
      const size = Math.max(44, Math.min(72, line.height * 0.9));
      const gutter = r.left > size + 60;
      const x = gutter ? r.left - size / 2 - 28 : line.right + size / 2 + 20;
      const y = line.top + line.height / 2;
      const ok = (gutter || x + size / 2 < innerWidth - 16) && y > 90 && y < innerHeight - 40;
      out.push({ x, y, w: size, pri: 1, ok, key: h });
      continue;
    }
    // phones: no gutter, so sit at the end of a heading line that leaves room (the last line first),
    // or failing that just above the heading's top-right corner
    const size = Math.max(36, Math.min(48, line.height * 0.8));
    const fit = [...lines].reverse().find((l) => l.right + size + 22 < innerWidth - 12);
    const x = fit ? fit.right + size / 2 + 14 : innerWidth - 16 - size / 2;
    const y = fit ? fit.top + fit.height / 2 : r.top - size / 2 - 8;
    const ok = y > 80 && y < innerHeight - 40;
    out.push({ x, y, w: size, pri: 1, ok, key: h });
  }
  return out;
}

export default function Floaters({ only }: { only?: Slug } = {}) {
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const list: readonly Slug[] = only ? [only] : ORDER;
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const list: readonly Slug[] = only ? [only] : ORDER;
    const st = list.map((_, i) => ({ x: innerWidth / 2, y: -200, s: 0.4, r: i * 40, vx: 0, vy: 0, o: 0, key: null as Element | null, px: 0, py: 0 }));
    const usable = (el: HTMLElement, r: DOMRect) => {
      if (r.width < 2 || r.bottom < 40 || r.top > innerHeight - 20 || r.right < 0 || r.left > innerWidth) return false;
      const slide = el.closest<HTMLElement>("[data-slide]");
      if (slide && parseFloat(getComputedStyle(slide).opacity) < 0.6) return false;
      // covered by a card it doesn't belong to (stacked services) -> not a place to sit
      const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      const over = top?.closest("[data-card]");
      if (over && !over.contains(el)) return false;
      const card = el.closest("[data-card]");
      // a card only takes its tile once it is mostly up on screen, not while peeking from the bottom
      if (card && card.getBoundingClientRect().top > innerHeight * 0.55) return false;
      if (card && (!top || !card.contains(top))) return false;
      return true;
    };
    // spots and headings are looked up once a second, not every frame, and only those near the screen
    // (tracked by an IntersectionObserver) are measured each frame
    const nearby = new Set<Element>();
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) nearby.add(e.target);
          else nearby.delete(e.target);
        }),
      { rootMargin: "60% 0px" },
    );
    let docks: HTMLElement[] = [];
    let heads: HTMLElement[] = [];
    const seen = new WeakSet<Element>();
    const collect = () => {
      docks = [...document.querySelectorAll<HTMLElement>("[data-dock]")];
      heads = only ? [...document.querySelectorAll<HTMLElement>("main h1, main h2")] : [];
      for (const el of [...docks, ...heads])
        if (!seen.has(el)) {
          seen.add(el);
          io.observe(el);
        }
    };
    collect();
    const every = window.setInterval(collect, 1000);
    let raf = 0;
    const t0 = performance.now();
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const t = (performance.now() - t0) / 1000;
      const focus = only ? innerHeight * 0.35 : innerHeight / 2;
      list.forEach((slug, i) => {
        const el = refs.current[i];
        if (!el) return;
        const want = only ? "page" : slug;
        const spots: Spot[] = docks.filter((d) => d.dataset.dock === want && nearby.has(d)).map((d) => {
          const r = d.getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, pri: +(d.dataset.pri || 1), ok: usable(d, r), key: d };
        });
        if (only) spots.push(...headingSpots(heads.filter((h) => nearby.has(h))));
        let best: (Spot & { score: number }) | null = null;
        for (const p of spots) {
          // visible spots win by priority, then by closeness to the focus line; hidden ones only as a fallback
          // the spot it already holds gets a head start, so it doesn't flick between spots as sections pass
          const score = (p.ok ? 10000 * p.pri : 0) - Math.abs(p.y - focus) + (p.key === st[i].key ? 160 : 0);
          if (!best || score > best.score) best = { ...p, score };
        }
        const s = st[i];
        if (!best) {
          // nothing anywhere near the screen: fade out where it is
          s.o += (0 - s.o) * 0.3;
          el.style.opacity = s.o.toFixed(3);
          return;
        }
        // carried by its spot: if it is chasing the same spot as last frame, it first moves exactly as far as the
        // spot moved (scroll, pin, card motion), so fast scrolling can never leave it behind; then it eases the
        // remaining gap. A new spot is flown to with a little lag, so the tiles drift rather than march.
        if (s.key === best.key) {
          s.x += best.x - s.px;
          s.y += best.y - s.py;
        }
        s.key = best.key;
        s.px = best.x;
        s.py = best.y;
        const near = Math.hypot(best.x - s.x, best.y - s.y) < 60;
        const k = still ? 1 : near ? 0.35 : 0.12 + i * 0.012;
        const nx = s.x + (best.x - s.x) * k, ny = s.y + (best.y - s.y) * k;
        s.vx = nx - s.x;
        s.vy = ny - s.y;
        s.x = nx;
        s.y = ny;
        s.s += (best.w / BASE - s.s) * (still ? 1 : 0.08);
        s.o += ((best.ok ? 1 : 0) - s.o) * (best.ok ? 0.08 : 0.3); // nowhere to sit: fade out quickly, so it never lingers over other content
        const bob = still ? 0 : Math.sin(t * 1.1 + i * 1.7) * 6;
        const tilt = still ? 0 : Math.max(-14, Math.min(14, s.vx * 0.6 - s.vy * 0.25));
        // stay upright so each symbol reads; just a gentle sway, plus a lean when moving
        s.r = still ? 0 : Math.sin(t * 0.8 + i * 2.1) * 9;
        // sized for real (not scaled), so the glass and icon are always drawn sharp at the size they show at
        const size = Math.round(BASE * s.s / 2) * 2; // whole 2px steps, so a growing tile redraws less often
        // only touch the size when it really changes: resizing every frame would force a layout every frame
        if (el.dataset.size !== String(size)) {
          el.dataset.size = String(size);
          el.style.width = el.style.height = `${size}px`;
        }
        el.style.transform = `translate(${s.x - size / 2}px, ${s.y - size / 2 + bob}px) rotate(${s.r + tilt}deg)`;
        // a tile flying a long way (fast scroll past several sections) dims while it travels, so passing over text
        // reads as movement, not as a tile sitting in the wrong place
        const gap = Math.hypot(best.x - s.x, best.y - s.y);
        const travel = still ? 1 : Math.max(0.3, Math.min(1, 1 - (gap - 80) / 360));
        el.style.opacity = (s.o * travel).toFixed(3);
      });
    };
    frame();
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(every);
      io.disconnect();
    };
  }, [only]);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {list.map((slug, i) => (
        <div key={slug} ref={(el) => void (refs.current[i] = el)} data-tile={slug} className="group/tile absolute left-0 top-0" style={{ width: BASE, height: BASE, opacity: 0 }}>
          {/* the halo brightens and the tile lifts when the hero's word row points at this service (data-on) */}
          <span className="absolute inset-[-30%] rounded-full opacity-20 transition-opacity duration-700 group-data-[on]/tile:opacity-60" style={{ background: `radial-gradient(closest-side, ${HUE[slug]}, transparent)` }} />
          {/* dark backing travels with the tile, so it reads over bright photos */}
          <div className="relative h-full w-full rounded-[30%] bg-black/70 transition-transform duration-700 ease-out-expo group-data-[on]/tile:scale-110">
            {/* no backdrop blur on the moving tiles: re-blurring what's behind them every frame is the costliest
                thing on a phone, and their dark backing already does the job */}
            <ServiceTile slug={slug} glass={false} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Loose groups of four spots around a heading: absolute, fills its (relative) parent. */
const LAYOUTS: Record<string, [string, string][]> = {
  // [position classes, size classes] per service, in ORDER
  hero: [
    ["left-[8%] top-[16%] md:top-[22%]", "w-16 md:w-36"],
    ["right-[9%] top-[14%] md:top-[18%]", "w-14 md:w-32"],
    ["left-[14%] bottom-[12%] md:bottom-[16%]", "w-14 md:w-28"],
    ["right-[13%] bottom-[16%] md:bottom-[20%]", "w-16 md:w-40"],
  ],
  head: [
    ["left-[18%] top-[26%]", "w-14 md:w-20"],
    ["right-[17%] top-[30%]", "w-12 md:w-16"],
    ["left-[22%] bottom-[26%]", "w-12 md:w-16"],
    ["right-[20%] bottom-[24%]", "w-14 md:w-20"],
  ],
  // beside a heading: no room on phones, so the spots vanish there (tiles fade out while the heading reads)
  side: [
    ["right-[6%] top-[6%]", "max-md:hidden md:w-24"],
    ["right-[20%] top-[18%]", "max-md:hidden md:w-16"],
    ["right-[11%] top-[36%]", "max-md:hidden md:w-20"],
    ["right-[26%] top-[2%]", "max-md:hidden md:w-14"],
  ],
  close: [
    ["left-[8%] top-[6%] md:left-[12%] md:top-[24%]", "w-12 md:w-28"],
    ["right-[8%] top-[9%] md:right-[14%] md:top-[20%]", "w-11 md:w-24"],
    ["left-[12%] bottom-[5%] md:left-[20%] md:bottom-[18%]", "w-11 md:w-20"],
    ["right-[10%] bottom-[7%] md:right-[18%] md:bottom-[22%]", "w-12 md:w-28"],
  ],
};
/** Loose group of four spots (one per service). */
export function Cluster({ layout }: { layout: keyof typeof LAYOUTS }) {
  return (
    <div aria-hidden data-cluster className="pointer-events-none absolute inset-0">
      {ORDER.map((slug, i) => (
        <span key={slug} className={`absolute ${LAYOUTS[layout][i][0]}`}>
          <Dock slug={slug} className={LAYOUTS[layout][i][1]} />
        </span>
      ))}
    </div>
  );
}
