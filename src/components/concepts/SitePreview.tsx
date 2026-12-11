"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * The redesigned homepage itself, drawn from the spec Grok wrote (server/preview.ts → design()): their real logo,
 * their own web fonts (served through /api/preview/:id/fN) and their brand colours, around one painted hero visual.
 * It is laid out at a real screen width (1440 desktop, 390 phone), scaled down into its frame, and drifts down the
 * page and back so the visitor sees the whole homepage. Not a working site: nothing in it is a link.
 */

export type FontFace = { family: string; src: string; weight: string; style: string };
export type Spec = {
  id: string;
  brand: string;
  domain: string;
  url: string;
  logo: string | null;
  logoOnDark: boolean;
  layout: "cinematic" | "split" | "stage";
  theme: { bg: string; surface: string; ink: string; accent: string };
  fonts: { display: string; body: string; displaySerif: boolean; google: string[]; faces: FontFace[] };
  nav: string[];
  navCta: string;
  eyebrow: string;
  headline: string;
  highlight: string;
  sub: string;
  primary: string;
  secondary: string;
  proof: string[];
  sectionLabel: string;
  sectionTitle: string;
  services: { title: string; line: string; image: string | null }[];
  closing: string;
  changes: string[];
  phone: string | null;
};

/* ───────────── colour ───────────── */

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lum = (h: string) => {
  const [r, g, b] = rgb(h).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
const alpha = (h: string, a: number) => `rgba(${rgb(h).map((c) => Math.round(c * 255)).join(",")},${a})`;

/** The spec's colours, made safe: readable text on every background, whatever Grok picked. */
function palette(t: Spec["theme"]) {
  const dark = lum(t.bg) < 0.25;
  // text stays near-neutral: a brand colour is for the accent, never for every paragraph
  const [r, g, b] = rgb(t.ink);
  const ink = contrast(t.ink, t.bg) >= 4.5 && Math.max(r, g, b) - Math.min(r, g, b) < 0.25 ? t.ink : dark ? "#f6f4ef" : "#141414";
  const onAccent = contrast("#ffffff", t.accent) >= contrast("#111111", t.accent) ? "#ffffff" : "#111111";
  // a light accent on a light page can't colour text: it marks it instead, like a highlighter
  const accentText = contrast(t.accent, t.bg) >= 2.4;
  // a black-and-white brand: the accent is the text colour, so highlighted words are underlined instead
  const sameAsInk = contrast(t.accent, ink) < 1.6;
  return { ...t, ink, dark, onAccent, accentText, sameAsInk, muted: alpha(ink, 0.68), line: alpha(ink, 0.12) };
}
type Pal = ReturnType<typeof palette>;

/* ───────────── fonts ───────────── */

const fam = (f: string, serif: boolean) => `"${f.replace(/"/g, "")}", ${serif ? 'ui-serif, Georgia, serif' : 'ui-sans-serif, system-ui, sans-serif'}`;

function Fonts({ d }: { d: Spec }) {
  const faces = d.fonts.faces
    .map((f, i) => `@font-face{font-family:"${f.family.replace(/["\\]/g, "")}";src:url(/api/preview/${encodeURIComponent(d.id)}/f${i});font-weight:${/^[0-9 a-z]+$/i.test(f.weight) ? f.weight : "400"};font-style:normal;font-display:swap}`)
    .join("");
  return (
    <>
      {d.fonts.google.map((g) => (
        // one link per family, so a name Google doesn't have can't break the others
        <link key={g} rel="stylesheet" href={`https://fonts.googleapis.com/css2?family=${encodeURIComponent(g).replace(/%20/g, "+")}:wght@400;500;600;700;800&display=swap`} />
      ))}
      {faces && <style>{faces}</style>}
    </>
  );
}

/* ───────────── pieces ───────────── */

function Logo({ d, p, onDark, h }: { d: Spec; p: Pal; onDark: boolean; h: number }) {
  const [broken, setBroken] = useState(false);
  const [square, setSquare] = useState(false); // a round or square mark needs more height than a wide wordmark
  if (!d.logo || broken)
    return <span style={{ fontFamily: fam(d.fonts.display, d.fonts.displaySerif), fontSize: h * 0.8, fontWeight: 700, letterSpacing: "-0.02em", color: onDark ? "#fff" : p.ink }}>{d.brand}</span>;
  // a logo drawn for the other kind of background is shown in one colour, white or black, so it always reads
  const filter = d.logoOnDark === onDark ? undefined : onDark ? "brightness(0) invert(1)" : "brightness(0)";
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={d.logo} alt={d.brand} onError={() => setBroken(true)} onLoad={(e) => setSquare(e.currentTarget.naturalWidth / Math.max(1, e.currentTarget.naturalHeight) < 1.8)} style={{ height: square ? h * 1.55 : h, width: "auto", maxWidth: h * 6, objectFit: "contain", filter }} />;
}

function Headline({ d, p, size, align = "left", color }: { d: Spec; p: Pal; size: number; align?: "left" | "center"; color?: string }) {
  const at = d.highlight ? d.headline.toLowerCase().indexOf(d.highlight.toLowerCase()) : -1;
  const parts = at < 0 ? [d.headline] : [d.headline.slice(0, at), d.headline.slice(at, at + d.highlight.length), d.headline.slice(at + d.highlight.length)];
  return (
    <h1 style={{ fontFamily: fam(d.fonts.display, d.fonts.displaySerif), fontSize: size, lineHeight: 1.02, letterSpacing: d.fonts.displaySerif ? "-0.015em" : "-0.03em", fontWeight: d.fonts.displaySerif ? 500 : 700, color: color || p.ink, textAlign: align, margin: 0, textWrap: "balance" }}>
      {parts.map((t, i) =>
        i === 1 ? (
          <span key={i} style={p.sameAsInk ? { textDecoration: "underline", textDecorationThickness: "0.07em", textUnderlineOffset: "0.14em" } : p.accentText ? { color: p.accent } : { background: p.accent, color: p.onAccent, padding: "0 .12em", borderRadius: ".08em", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>
            {t}
          </span>
        ) : (
          <span key={i}>{t}</span>
        ),
      )}
    </h1>
  );
}

function Eyebrow({ d, p, center }: { d: Spec; p: Pal; center?: boolean }) {
  if (!d.eyebrow) return null;
  return (
    <p style={{ display: "flex", alignItems: "center", justifyContent: center ? "center" : "flex-start", gap: 10, margin: 0, fontFamily: fam(d.fonts.body, false), fontSize: 13, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: p.accentText ? p.accent : p.ink }}>
      <span style={{ width: 22, height: 2, background: p.accent, borderRadius: 2 }} />
      {d.eyebrow}
    </p>
  );
}

function Buttons({ d, p, center, big = 17 }: { d: Spec; p: Pal; center?: boolean; big?: number }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: center ? "center" : "flex-start" }}>
      {d.primary && (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: `${big * 0.95}px ${big * 1.6}px`, borderRadius: 999, background: p.accent, color: p.onAccent, fontFamily: fam(d.fonts.body, false), fontWeight: 600, fontSize: big, boxShadow: `0 14px 30px -12px ${alpha(p.accent, 0.7)}` }}>
          {d.primary} <span aria-hidden>→</span>
        </span>
      )}
      {d.secondary && (
        <span style={{ display: "inline-flex", alignItems: "center", padding: `${big * 0.95}px ${big * 1.5}px`, borderRadius: 999, border: `1.5px solid ${alpha(p.ink, 0.25)}`, color: p.ink, fontFamily: fam(d.fonts.body, false), fontWeight: 500, fontSize: big }}>{d.secondary}</span>
      )}
    </div>
  );
}

