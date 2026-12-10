"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * Hero background, one canvas over the whole section:
 * a lit horizon pinned behind the showcase (measured from `anchor`), and a perspective
 * grid running toward the viewer with a lime line rolling forward.
 * Canvas 2D, capped at 2x DPR, stops drawing when off screen.
 */
export function TechField({ className = "", anchor, at = 0.3 }: { className?: string; anchor: React.RefObject<HTMLElement | null>; at?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const g = c.getContext("2d");
    if (!g) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, on = true, hz = 0;
    const LIME = "212,255,63";
    function draw(time: number) {
      g!.setTransform(dpr, 0, 0, dpr, 0, 0);
      g!.clearRect(0, 0, w, h);
      const cx = w / 2;
      const depth = h - hz;
      const yOf = (z: number) => hz + depth * ((1 / (z * 12 + 1) - 1 / 13) / (1 - 1 / 13));

      // horizon light, wide and soft, reaching up behind the showcase
      const sky = g!.createRadialGradient(cx, hz, 0, cx, hz, Math.max(w * 0.6, 700));
      sky.addColorStop(0, `rgba(${LIME},0.18)`);
      sky.addColorStop(0.3, `rgba(${LIME},0.06)`);
      sky.addColorStop(0.7, `rgba(${LIME},0.012)`);
      sky.addColorStop(1, `rgba(${LIME},0)`);
      g!.fillStyle = sky;
      g!.fillRect(0, 0, w, h);

      g!.lineWidth = 1;
      // lines converging on the vanishing point
      const N = 30;
      const spread = w * 2.6;
      for (let i = -N; i <= N; i++) {
        const u = i / N;
        const a = 0.24 * (1 - Math.abs(u)) ** 1.5;
        if (a < 0.01) continue;
        const grad = g!.createLinearGradient(0, hz, 0, h);
        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(0.3, `rgba(255,255,255,${a * 0.55})`);
        grad.addColorStop(1, `rgba(255,255,255,${a})`);
        g!.strokeStyle = grad;
        g!.beginPath();
        g!.moveTo(cx + u * spread * 0.02, hz);
        g!.lineTo(cx + u * spread * 0.5, h);
        g!.stroke();
      }

      // cross lines drifting toward the viewer
      const ROWS = 24;
      const drift = (time * 0.05) % 1;
      for (let r = 0; r < ROWS; r++) {
        const z = (r + 1 - drift) / ROWS;
        const y = yOf(z);
        const a = 0.22 * (1 - z) ** 1.4;
        const grad = g!.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(0.5, `rgba(255,255,255,${a})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        g!.strokeStyle = grad;
        g!.beginPath();
        g!.moveTo(0, y);
        g!.lineTo(w, y);
        g!.stroke();
      }

      // lime line rolling forward
      const t = (time * 0.18) % 1;
      if (t < 0.8 && !still) {
        const k = t / 0.8;
        const y = yOf(1 - k);
        const a = Math.sin(k * Math.PI) * 0.8;
        const grad = g!.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, `rgba(${LIME},0)`);
        grad.addColorStop(0.5, `rgba(${LIME},${a})`);
        grad.addColorStop(1, `rgba(${LIME},0)`);
        g!.strokeStyle = grad;
        g!.lineWidth = 1.5;
        g!.shadowColor = `rgba(${LIME},${a})`;
        g!.shadowBlur = 14;
        g!.beginPath();
        g!.moveTo(0, y);
        g!.lineTo(w, y);
        g!.stroke();
        g!.shadowBlur = 0;
      }

      // fog just under the horizon so the far grid melts away
      const fog = g!.createLinearGradient(0, hz, 0, hz + depth * 0.2);
      fog.addColorStop(0, "rgba(0,0,0,0.85)");
      fog.addColorStop(1, "rgba(0,0,0,0)");
      g!.fillStyle = fog;
      g!.fillRect(0, hz + 1, w, depth * 0.2);

      // horizon: a hairline with a brighter core
      const line = g!.createLinearGradient(0, 0, w, 0);
      line.addColorStop(0, `rgba(${LIME},0)`);
      line.addColorStop(0.3, `rgba(${LIME},0.35)`);
      line.addColorStop(0.5, `rgba(${LIME},0.9)`);
      line.addColorStop(0.7, `rgba(${LIME},0.35)`);
      line.addColorStop(1, `rgba(${LIME},0)`);
      g!.fillStyle = line;
      g!.fillRect(0, hz - 0.5, w, 1);
    }
    function frame(t: number) {
      draw(t / 1000);
      if (on && !document.hidden) raf = requestAnimationFrame(frame);
    }
    const size = () => {
      // phones and tablets get a lighter canvas: the grid is soft anyway
      dpr = Math.min(window.devicePixelRatio || 1, window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768 ? 1.25 : 2);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      const a = anchor.current;
      hz = a ? a.getBoundingClientRect().top - c.getBoundingClientRect().top + a.offsetHeight * at : h * 0.5;
      hz = Math.max(40, Math.min(h - 40, hz));
      if (still) draw(0);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);
    if (anchor.current) ro.observe(anchor.current);
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (on && !still) raf = requestAnimationFrame(frame);
    });
    io.observe(c);
    const vis = () => {
      cancelAnimationFrame(raf);
      if (document.hidden) return;
      if (on && !still) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", vis);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, [anchor, at]);
  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />;
}

/** The first three always lead; the rest follow. */
const SITES = [
  { k: "nicheme", name: "Niche Marketing", host: "nicheme.com", kind: "Custom build" },
  { k: "bikaneri", name: "Bikaneri Kitchen", host: "thebikanerikitchen.com", kind: "Shopify store" },
  { k: "kachori", name: "Kachori Story", host: "kachoristory.com", kind: "Custom build" },
  { k: "solethreads", name: "Solethreads", host: "solethreads.com", kind: "Shopify store" },
  { k: "rasayanam", name: "Rasayanam", host: "rasayanam.in", kind: "Shopify store" },
];
const RATE = 1.8; // recordings play faster than real time
const MAX_MS = 14000; // never sit on one site longer than this, even if a video stalls

/**
 * Hero showcase: a large browser with a phone in front of its right corner, both playing
 * recordings of the same live site being browsed (scrolling, hovers, the site's own animations).
 * When the desktop recording ends, a lime scan line wipes in the next site.
 * Tabs are clickable; the set leans slightly toward the pointer.
 * Only the playing site and the next one download; the rest wait.
 */
export function Showcase() {
  const [i, setI] = useState(0);
  // phones get a single big phone playing the phone recordings; nothing desktop-sized loads
  const [small, setSmall] = useState(false);
  // browsers that cannot play webm see the poster stills cycling instead
  const [stills, setStills] = useState(false);
  const tilt = useRef<HTMLDivElement>(null);
  const desk = useRef<(HTMLVideoElement | null)[]>([]);
  const phone = useRef<(HTMLVideoElement | null)[]>([]);
  const bar = useRef<HTMLSpanElement>(null);
  const next = () => setI((n) => (n + 1) % SITES.length);
  // the site being wiped away stays visible underneath until the wipe is done
  const [prev, setPrev] = useState(-1);
  const last = useRef(0);
  useEffect(() => {
    setPrev(last.current === i ? -1 : last.current);
    last.current = i;
  }, [i]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const set = () => setSmall(mq.matches);
    set();
    mq.addEventListener("change", set);
    setStills(!document.createElement("video").canPlayType('video/webm; codecs="vp8"'));
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    const nx = (i + 1) % SITES.length;
    const lead = small ? phone.current : desk.current;
    [desk.current, phone.current].forEach((list) =>
      list.forEach((v, n) => {
        if (!v) return;
        if (n === i && !stills) {
          v.preload = "auto";
          v.currentTime = 0;
          v.defaultPlaybackRate = v.playbackRate = RATE;
          v.play().catch(() => {});
        } else {
          v.pause();
          if (n === nx && !stills && v.preload !== "auto") {
            v.preload = "auto";
            v.load();
          }
        }
      }),
    );
    const id = setTimeout(next, stills ? 5000 : MAX_MS);
    // progress line under the active tab follows the recording
    let raf = 0;
    const t0 = performance.now();
    const tick = () => {
      const v = lead[i];
      const k = stills ? (performance.now() - t0) / 5000 : v && v.duration ? v.currentTime / v.duration : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, k)})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // a hidden tab does not need to keep decoding
    const vis = () => {
      const v = lead[i];
      if (!v || stills) return;
      if (document.hidden) v.pause();
      else v.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", vis);
    return () => {
      clearTimeout(id);
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [i, small, stills]);

  useEffect(() => {
    const el = tilt.current;
    // only a real mouse tilts the set; touch would make it jump about on every tap
    if (!el || small || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const move = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const loop = () => {
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      el.style.transform = `rotateX(${6 - cy * 2}deg) rotateY(${cx * 2.5}deg)`;
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    const wake = (e: PointerEvent) => {
      move(e);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", wake, { passive: true });
    return () => {
      window.removeEventListener("pointermove", wake);
      cancelAnimationFrame(raf);
    };
  }, [small]);

  const s = SITES[i];
  const layer = (n: number, delay = "") =>
    `absolute inset-0 ${n === i ? `z-10 animate-[scanIn_.7s_cubic-bezier(.7,0,.2,1)${delay}_both]` : n === prev ? "z-0" : "invisible z-0"}`;
  const tabs = (
    <div className={`flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none] ${small ? "snap-x justify-start px-1" : "ml-auto"}`} role="tablist" aria-label="Sites we built">
      {SITES.map((x, n) => (
        <button
          key={x.k}
          role="tab"
          aria-selected={n === i}
          onClick={() => setI(n)}
          className={`relative shrink-0 snap-start overflow-hidden rounded-md outline-none transition focus-visible:ring-2 focus-visible:ring-lime/70 ${small ? "rounded-full border px-4 py-2.5 text-[13px]" : "px-2.5 py-1 text-[12px] [@media(pointer:coarse)]:py-2"} ${n === i ? `bg-white/10 text-white ${small ? "border-white/25" : ""}` : `text-white/45 hover:text-white/80 ${small ? "border-white/10" : ""}`}`}
        >
          {x.name}
          {n === i && <span ref={bar} key={i} className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-lime" />}
        </button>
      ))}
    </div>
  );
  const phoneScreens = SITES.map((x, n) => (
    <div key={x.k} className={layer(n, "_.08s")}>
      {stills ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/images/poster-${x.k}-phone.jpg`} alt="" className="size-full object-cover object-top" />
      ) : (
        <video
          ref={(v) => {
            phone.current[n] = v;
          }}
          src={`/videos/site-${x.k}-phone.webm`}
          poster={`/images/poster-${x.k}-phone.jpg`}
          muted
          playsInline
          disablePictureInPicture
          loop={!small}
          preload={n === 0 ? "auto" : "none"}
          onEnded={() => small && n === i && next()}
          aria-label={small ? `${x.name}, a live site built by SMEmarket, being browsed on a phone` : undefined}
          aria-hidden={small ? undefined : true}
          className="size-full object-cover object-top"
        />
      )}
    </div>
  ));

  if (small)
    return (
      <div className="relative w-full text-left">
        <div className="relative mx-auto w-[min(62vw,250px)]">
          <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(212,255,63,.22),transparent)] blur-2xl" />
          <div className="rounded-[34px] border border-white/15 bg-[#0a0a0a] p-[7px] shadow-[0_50px_90px_-25px_rgba(0,0,0,1),0_0_60px_-20px_rgba(212,255,63,.25)]">
            <div className="relative aspect-[9/19.5] overflow-hidden rounded-[27px] bg-black">
              <span className="absolute left-1/2 top-2 z-20 h-4 w-[32%] -translate-x-1/2 rounded-full bg-black" />
              {phoneScreens}
              <span key={`l${i}`} aria-hidden className="pointer-events-none absolute inset-x-0 z-20 h-[2px] animate-[scanLine_.7s_cubic-bezier(.7,0,.2,1)_both] bg-lime shadow-[0_0_24px_4px_rgba(212,255,63,.55)]" />
            </div>
          </div>
        </div>
        <div className="-mx-5 mt-7 px-5">{tabs}</div>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[13px] text-white/50">
          <span>{s.kind}, live now</span>
          <a href={`https://${s.host}/`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 underline decoration-white/25 underline-offset-4">
            Visit {s.host} <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    );

  return (
    <div className="relative w-full text-left [perspective:2200px]">
      <div ref={tilt} className="relative origin-bottom [transform-style:preserve-3d]" style={{ transform: "rotateX(6deg)" }}>
        {/* browser */}
        <div className="relative overflow-hidden rounded-[16px] border border-white/12 bg-[#0c0c0c] shadow-[0_80px_160px_-50px_rgba(0,0,0,1),0_0_80px_-20px_rgba(212,255,63,.18)]">
          <div className="flex items-center gap-4 border-b border-white/8 bg-[#121212] px-4 py-3">
            <span className="flex gap-1.5">
              <i className="size-3 rounded-full bg-white/12" />
              <i className="size-3 rounded-full bg-white/12" />
              <i className="size-3 rounded-full bg-white/12" />
            </span>
            <div className="hidden min-w-0 truncate rounded-lg bg-black/60 px-3 py-1.5 font-mono text-[12px] text-white/55 md:block md:w-[300px] md:shrink-0">
              <span className="text-lime/80">https://</span>
              {s.host}
            </div>
            {tabs}
          </div>
          <div className="relative aspect-[16/9] overflow-hidden bg-black">
            {SITES.map((x, n) => (
              <div key={x.k} className={layer(n)}>
                {stills ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/images/poster-${x.k}.jpg`} alt={`${x.name}, a live site built by SMEmarket`} className="size-full object-cover object-top" />
                ) : (
                  <video
                    ref={(v) => {
                      desk.current[n] = v;
                    }}
                    src={`/videos/site-${x.k}.webm`}
                    poster={`/images/poster-${x.k}.jpg`}
                    muted
                    playsInline
                    disablePictureInPicture
                    preload={n === 0 ? "auto" : "none"}
                    onEnded={() => n === i && next()}
                    aria-label={`${x.name}, a live site built by SMEmarket, being browsed`}
                    className="size-full object-cover object-top"
                  />
                )}
              </div>
            ))}
            <span key={`l${i}`} aria-hidden className="pointer-events-none absolute inset-x-0 z-20 h-[2px] animate-[scanLine_.7s_cubic-bezier(.7,0,.2,1)_both] bg-lime shadow-[0_0_24px_4px_rgba(212,255,63,.55)]" />
          </div>
        </div>

        {/* phone, standing in front of the right corner */}
        <div className="absolute -bottom-12 -right-4 w-[19%] min-w-[96px] [transform:translateZ(80px)] md:-right-10">
          <div className="rounded-[28px] border border-white/15 bg-[#0a0a0a] p-[6px] shadow-[0_50px_90px_-25px_rgba(0,0,0,1)]">
            <div className="relative aspect-[9/19.5] overflow-hidden rounded-[22px] bg-black">
              <span className="absolute left-1/2 top-1.5 z-20 h-3.5 w-[34%] -translate-x-1/2 rounded-full bg-black" />
              {phoneScreens}
            </div>
          </div>
        </div>
      </div>

      {/* caption */}
      <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 pr-[22%] text-[13.5px] text-white/50">
        <span className="inline-flex items-center gap-2 text-white">
          <span className="size-1.5 animate-pulse rounded-full bg-lime" /> {s.name}
        </span>
        <span className="text-white/20">/</span>
        <span>{s.kind}, live now</span>
        <a href={`https://${s.host}/`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline decoration-white/25 underline-offset-4 transition hover:text-white hover:decoration-lime">
          Visit site <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