function Proof({ d, p, center, size = 15 }: { d: Spec; p: Pal; center?: boolean; size?: number }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: `${size * 0.7}px ${size * 1.8}px`, justifyContent: center ? "center" : "flex-start" }}>
      {d.proof.map((t) => (
        <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: fam(d.fonts.body, false), fontSize: size, color: p.muted }}>
          <span style={{ display: "grid", placeItems: "center", width: size * 1.3, height: size * 1.3, borderRadius: 99, background: p.accent, color: p.onAccent, fontSize: size * 0.75, fontWeight: 800 }}>✓</span>
          {t}
        </span>
      ))}
    </div>
  );
}

function Header({ d, p, onDark, over, m }: { d: Spec; p: Pal; onDark: boolean; over?: boolean; m?: boolean }) {
  const color = onDark ? "#fff" : p.ink;
  return (
    <header style={{ position: over ? "absolute" : "relative", inset: over ? "0 0 auto 0" : undefined, zIndex: 3, display: "flex", alignItems: "center", gap: 40, padding: m ? "18px 20px" : "26px 64px" }}>
      <Logo d={d} p={p} onDark={onDark} h={m ? 26 : 36} />
      {m ? (
        <span style={{ marginLeft: "auto", display: "grid", gap: 5 }} aria-hidden>
          {[0, 1, 2].map((i) => <span key={i} style={{ width: 22, height: 2, background: color, borderRadius: 2 }} />)}
        </span>
      ) : (
        <>
          <nav style={{ display: "flex", gap: 34, marginLeft: "auto", fontFamily: fam(d.fonts.body, false), fontSize: 15, fontWeight: 500, color }}>
            {d.nav.map((n) => <span key={n}>{n}</span>)}
          </nav>
          {d.navCta && <span style={{ padding: "11px 22px", borderRadius: 999, background: onDark ? "#fff" : p.ink, color: onDark ? "#111" : p.bg, fontFamily: fam(d.fonts.body, false), fontSize: 14.5, fontWeight: 600 }}>{d.navCta}</span>}
        </>
      )}
    </header>
  );
}

const art = (d: Spec) => `/api/preview/${encodeURIComponent(d.id)}/art`;

/* ───────────── the heroes ───────────── */

function HeroDesktop({ d, p }: { d: Spec; p: Pal }) {
  const sub = (max: number, center?: boolean) => <p style={{ margin: 0, maxWidth: max, fontFamily: fam(d.fonts.body, false), fontSize: 20, lineHeight: 1.55, color: p.muted, textAlign: center ? "center" : "left" }}>{d.sub}</p>;

  if (d.layout === "cinematic")
    return (
      <section style={{ position: "relative", minHeight: 880, display: "flex", flexDirection: "column", overflow: "hidden", background: p.bg }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={art(d)} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "70% center" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, ${p.bg} 0%, ${alpha(p.bg, 0.92)} 30%, ${alpha(p.bg, 0.35)} 58%, ${alpha(p.bg, 0)} 75%)` }} />
        <div style={{ position: "absolute", inset: "auto 0 0 0", height: 160, background: `linear-gradient(0deg, ${alpha(p.bg, 0.85)}, ${alpha(p.bg, 0)})` }} />
        <Header d={d} p={p} onDark={p.dark} over />
        <div style={{ position: "relative", zIndex: 2, display: "grid", gap: 30, maxWidth: 660, padding: "210px 0 56px 64px" }}>
          <Eyebrow d={d} p={p} />
          <Headline d={d} p={p} size={86} />
          {sub(540)}
          <Buttons d={d} p={p} />
        </div>
        {/* in the flow, not pinned: a long headline pushes it down instead of running into it */}
        <div style={{ position: "relative", zIndex: 2, margin: "auto 64px 44px", display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `1px solid ${p.line}`, paddingTop: 24 }}>
          <Proof d={d} p={p} />
          {d.services[0] && <span style={{ fontFamily: fam(d.fonts.body, false), fontSize: 14, color: p.muted }}>Scroll to explore ↓</span>}
        </div>
      </section>
    );

  if (d.layout === "stage")
    return (
      <section style={{ background: p.bg, paddingBottom: 40 }}>
        <Header d={d} p={p} onDark={p.dark} />
        <div style={{ display: "grid", justifyItems: "center", gap: 26, maxWidth: 1040, margin: "0 auto", padding: "64px 40px 0" }}>
          <Eyebrow d={d} p={p} center />
          <Headline d={d} p={p} size={96} align="center" />
          {sub(680, true)}
          <Buttons d={d} p={p} center />
        </div>
        <div style={{ position: "relative", margin: "60px 64px 0" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={art(d)} alt="" style={{ display: "block", width: "100%", aspectRatio: "21 / 9", objectFit: "cover", borderRadius: 28 }} />
          <div style={{ position: "absolute", left: "50%", bottom: -30, transform: "translateX(-50%)", padding: "18px 30px", borderRadius: 999, background: p.surface, boxShadow: "0 20px 50px -20px rgba(0,0,0,.35)", whiteSpace: "nowrap" }}>
            <Proof d={d} p={p} />
          </div>
        </div>
      </section>
    );

  // split
  return (
    <section style={{ background: p.bg }}>
      <Header d={d} p={p} onDark={p.dark} />
      <div style={{ display: "grid", gridTemplateColumns: "1.05fr .95fr", gap: 64, alignItems: "center", padding: "36px 64px 72px" }}>
        <div style={{ display: "grid", gap: 28 }}>
          <Eyebrow d={d} p={p} />
          <Headline d={d} p={p} size={80} />
          {sub(560)}
          <Buttons d={d} p={p} />
          <div style={{ marginTop: 10 }}>
            <Proof d={d} p={p} />
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", inset: "8% -6% -4% 12%", borderRadius: 32, background: p.accent, opacity: 0.9 }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={art(d)} alt="" style={{ position: "relative", display: "block", width: "100%", height: 640, objectFit: "cover", borderRadius: 28 }} />
          {d.services[0] && (
            <div style={{ position: "absolute", left: -36, bottom: 48, display: "flex", alignItems: "center", gap: 14, padding: "14px 20px 14px 14px", borderRadius: 18, background: p.dark ? "#1c1c1c" : "#fff", boxShadow: "0 24px 50px -20px rgba(0,0,0,.35)" }}>
              <span style={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: 12, background: p.accent, color: p.onAccent, fontSize: 20 }}>★</span>
              <span style={{ display: "grid", gap: 2, fontFamily: fam(d.fonts.body, false) }}>
                <span style={{ fontSize: 12, letterSpacing: ".12em", textTransform: "uppercase", color: p.dark ? "#aaa" : "#777" }}>Featured</span>
                <span style={{ fontSize: 16, fontWeight: 600, color: p.dark ? "#fff" : "#111" }}>{d.services[0].title}</span>
              </span>
            </div>
          )}
        </div>
      </div>
      <Strip d={d} p={p} />
    </section>
  );
}

/** A band in their accent colour, running their promises and services along it. */
function Strip({ d, p, m }: { d: Spec; p: Pal; m?: boolean }) {
  const items = [...d.proof, ...d.services.map((s) => s.title)];
  return (
    <div style={{ overflow: "hidden", background: p.accent, color: p.onAccent, padding: m ? "14px 0" : "20px 0", whiteSpace: "nowrap", fontFamily: fam(d.fonts.display, d.fonts.displaySerif), fontSize: m ? 16 : 22, fontWeight: 600 }}>
      {[...items, ...items].map((t, i) => (
        <span key={i} style={{ margin: m ? "0 16px" : "0 28px" }}>
          {t} <span style={{ marginLeft: m ? 16 : 28, opacity: 0.6 }}>✦</span>
        </span>
      ))}
    </div>
  );
}

function HeroPhone({ d, p }: { d: Spec; p: Pal }) {
  const image =
    d.layout === "cinematic" ? (
      <div style={{ position: "relative", height: 300, margin: "0 0 -40px" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={art(d)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "72% center" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(0deg, ${p.bg} 4%, ${alpha(p.bg, 0)} 55%)` }} />
      </div>
    ) : (
      <div style={{ padding: "8px 20px 0" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={art(d)} alt="" style={{ display: "block", width: "100%", aspectRatio: d.layout === "split" ? "4 / 4.4" : "16 / 10", objectFit: "cover", borderRadius: 22 }} />
      </div>
    );
  return (
    <section style={{ background: p.bg }}>
      <Header d={d} p={p} onDark={p.dark} m />
      {d.layout === "cinematic" && image}
      <div style={{ position: "relative", display: "grid", gap: 18, padding: "20px 20px 28px" }}>
        <Eyebrow d={d} p={p} />
        <Headline d={d} p={p} size={44} />
        <p style={{ margin: 0, fontFamily: fam(d.fonts.body, false), fontSize: 16, lineHeight: 1.55, color: p.muted }}>{d.sub}</p>
        <Buttons d={d} p={p} big={15} />
      </div>
      {d.layout !== "cinematic" && image}
      <div style={{ padding: "24px 20px 30px" }}>
        <Proof d={d} p={p} size={13.5} />
      </div>
      <Strip d={d} p={p} m />
    </section>
  );
}

/* ───────────── the rest of the page ───────────── */

function Services({ d, p, m }: { d: Spec; p: Pal; m?: boolean }) {
  return (
    <section style={{ background: p.dark ? p.surface : p.surface, padding: m ? "56px 20px" : "110px 64px" }}>
      <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 24, marginBottom: m ? 28 : 48 }}>
        <div style={{ display: "grid", gap: 14 }}>
          <p style={{ margin: 0, fontFamily: fam(d.fonts.body, false), fontSize: m ? 12 : 13, fontWeight: 600, letterSpacing: ".16em", textTransform: "uppercase", color: p.accentText ? p.accent : p.muted }}>{d.sectionLabel}</p>
          <h2 style={{ margin: 0, maxWidth: 720, fontFamily: fam(d.fonts.display, d.fonts.displaySerif), fontSize: m ? 32 : 56, lineHeight: 1.05, letterSpacing: "-0.025em", fontWeight: d.fonts.displaySerif ? 500 : 700, color: p.ink }}>{d.sectionTitle}</h2>
        </div>
        {!m && d.primary && <span style={{ fontFamily: fam(d.fonts.body, false), fontSize: 16, fontWeight: 600, color: p.ink, borderBottom: `2px solid ${p.accent}`, paddingBottom: 4 }}>{d.primary} →</span>}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "repeat(3, 1fr)", gap: m ? 18 : 28 }}>
        {d.services.map((s, i) => (
          <div key={s.title} style={{ display: "grid", gap: 16 }}>
            <div style={{ position: "relative", overflow: "hidden", aspectRatio: m ? "16 / 11" : "4 / 4.4", borderRadius: m ? 18 : 22, background: p.bg }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.image || art(d)}
                alt=""
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: s.image && /\.png(\?|$)/i.test(s.image) ? "contain" : "cover",
                  padding: s.image && /\.png(\?|$)/i.test(s.image) ? "8%" : 0,
                  objectPosition: s.image ? "center" : `${[20, 55, 85][i]}% center`,
                }}
              />
              <span style={{ position: "absolute", top: 14, left: 14, padding: "6px 12px", borderRadius: 99, background: p.dark ? "rgba(0,0,0,.55)" : "rgba(255,255,255,.85)", color: p.dark ? "#fff" : "#111", fontFamily: fam(d.fonts.body, false), fontSize: 12, fontWeight: 600 }}>0{i + 1}</span>
            </div>
            <div style={{ display: "flex", alignItems: "start", justifyContent: "space-between", gap: 16 }}>
              <div style={{ display: "grid", gap: 6 }}>
                <h3 style={{ margin: 0, fontFamily: fam(d.fonts.display, d.fonts.displaySerif), fontSize: m ? 21 : 26, fontWeight: d.fonts.displaySerif ? 500 : 700, letterSpacing: "-0.01em", color: p.ink }}>{s.title}</h3>
                <p style={{ margin: 0, fontFamily: fam(d.fonts.body, false), fontSize: m ? 14.5 : 16, lineHeight: 1.5, color: p.muted }}>{s.line}</p>
              </div>
              <span style={{ flexShrink: 0, display: "grid", placeItems: "center", width: m ? 36 : 44, height: m ? 36 : 44, borderRadius: 99, background: p.accent, color: p.onAccent, fontSize: m ? 16 : 18 }}>→</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Closing({ d, p, m }: { d: Spec; p: Pal; m?: boolean }) {
  const dark = lum(p.accent) < 0.4;
  return (
    <section style={{ background: p.bg, padding: m ? "28px 20px 40px" : "72px 64px 80px" }}>
      <div style={{ display: "flex", flexDirection: m ? "column" : "row", alignItems: m ? "flex-start" : "center", justifyContent: "space-between", gap: m ? 22 : 40, padding: m ? "36px 24px" : "70px 72px", borderRadius: m ? 22 : 32, background: p.accent, color: p.onAccent }}>
        <h2 style={{ margin: 0, maxWidth: 760, fontFamily: fam(d.fonts.display, d.fonts.displaySerif), fontSize: m ? 32 : 60, lineHeight: 1.04, letterSpacing: "-0.025em", fontWeight: d.fonts.displaySerif ? 500 : 700 }}>{d.closing}</h2>
        <span style={{ flexShrink: 0, padding: m ? "14px 24px" : "20px 34px", borderRadius: 999, background: dark ? "#fff" : "#111", color: dark ? "#111" : "#fff", fontFamily: fam(d.fonts.body, false), fontSize: m ? 15 : 18, fontWeight: 600 }}>{d.primary} →</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: m ? 28 : 44, fontFamily: fam(d.fonts.body, false), fontSize: 14, color: p.muted }}>
        <Logo d={d} p={p} onDark={p.dark} h={m ? 22 : 28} />
        <span>{d.phone || d.domain}</span>
      </div>
    </section>
  );
}

/* ───────────── the frame: real width, scaled, drifting down the page ───────────── */

/** The homepage at a real screen width (1440 or 390), scaled into whatever box it is given, scrolling itself gently. */
export function SitePreview({ d, phone, aspect }: { d: Spec; phone?: boolean; aspect: number }) {
  const W = phone ? 390 : 1440;
  const H = Math.round(W / aspect); // the visible screen height at that width
  const box = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [travel, setTravel] = useState(0);
  const p = palette(d.theme);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, [W]);

  useEffect(() => {
    const el = page.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setTravel(Math.max(0, el.scrollHeight - H)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [H]);

  return (
    <div ref={box} className="group relative w-full overflow-hidden" style={{ aspectRatio: String(aspect), background: p.bg }}>
      <Fonts d={d} />
      <div style={{ width: W, transform: `scale(${scale})`, transformOrigin: "0 0", visibility: scale ? "visible" : "hidden" }}>
        <div
          ref={page}
          className="pv-drift group-hover:[animation-play-state:paused]"
          style={{ width: W, fontFamily: fam(d.fonts.body, false), color: p.ink, ["--pv-end" as string]: `${-travel}px`, animationDuration: `${Math.max(14, travel / 70)}s` }}
        >
          {phone ? <HeroPhone d={d} p={p} /> : <HeroDesktop d={d} p={p} />}
          <Services d={d} p={p} m={phone} />
          <Closing d={d} p={p} m={phone} />
        </div>
      </div>
      <style>{`@keyframes pvDrift{0%,16%{transform:translateY(0)}58%,70%{transform:translateY(var(--pv-end))}100%{transform:translateY(0)}}.pv-drift{animation:pvDrift 20s cubic-bezier(.65,0,.35,1) 1.2s infinite}@media (prefers-reduced-motion:reduce){.pv-drift{animation:none}}`}</style>
    </div>
  );
}
