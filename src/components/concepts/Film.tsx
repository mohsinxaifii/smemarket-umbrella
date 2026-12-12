"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowRight, CalendarRange, Clapperboard, Globe, Instagram, Send, Check, Clock3, Images, Mic, Smile, UserRound, Layers, MapPinOff, Play, RefreshCcw, Volume2, VolumeX, X } from "lucide-react";
import { SplitHeading } from "@/components/ui/Reveal";
import { getLenis, scrollToId } from "@/components/layout/SmoothScroll";
import { PLAY_FILM } from "./film-events";

/**
 * AI Video Studio · one film carries the page:
 * the promise over a loop of the film (hero) → the film itself (always muted) and its stills → what we make, in every frame shape
 * → why it looks real → the tools behind it → how it works → the brief form and questions (page.tsx).
 */

const FILM = { src: "/videos/film-bikaneri.mp4", poster: "/images/film-loop-poster.jpg", length: "2:12" };
const toBrief = () => scrollToId("brief");

/** A video that only plays while it's on screen (and never for people who asked for less motion). */
function Loop({ src, poster, className }: { src: string; poster: string; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline disablePictureInPicture preload="metadata" aria-hidden className={className} />;
}

export { FilmCurtain } from "./FilmCurtain";

/* ───────────────────────── the offer: a free storyboard ───────────────────────── */

/** Sends them to the brief form with their site filled in (the form listens for this). */
export function claimStoryboard(site = "") {
  window.dispatchEvent(new CustomEvent("smem:prefill-marketing", { detail: { site: site.trim() } }));
  toBrief();
}

/** What the placeholder types out, one after another, so it's clear either a website or an Instagram works. */
const TYPED = ["yourbrand.com", "@yourbrand", "yourbrand.ae", "instagram.com/yourbrand"];

/** Types each example out, holds it, erases it, then the next. Still for people who asked for less motion. */
function useTypedPlaceholder(active: boolean) {
  const [text, setText] = useState("yourbrand.com or @instagram");
  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0, len = 0, deleting = false, timer = 0;
    const step = () => {
      const w = TYPED[word];
      if (!deleting) {
        len++;
        setText(w.slice(0, len));
        if (len === w.length) {
          deleting = true;
          timer = window.setTimeout(step, 1600);
          return;
        }
        timer = window.setTimeout(step, 85 + Math.random() * 60);
      } else {
        len--;
        setText(w.slice(0, len));
        if (len === 0) {
          deleting = false;
          word = (word + 1) % TYPED.length;
          timer = window.setTimeout(step, 350);
          return;
        }
        timer = window.setTimeout(step, 40);
      }
    };
    timer = window.setTimeout(step, 1200);
    return () => window.clearTimeout(timer);
  }, [active]);
  return text;
}

/** One field and one button: their website or Instagram, then "Get my free storyboard". */
export function StoryBar({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  const [v, setV] = useState("");
  const placeholder = useTypedPlaceholder(v === "");
  const ring = dark ? "ring-black" : "ring-white";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        claimStoryboard(v);
      }}
      className={`flex w-full max-w-[600px] flex-col gap-2 rounded-[22px] p-2 sm:flex-row sm:items-center sm:rounded-full sm:p-1.5 sm:pl-4 ${dark ? "bg-black" : "bg-white"} ${className}`}
    >
      <label className="flex min-w-0 flex-1 items-center gap-3 px-3 sm:px-0">
        {/* a website or an Instagram: both marks, overlapping */}
        <span aria-hidden className="flex shrink-0 items-center">
          <span className={`grid size-7 place-items-center rounded-full bg-[#2563eb] text-white ring-2 ${ring}`}>
            <Globe className="size-4" />
          </span>
          <span className={`-ml-2 grid size-7 place-items-center rounded-[9px] bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] text-white ring-2 ${ring}`}>
            <Instagram className="size-4" />
          </span>
        </span>
        <input
          value={v}
          onChange={(e) => setV(e.target.value)}
          inputMode="url"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          aria-label="Your website or Instagram"
          placeholder={placeholder}
          className={`pop-field h-12 min-w-0 flex-1 bg-transparent text-[16px] outline-none ${dark ? "text-white placeholder:text-white/35" : "text-black placeholder:text-black/35"}`}
        />
      </label>
      <button type="submit" className={`group inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[15.5px] font-semibold transition sm:h-[52px] ${dark ? "bg-lime text-black hover:bg-white" : "bg-black text-lime hover:bg-[#1a1a1a]"}`}>
        Get my free storyboard <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}

function Ticks({ dark = true, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] sm:text-[14px] ${dark ? "text-white/60" : "text-black/65"} ${className}`}>
      {["Free, no obligation", "Script, key shots and look", "Reply within one business day"].map((t) => (
        <span key={t} className="inline-flex items-center gap-1.5">
          <Check className={`size-4 ${dark ? "text-lime" : "text-black"}`} strokeWidth={3} /> {t}
        </span>
      ))}
    </p>
  );
}

/* ───────────────────────── 1 · the promise ───────────────────────── */

/** The hero's film: the wide cut on bigger screens, a vertical reel on phones. */
function HeroFilm() {
  const [phone, setPhone] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const set = () => setPhone(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  if (phone === null) return null;
  return phone ? (
    <Loop key="p" src="/videos/film-hero-phone.mp4" poster="/images/film-hero-phone.jpg" className="absolute inset-0 size-full object-cover" />
  ) : (
    <Loop key="d" src="/videos/film-loop.mp4" poster="/images/film-loop-poster.jpg" className="absolute inset-0 size-full object-cover" />
  );
}

/** A tiny clapperboard perched on the field, snapping shut every few seconds. Placed absolutely, so it never moves the layout. */
function Clapper({ className = "" }: { className?: string }) {
  const stripes = "repeating-linear-gradient(-60deg,#f4f1ea 0 5px,#111 5px 10px)";
  return (
    <span aria-hidden className={`pointer-events-none absolute block w-11 drop-shadow-[0_8px_14px_rgba(0,0,0,.6)] sm:w-12 ${className}`}>
      <span className="block h-[9px] origin-bottom-left rounded-t-[3px] ring-1 ring-black/40 motion-safe:animate-[clap_2.8s_ease-in-out_infinite]" style={{ background: stripes }} />
      <span className="mt-px block h-[9px] ring-1 ring-black/40" style={{ background: stripes, backgroundPosition: "5px 0" }} />
      <span className="block h-[22px] rounded-b-[4px] bg-[#111] ring-1 ring-white/25 sm:h-6">
        <span className="mx-1.5 block translate-y-[6px] border-t border-white/25" />
        <span className="mx-1.5 mt-[5px] block translate-y-[6px] border-t border-white/25" />
      </span>
    </span>
  );
}

/** A tiny film reel, always turning. */
function Reel({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 40" className={`pointer-events-none absolute drop-shadow-[0_6px_10px_rgba(0,0,0,.6)] motion-safe:animate-[spin_4s_linear_infinite] ${className}`}>
      <circle cx="20" cy="20" r="19" fill="#111" stroke="rgba(255,255,255,.35)" strokeWidth="1.5" />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={(20 + 10 * Math.cos((a * Math.PI) / 180)).toFixed(2)} cy={(20 + 10 * Math.sin((a * Math.PI) / 180)).toFixed(2)} r="4.6" fill="#d4ff3f" />
      ))}
      <circle cx="20" cy="20" r="3" fill="#d4ff3f" />
    </svg>
  );
}

/** A tiny pencil sketching a line, over and over: the storyboard being drawn. */
function Sketch({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`pointer-events-none relative inline-block h-5 w-16 align-middle ${className}`}>
      <span className="absolute bottom-1 left-0 h-[2px] w-full origin-left rounded-full bg-lime/70 motion-safe:animate-[sketchLine_2.6s_ease-in-out_infinite]" />
      <span className="absolute bottom-1 left-0 motion-safe:animate-[sketchPen_2.6s_ease-in-out_infinite]">
        <svg viewBox="0 0 24 24" className="size-4 -translate-x-[2px] translate-y-[2px] text-white" fill="currentColor">
          <path d="M3 21l1.5-5L16 4.5a2.1 2.1 0 013 3L7.5 19 3 21z" />
        </svg>
      </span>
    </span>
  );
}

/** Small round marks that say each step at a glance. */
const Mark = ({ c, children }: { c: string; children: React.ReactNode }) => (
  <span className={`grid size-6 place-items-center rounded-full text-white ring-2 ring-[#151515] sm:size-7 [&>svg]:size-3.5 sm:[&>svg]:size-4 ${c}`}>{children}</span>
);
const IG = "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]";

const HERO_STEPS = [
  {
    t: "Share your website or Instagram",
    d: "Paste the link above.",
    marks: [<Mark key="w" c="bg-[#2563eb]"><Globe /></Mark>, <Mark key="i" c={IG}><Instagram /></Mark>],
  },
  {
    t: "Approve your free moodboard",
    d: "We send the script, shots and look.",
    marks: [<Mark key="m" c="bg-[#7c5cff]"><Images /></Mark>, <Mark key="c" c="bg-lime !text-black"><Check strokeWidth={3} /></Mark>],
  },
  {
    t: "Get your finished film",
    d: "We make the complete video and deliver it.",
    marks: [<Mark key="f" c="bg-[#ff5a36]"><Clapperboard /></Mark>, <Mark key="s" c="bg-white !text-black"><Send /></Mark>],
  },
];

export function FilmHero() {
  return (
    <section className="relative isolate flex min-h-[86svh] items-center overflow-hidden bg-black pb-12 pt-28 sm:min-h-[92svh] sm:pb-16 sm:pt-32">
      {/* the film, edge to edge, with a veil where the words sit */}
      <div aria-hidden className="stage-film absolute inset-0 -z-10">
        <HeroFilm />
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_50%_58%,rgba(0,0,0,.72),rgba(0,0,0,.25)_80%)]" />
        <span className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black to-transparent" />
        <span className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/70 to-transparent" />
      </div>

      <div className="container-x w-full">
        <div className="stage-copy mx-auto flex max-w-[900px] flex-col items-center text-center">
          <h1 className="display text-[clamp(3rem,6.6vw,6.8rem)] leading-[0.9] tracking-[-0.06em] text-white [text-shadow:0_6px_50px_rgba(0,0,0,.55)]">
            <span className="font-medium">Video ads</span> <span className="font-extralight text-white/85">for your brand,</span> <span className="font-normal">made with</span> <em className="accent text-lime">AI.</em>
          </h1>
          <p className="mt-6 max-w-[40ch] text-[18px] font-light leading-snug text-white/75 md:text-[22px]">
            Brand films, product ads and reels. <span className="whitespace-nowrap font-normal text-white">No shoot needed.</span>
          </p>
          <div className="mt-9 flex w-full flex-col items-center">
            <div className="relative w-full max-w-[600px]">
              <StoryBar className="shadow-[0_30px_80px_-24px_rgba(212,255,63,.45)] ring-4 ring-white/10" />
              <Clapper className="-top-7 right-3 rotate-12 md:-right-5 md:-top-8" />
            </div>
          </div>
          <ol className="mt-8 grid w-full max-w-[720px] grid-cols-3 gap-3 text-center sm:mt-10 sm:text-left sm:gap-3">
            {HERO_STEPS.map((s, i) => (
              <li key={s.t} className="sm:rounded-2xl sm:bg-black/45 sm:p-4 sm:ring-1 sm:ring-white/15 sm:backdrop-blur-md">
                <span className="flex items-center justify-center sm:justify-between">
                  <span className="hidden font-mono text-[12px] font-medium text-lime sm:inline">0{i + 1}</span>
                  <span className="flex [&>*+*]:-ml-1.5">{s.marks}</span>
                </span>
                <p className="mt-2 text-[13px] font-medium leading-tight text-white/90 sm:mt-3 sm:text-[16.5px] sm:text-white">{s.t}</p>
                <p className="mt-1 hidden text-[13.5px] font-light leading-snug text-white/65 sm:block">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 2 · the film ───────────────────────── */

const SHOWCASE_POINTS = [
  "Every shot made with AI: no camera, crew or location",
  "Directed, edited and colour-graded by our studio",
  "Cut to size for your website, ads and social media",
];

/** Films start muted; this pill turns the sound on (and off again). */
function SoundButton({ vid, className = "" }: { vid: React.RefObject<HTMLVideoElement | null>; className?: string }) {
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    const on = () => setMuted(v.muted);
    v.addEventListener("volumechange", on);
    return () => v.removeEventListener("volumechange", on);
  }, [vid]);
  return (
    <button
      type="button"
      onClick={() => {
        const v = vid.current;
        if (!v) return;
        v.muted = !v.muted;
        if (!v.muted && v.volume === 0) v.volume = 1;
        v.play().catch(() => {});
      }}
      className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold backdrop-blur-md transition ${muted ? "bg-lime text-black hover:bg-white" : "bg-black/60 text-white ring-1 ring-white/20 hover:bg-black/80"} ${className}`}
    >
      {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
      {muted ? "Tap for sound" : "Mute"}
    </button>
  );
}

export function FilmShowcase() {
  const [playing, setPlaying] = useState(false);
  const vid = useRef<HTMLVideoElement>(null);

  // "Watch the film" anywhere on the page: come here and play it (muted: no sound anywhere on this page)
  useEffect(() => {
    const on = () => {
      scrollToId("film");
      setPlaying(true);
    };
    window.addEventListener(PLAY_FILM, on);
    return () => window.removeEventListener(PLAY_FILM, on);
  }, []);
  useEffect(() => {
    if (playing) vid.current?.play().catch(() => {});
  }, [playing]);

  return (
    <section id="film" className="scroll-mt-16 bg-paper-2 py-14 sm:py-20 md:py-24">
      {/* phones and tablets: heading, then the film, then the points; desktop: words left, film right */}
      <div className="container-x grid gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0">
        <div className="lg:col-span-5 lg:row-start-1 lg:self-end">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-lime">Brand films</p>
          <SplitHeading className="display mt-3 text-[clamp(2.3rem,4.4vw,4.4rem)] font-semibold leading-[0.95]">
            Films like this, <em className="accent text-lime">for your brand.</em>
          </SplitHeading>
        </div>
        <div className="lg:col-span-5 lg:row-start-2">
          <ul className="space-y-2.5 sm:space-y-3 lg:mt-6">
            {SHOWCASE_POINTS.map((t) => (
              <li key={t} className="flex gap-3 text-[15px] leading-snug text-white/85 sm:text-[17px]">
                <Check className="mt-0.5 size-5 shrink-0 text-lime" strokeWidth={3} /> {t}
              </li>
            ))}
          </ul>
          <span className="relative mt-7 inline-block sm:mt-8">
            <button onClick={() => claimStoryboard()} className="group inline-flex h-12 items-center gap-2 rounded-full bg-lime px-6 text-[15.5px] font-semibold text-black transition hover:bg-white">
              Get my free storyboard <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <Reel className="-right-2 -top-3 size-8" />
          </span>
        </div>

        <div className="max-lg:order-1 max-lg:row-start-2 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div className="overflow-hidden rounded-[18px] bg-[#1b1b1b] p-[5px] shadow-[0_50px_100px_-40px_rgba(0,0,0,1)] ring-1 ring-white/10">
            <div className="relative aspect-video overflow-hidden rounded-[13px] bg-black">
              {playing ? (
                <>
                  <video ref={vid} src={FILM.src} poster={FILM.poster} controls muted playsInline autoPlay className="absolute inset-0 size-full bg-black object-contain" />
                  <SoundButton vid={vid} className="absolute right-3 top-3 sm:right-4 sm:top-4" />
                </>
              ) : (
                <button onClick={() => setPlaying(true)} aria-label={`Play the brand film, ${FILM.length}`} className="group absolute inset-0 block">
                  <Image src={FILM.poster} alt="A brand film made with AI" fill quality={90} sizes="(min-width:1024px) 60vw, 96vw" className="object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-[1.03]" />
                  <span className="absolute inset-0 bg-black/20 transition group-hover:bg-black/10" />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid size-16 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:scale-110 sm:size-20">
                      <Play className="ml-1 size-6 fill-current sm:size-7" />
                    </span>
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-black/60 px-3.5 py-2 text-[13px] font-medium text-white backdrop-blur-md sm:bottom-4 sm:left-4">
                    <Play className="size-3.5 fill-current" /> A brand film we made · {FILM.length}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 2a · the rest of the campaign ───────────────────────── */

/** Four more films for the same brand, each in its own frame shape: previews loop, a tap plays the whole film. All muted. */
const CAMPAIGN = [
  { k: "product", t: "Product film", ratio: "4:3", w: 4 / 3, len: "0:35", line: "For ads and your website" },
  { k: "teaser", t: "Launch teaser", ratio: "9:16", w: 9 / 16, len: "0:30", line: "For Instagram and TikTok" },
  { k: "heritage", t: "Story film", ratio: "4:3", w: 4 / 3, len: "0:37", line: "For YouTube and launches" },
  { k: "salt", t: "Occasion reel", ratio: "9:16", w: 9 / 16, len: "1:03", line: "For festivals and national days" },
];
type Clip = (typeof CAMPAIGN)[number];

function Player({ clip, onClose }: { clip: Clip; onClose: () => void }) {
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    getLenis()?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = prev;
      getLenis()?.start();
    };
  }, [onClose]);
  return createPortal(
    <div data-lenis-prevent role="dialog" aria-modal="true" aria-label={clip.t} onClick={onClose} className="fixed inset-0 z-[90] grid place-items-center bg-black/90 p-3 backdrop-blur-md animate-[pageIn_.35s_ease-out] sm:p-8">
      <div onClick={(e) => e.stopPropagation()} className="flex max-h-full flex-col items-center gap-3">
        <video
          ref={vid}
          src={`/videos/film-${clip.k}.mp4`}
          poster={`/images/film-${clip.k}-poster.jpg`}
          controls
          muted
          autoPlay
          playsInline
          className="max-h-[calc(100svh-7rem)] w-auto max-w-full rounded-xl bg-black shadow-[0_40px_120px_-30px_rgba(0,0,0,1)]"
          style={{ aspectRatio: clip.w }}
        />
        <div className="flex items-center gap-4">
          <p className="text-[14px] text-white/60">
            <span className="text-white">{clip.t}</span> · {clip.ratio}
          </p>
          <SoundButton vid={vid} />
        </div>
      </div>
      <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white/20 sm:right-6 sm:top-6">
        <X className="size-5" />
      </button>
    </div>,
    document.body,
  );
}

export function FilmCampaign() {
  const [open, setOpen] = useState<Clip | null>(null);
  const close = useCallback(() => setOpen(null), []);
  return (
    <section id="campaign" className="scroll-mt-16 bg-paper-2 pb-16 sm:pb-24 md:pb-28">
      <div className="container-x">
        <div className="grid gap-4 border-t border-white/10 pt-12 sm:gap-8 sm:pt-16 lg:grid-cols-12 lg:items-end">
          <h3 className="display text-[clamp(2.2rem,4.4vw,4.4rem)] font-semibold leading-[0.95] lg:col-span-7">
            One idea. <em className="accent text-lime">Every format.</em>
          </h3>
          <p className="text-[16px] leading-relaxed text-white/70 sm:text-[18px] lg:col-span-5">
            From one storyboard we make your brand film, product films, teasers and reels, <span className="text-white">each cut to size for where it runs.</span> Tap any to watch.
          </p>
        </div>

        {/* frames keep their real shape: equal height in a row on desktop, a swipeable strip on phones */}
        <div
          className="-mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mt-12 lg:mx-0 lg:grid lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
          style={{ gridTemplateColumns: CAMPAIGN.map((c) => `${c.w}fr`).join(" ") }}
        >
          {CAMPAIGN.map((c) => (
            <button
              key={c.k}
              onClick={() => setOpen(c)}
              aria-label={`Play the ${c.t.toLowerCase()}, ${c.len}`}
              className="group relative h-[260px] shrink-0 snap-center overflow-hidden rounded-2xl bg-black text-left ring-1 ring-white/10 sm:h-[460px] lg:h-auto"
              style={{ aspectRatio: c.w }}
            >
              <Loop src={`/videos/film-${c.k}-loop.mp4`} poster={`/images/film-${c.k}-poster.jpg`} className="absolute inset-0 size-full object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-[1.04]" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-white backdrop-blur-md">{c.ratio}</span>
              <span className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:scale-110">
                <Play className="ml-0.5 size-4 fill-current" />
              </span>
              <span className="absolute inset-x-3 bottom-3 block sm:inset-x-4 sm:bottom-4">
                <span className="block text-[15px] font-semibold text-white sm:text-[16px]">{c.t}</span>
                <span className="mt-0.5 block text-[13px] text-white/65">{c.line}</span>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-medium text-white/55">
                  <Play className="size-3 fill-current" /> {c.len}
                </span>
              </span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-[14px] text-white/45 lg:hidden">Swipe for more</p>
      </div>
      {open && <Player clip={open} onClose={close} />}
    </section>
  );
}

/* ───────────────────────── 2b · what the free storyboard looks like ───────────────────────── */

const BOARD = [
  { k: "sb-sand", sc: "Extreme close-up", shot: "Sand ripples in low sun. Slow push-in.", vo: "Every land leaves a language behind." },
  { k: "sb-desert", sc: "Wide", shot: "Seeds scattered over the dunes.", vo: "A cuisine learnt them all." },
  { k: "sb-dough", sc: "Close-up", shot: "Hands and dough by firelight.", vo: "Time makes taste." },
  { k: "sb-gold", sc: "Top shot", shot: "The finished product, held out to camera.", vo: "A taste made of gold." },
];
const MOODS = [
  { k: "beads", n: "Detail", r: "-rotate-2" },
  { k: "mask", n: "Faces", r: "rotate-1" },
  { k: "corridor", n: "Light", r: "-rotate-1" },
  { k: "fire", n: "Warmth", r: "rotate-2" },
  { k: "turban", n: "Colour", r: "-rotate-[1.5deg]" },
  { k: "strings", n: "Craft", r: "rotate-1" },
];
const PALETTE = ["#1f120b", "#6b2e14", "#b5652a", "#d9a55a", "#eadfc8"];

/** A strip of masking tape holding a frame to the board. */
const Tape = ({ className = "" }: { className?: string }) => <span aria-hidden className={`absolute z-10 h-5 w-16 bg-[#efe2b4]/85 shadow-sm ${className}`} />;

export function Storyboard() {
  return (
    <section id="storyboard" className="scroll-mt-16 bg-paper py-16 sm:py-24 md:py-28">
      <div className="container-x">
        <div className="grid gap-4 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-lime">Free storyboard</p>
            <SplitHeading className="display mt-3 text-[clamp(2.4rem,5vw,5rem)] font-semibold leading-[0.93]">
              See your film <em className="accent text-lime">before you pay.</em>
            </SplitHeading>
          </div>
          <p className="text-[16px] leading-relaxed text-white/70 sm:text-[18px] lg:col-span-5">
            <span className="text-white">The script, every key shot, the look and the mood of your film.</span> You approve it, then we make it. Here&apos;s a board we made.
          </p>
        </div>

        {/* a real moodboard: frames taped to a board, shots with their lines, palette, camera and sound notes */}
        <div className="mt-8 rounded-[24px] bg-[#e9e3d6] p-3 text-black shadow-[0_50px_100px_-50px_rgba(0,0,0,1)] [background-image:radial-gradient(rgba(0,0,0,.09)_1px,transparent_1px)] [background-size:18px_18px] sm:mt-14 sm:rounded-[30px] sm:p-5">
          <div className="grid grid-cols-2 items-start gap-3 lg:grid-cols-12 lg:grid-rows-[repeat(15,58px)] lg:items-stretch lg:gap-4">
            {/* the cover note */}
            <div className="col-span-2 flex flex-col justify-between rounded-2xl bg-[#fbf8f1] p-4 shadow-md sm:p-5 lg:col-span-3 lg:row-span-5">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-black/45">Storyboard · Draft 01</p>
                <p className="display mt-3 text-[30px] font-semibold leading-[0.95] sm:text-[36px]">Brand film</p>
                <p className="mt-1 text-[14px] text-black/55">{FILM.length} · 16:9 · plus 9:16 cut-downs</p>
              </div>
              <dl className="mt-5 hidden grid-cols-2 gap-x-3 gap-y-2.5 text-[13px] sm:grid">
                {[["Mood", "Warm, earthy, slow"], ["Story", "Land to table"], ["Shots", "24 key frames"], ["Voice", "English, Arabic"]].map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-black/40">{k}</dt>
                    <dd className="font-medium leading-tight">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* the key frame */}
            <figure className="relative col-span-2 lg:col-span-6 lg:row-span-5">
              <Tape className="-top-2 left-8 -rotate-6" />
              <Tape className="-top-2 right-8 rotate-6" />
              <div className="relative aspect-video overflow-hidden rounded-xl bg-black shadow-lg lg:aspect-auto lg:h-full">
                <Image src="/images/film-door.jpg" alt="The key frame of a brand film" fill sizes="(min-width:1024px) 50vw, 92vw" className="object-cover" />
                <span className="absolute bottom-2.5 left-2.5 rounded-md bg-black/65 px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-white">Key frame</span>
              </div>
            </figure>

            {/* palette */}
            <div className="col-span-2 rounded-2xl bg-[#fbf8f1] p-4 shadow-md lg:col-span-3 lg:row-span-2">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-black/45">Palette · firelight and sand</p>
              <div className="mt-3 flex h-12 overflow-hidden rounded-lg lg:h-[60px]">
                {PALETTE.map((c) => (
                  <span key={c} className="flex-1" style={{ background: c }} />
                ))}
              </div>
            </div>

            {/* first mood frame */}
            <figure className="relative hidden rotate-2 rounded-md bg-white p-2 pb-8 shadow-lg lg:col-span-3 lg:row-span-3 lg:block">
              <Tape className="-top-2 left-1/2 -translate-x-1/2 -rotate-3" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-black lg:aspect-auto lg:h-full">
                <Image src="/images/film-seeds.jpg" alt="" fill sizes="(min-width:1024px) 22vw, 46vw" className="object-cover" />
              </div>
              <figcaption className="accent absolute inset-x-0 bottom-1.5 text-center text-[17px]">Texture</figcaption>
            </figure>

            {/* the shots, with their lines */}
            {BOARD.map((b, i) => (
              <figure key={b.k} className="flex flex-col rounded-2xl bg-[#fbf8f1] p-2 shadow-md lg:col-span-3 lg:row-span-4">
                <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
                  <Image src={`/images/film-${b.k}.jpg`} alt="" fill sizes="(min-width:1024px) 22vw, 46vw" className="object-cover" />
                  <span className="absolute left-2 top-2 rounded-md bg-black/70 px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-white">SC {String(i + 1).padStart(2, "0")}</span>
                </div>
                <figcaption className="flex flex-1 flex-col px-1.5 pb-1 pt-2.5">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-black/45">{b.sc}</span>
                  <span className="mt-1 hidden text-[13px] leading-snug text-black/70 sm:block sm:text-[14px]">{b.shot}</span>
                  <span className="mt-auto pt-1.5 text-[13.5px] italic leading-snug sm:pt-2 sm:text-[15.5px]">VO: &ldquo;{b.vo}&rdquo;</span>
                </figcaption>
              </figure>
            ))}

            {/* mood frames */}
            {MOODS.map((m) => (
              <figure key={m.k} className={`relative ${m.r} rounded-md bg-white p-1.5 pb-7 shadow-lg lg:col-span-2 lg:row-span-3 hidden lg:block`}>
                <div className="relative aspect-square overflow-hidden rounded-sm bg-black lg:aspect-auto lg:h-full">
                  <Image src={`/images/film-${m.k}.jpg`} alt="" fill sizes="(min-width:1024px) 15vw, 46vw" className="object-cover" />
                </div>
                <figcaption className="accent absolute inset-x-0 bottom-1 text-center text-[16px]">{m.n}</figcaption>
              </figure>
            ))}

            {/* camera, sound and the next step */}
            <div className="col-span-2 hidden rounded-2xl bg-[#111] p-5 text-white shadow-md lg:col-span-4 lg:row-span-3 lg:block">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/45">Camera</p>
              <ul className="mt-3 flex flex-wrap gap-1.5 text-[13px]">
                {["35mm and 85mm", "Slow push-ins", "Golden hour", "Shallow focus", "24 fps"].map((t) => (
                  <li key={t} className="rounded-full bg-white/10 px-2.5 py-1">{t}</li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 hidden rounded-2xl bg-[#fbf8f1] p-5 shadow-md lg:col-span-4 lg:row-span-3 lg:block">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-black/45">Sound</p>
              <p className="mt-2 text-[15px] font-medium">Low strings, hand drums, a warm voice-over.</p>
              <div aria-hidden className="mt-3 flex h-8 items-center gap-[3px]">
                {Array.from({ length: 48 }, (_, i) => (
                  <span key={i} className="w-[3px] flex-none rounded-full bg-black/70" style={{ height: `${Math.round(20 + 80 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.17)))}%` }} />
                ))}
              </div>
            </div>
            <div className="relative col-span-2 -rotate-1 rounded-md bg-lime p-4 shadow-lg sm:p-5 lg:col-span-4 lg:row-span-3">
              <Tape className="-top-2 left-6 -rotate-6" />
              <p className="accent text-[24px] leading-tight">You approve this board.</p>
              <p className="mt-2 text-[15px] font-medium leading-snug text-black/75">Then we make the film, and you review a first cut.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 text-center sm:mt-12">
          <div className="relative w-full max-w-[600px]">
            <StoryBar dark className="border border-white/10" />
            <Clapper className="-top-7 right-3 rotate-[14deg] md:-right-5 md:-top-8" />
          </div>
          <Ticks />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 3 · what we make ───────────────────────── */

const FORMATS = [
  { k: "jali", ratio: "16:9", shape: "lg:aspect-video", t: "Brand films", d: "Your brand story for your website, launches and YouTube." },
  { k: "bhujia", ratio: "4:5", shape: "lg:aspect-[4/5]", t: "Product ads", d: "Your real product in ad-ready scenes, without a photo shoot." },
  { k: "turban", ratio: "9:16", shape: "lg:aspect-[9/16]", t: "Social reels", d: "Vertical videos for Instagram, TikTok and YouTube Shorts." },
  { k: "fire", ratio: "1:1", shape: "lg:aspect-square", t: "Seasonal campaigns", d: "Ramadan, Eid, National Day and launch campaigns." },
];

const MORE = [
  { i: UserRound, t: "AI presenters", d: "An AI presenter for your brand, in English and Arabic, for explainers, launches and training." },
  { i: Smile, t: "Brand characters", d: "A mascot or face for your brand that looks the same in every video." },
  { i: Mic, t: "Voice and audio", d: "Voice-overs and music for your videos and ads." },
  { i: CalendarRange, t: "Content every month", d: "New reels and ads every month, without a new shoot each time." },
];

export function Formats() {
  return (
    <section id="formats" className="scroll-mt-16 bg-paper py-16 sm:py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-4 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <SplitHeading className="display text-[clamp(2.6rem,6vw,6rem)] leading-[0.92] lg:col-span-7">
            What we <em className="accent">make.</em>
          </SplitHeading>
          <p className="text-[16px] leading-relaxed text-ink-2 sm:text-[18px] lg:col-span-5">
            Films, ads and reels, <span className="text-white">in every size your channels need.</span>
          </p>
        </div>

        {/* each card is drawn in its own frame shape, standing on one line like prints on a shelf */}
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-7 sm:mt-16 sm:gap-x-4 sm:gap-y-10 lg:grid-cols-[1.9fr_1fr_0.75fr_1fr] lg:items-end lg:gap-6">
          {FORMATS.map((f) => (
            <li key={f.k} className="flex flex-col">
              <div className={`relative aspect-[4/3] ${f.shape} overflow-hidden rounded-2xl bg-black ring-1 ring-white/10`}>
                <Image src={`/images/film-${f.k}.jpg`} alt="" fill sizes="(min-width:1024px) 30vw, 46vw" className="object-cover" />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-black/60 px-2.5 py-1 text-[12px] font-semibold tabular-nums text-white backdrop-blur">{f.ratio}</span>
              </div>
              <p className="mt-3 text-[17px] font-medium tracking-[-0.03em] sm:mt-4 sm:text-[22px]">{f.t}</p>
              <p className="mt-1 max-w-[34ch] text-[13.5px] leading-snug text-ink-2 sm:mt-1.5 sm:text-[15.5px]">{f.d}</p>
            </li>
          ))}
        </ul>

        {/* the rest of the studio: the same craft, beyond films */}
        <p className="mt-14 text-[13px] font-semibold uppercase tracking-[0.14em] text-white/45 sm:mt-20">We also make</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
          {MORE.map((m) => (
            <li key={m.t} className="flex gap-3.5 rounded-[18px] bg-white/[.04] p-4 ring-1 ring-white/10 sm:block sm:rounded-[22px] sm:p-6">
              <m.i className="mt-0.5 size-5 shrink-0 text-lime sm:mt-0 sm:size-6" />
              <div><p className="text-[16px] font-medium leading-tight tracking-[-0.03em] sm:mt-6 sm:text-[20px]">{m.t}</p>
              <p className="mt-1 text-[13.5px] leading-snug text-ink-2 sm:mt-2 sm:text-[15px]">{m.d}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── 5 · the toolkit ───────────────────────── */

type Tool = { n: string; by?: string; r: string; logo: string };

/** Our partners, grouped by the part of the film they help us make. */
const STAGES: { t: string; d: string; tools: Tool[] }[] = [
  {
    t: "Look and frames",
    d: "The look of your film, frame by frame.",
    tools: [
      { n: "Midjourney", r: "Look development", logo: "mj.png" },
      { n: "Flux", by: "Black Forest Labs", r: "Photoreal frames", logo: "flux.svg" },
      { n: "Nano Banana", by: "Google", r: "Product-true edits", logo: "nanobanana.svg" },
      { n: "Ideogram", r: "Titles and type", logo: "ideogram.svg" },
      { n: "Recraft", r: "Brand graphics", logo: "recraft.png" },
    ],
  },
  {
    t: "Motion",
    d: "Every shot, on the model that does it best.",
    tools: [
      { n: "Higgsfield", r: "Cinematic camera moves", logo: "higgsfield.png" },
      { n: "Veo 3", by: "Google", r: "Realistic motion and sound", logo: "veo.svg" },
      { n: "Sora 2", by: "OpenAI", r: "Long, complex scenes", logo: "sora.png" },
      { n: "Kling", r: "Lifelike people", logo: "kling.png" },
      { n: "Seedance", by: "ByteDance", r: "Multi-shot sequences", logo: "seedance.svg" },
      { n: "Hailuo", by: "MiniMax", r: "Fast, fluid action", logo: "hailuo.png" },
      { n: "Wan", by: "Alibaba", r: "Stylised motion", logo: "wan.png" },
      { n: "Runway", r: "Shot edits and extensions", logo: "runway.png" },
      { n: "Pika", r: "Effects and transitions", logo: "pika.png" },
    ],
  },
  {
    t: "Voice and sound",
    d: "Voice-overs and music, in English and Arabic.",
    tools: [{ n: "ElevenLabs", r: "Voices, English and Arabic", logo: "eleven.png" }],
  },
  {
    t: "Finish",
    d: "Edited, graded and sharpened by our team.",
    tools: [
      { n: "Topaz Video AI", r: "Upscaling to 4K", logo: "topaz.png" },
      { n: "DaVinci Resolve", r: "Edit, colour and sound", logo: "davinci.svg" },
    ],
  },
];

function Logo({ t, className }: { t: Tool; className: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden bg-[#1b1b1b] ring-1 ring-white/15 ${className}`}>
      <Image src={`/images/partners/${t.logo}`} alt={`${t.n} logo`} fill sizes="128px" className="object-cover" />
    </span>
  );
}

/** The tracks of an edit timeline, one per stage: every clip is a shot made on a different partner's model. */
const TRACKS = [
  { id: "V2", stage: STAGES[0], clip: "bg-[#2b2456] ring-[#6d5bd0]/50", grow: [3, 2, 3, 2, 2] },
  { id: "V1", stage: STAGES[1], clip: "bg-[#173a28] ring-[#3fae6f]/50", grow: [3, 2, 3, 2, 3, 2, 2, 3, 2] },
  { id: "A1", stage: STAGES[2], clip: "bg-[#0f3446] ring-[#3a9cc4]/50", grow: [1] },
  { id: "FX", stage: STAGES[3], clip: "bg-[#47280f] ring-[#d07a35]/50", grow: [1, 1] },
];

function Timeline() {
  return (
    <div className="overflow-hidden rounded-[22px] bg-[#0d0d0d] ring-1 ring-white/10 shadow-[0_50px_100px_-50px_rgba(0,0,0,1)]">
      {/* the editor's top bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 font-mono text-[11px] text-white/45 sm:px-5 sm:text-[12px]">
        <span className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-white/70 sm:ml-3">your_brand_film_v1</span>
        </span>
        <span className="tabular-nums text-lime">00:02:12:00</span>
      </div>

      <div className="flex">
        {/* track names stay put */}
        <div className="w-[92px] shrink-0 border-r border-white/10 sm:w-[150px]">
          <div className="h-7 border-b border-white/10" />
          {TRACKS.map((tr) => (
            <div key={tr.id} className="flex h-[71px] flex-col justify-center border-b border-white/[.06] px-3 last:border-0 sm:px-4">
              <span className="font-mono text-[10px] font-semibold text-white/40 sm:text-[10.5px]">{tr.id}</span>
              <span className="text-[12px] font-semibold leading-tight text-white sm:text-[13.5px]">{tr.stage.t}</span>
            </div>
          ))}
        </div>

        {/* the cut itself: where it is wider than the screen, it rolls along under the playhead */}
        <div className="relative min-w-0 flex-1 overflow-hidden [container-type:inline-size]">
          <div className="relative w-[max(100cqw,830px)] motion-safe:animate-[tlRoll_14s_linear_infinite]">
            <div className="flex h-7 items-end border-b border-white/10 font-mono text-[10px] text-white/35">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} className="flex-1 border-l border-white/15 pb-1 pl-1.5">{`0${Math.floor((i * 11) / 60)}:${String((i * 11) % 60).padStart(2, "0")}`}</span>
              ))}
            </div>
            {TRACKS.map((tr) => (
              <div key={tr.id} className="flex h-[71px] gap-1 border-b border-white/[.06] p-1.5 last:border-0">
                {tr.stage.tools.map((t, i) => (
                  <div key={t.n} title={t.r} className={`relative flex min-w-0 items-center gap-2 overflow-hidden rounded-lg px-2 ring-1 ring-inset ${tr.clip}`} style={{ flexGrow: tr.grow[i] ?? 1, flexBasis: 0 }}>
                    <Logo t={t} className="size-8 rounded-[9px]" />
                    <span className="min-w-0 leading-tight">
                      <span className="block truncate text-[13px] font-semibold text-white">{t.n}</span>
                      {tr.id !== "V1" && <span className="block truncate text-[11px] text-white/50">{t.r}</span>}
                    </span>
                    {tr.id === "A1" && (
                      <span aria-hidden className="ml-auto flex h-8 flex-1 items-center gap-[2px] pl-4 opacity-60">
                        {Array.from({ length: 120 }, (_, k) => (
                          <span key={k} className="w-[2px] flex-none rounded-full bg-[#7fd3f2]" style={{ height: `${Math.round(15 + 85 * Math.abs(Math.sin(k * 0.45) * Math.cos(k * 0.13)))}%` }} />
                        ))}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ))}

            {/* the playhead, sweeping through the cut */}
            <span aria-hidden className="pointer-events-none absolute inset-0">
              <span className="absolute inset-y-0 w-[2px] bg-lime shadow-[0_0_18px_rgba(212,255,63,.8)] motion-reduce:hidden" style={{ animation: "playhead 14s linear infinite" }}>
                <span className="absolute -left-[5px] top-0 size-3 rotate-45 bg-lime" />
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Toolkit() {
  return (
    <section id="toolkit" className="scroll-mt-16 overflow-hidden bg-paper py-14 sm:py-20">
      <div className="container-x">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-lime">Our AI partners</p>
          <SplitHeading className="display mt-3 text-[clamp(2.4rem,4.6vw,4.6rem)] font-semibold leading-[0.93]">
            The best AI models, <em className="accent text-lime">shot by shot.</em>
          </SplitHeading>
          <p className="mx-auto mt-4 max-w-[48ch] text-[16px] leading-relaxed text-white/70 sm:text-[18px]">
            Every shot goes to the model that does it best. <span className="text-white">Then we cut, grade and finish your film.</span>
          </p>
        </div>
        <div className="mt-9 sm:mt-12">
          <Timeline />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 6 · how it works ───────────────────────── */

const STEPS = [
  { i: Images, t: "Free storyboard", d: "Tell us your brand. We send the script, key shots and look of your film. Free." },
  { i: Layers, t: "We make your film", d: "We make and edit every shot with AI. You review a first cut and ask for changes." },
  { i: RefreshCcw, t: "You get the final files", d: "Colour-graded, with music, in every size for your website, ads and social media." },
];

/** Sprocket holes along a strip of film. */
const Sprockets = () => (
  <span aria-hidden className="block h-3.5 bg-[length:22px_14px] bg-repeat-x [background-image:radial-gradient(ellipse_6px_4px_at_center,#050505_98%,transparent)] sm:h-4" />
);

export function FilmSteps() {
  return (
    <section id="process" className="scroll-mt-16 bg-paper py-16 sm:py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-4 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <SplitHeading className="display text-[clamp(2.6rem,6vw,6rem)] leading-[0.92] lg:col-span-7">
            How it <em className="accent">works.</em>
          </SplitHeading>
          <p className="text-[16px] leading-relaxed text-ink-2 sm:text-[18px] lg:col-span-5">
            You send the brief and approve. <span className="text-white">We do the rest.</span> One producer handles everything, and there&apos;s no filming on your side.
          </p>
        </div>

        {/* the three steps as frames on one strip of film */}
        <div className="mt-10 -rotate-[0.6deg] overflow-hidden rounded-[10px] bg-[#e9e4da] text-black shadow-[0_40px_80px_-40px_rgba(0,0,0,1)] sm:mt-16">
          <Sprockets />
          <ol className="grid gap-[3px] bg-[#e9e4da] px-[3px] md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.t} className={`relative flex flex-col justify-between gap-4 rounded-[6px] p-5 sm:min-h-[250px] sm:p-7 ${i === 0 ? "bg-lime" : "bg-[#111] text-white"}`}>
                <span className="flex items-start justify-between">
                  <span className={`font-mono text-[12px] font-semibold tracking-[0.14em] ${i === 0 ? "text-black/55" : "text-white/40"}`}>FRAME {String(i + 1).padStart(2, "0")}</span>
                  <s.i className={`size-6 ${i === 0 ? "text-black" : "text-lime"}`} />
                </span>
                <span>
                  <span className="display hidden text-[clamp(2.2rem,3.6vw,3.4rem)] leading-none sm:block">{String(i + 1).padStart(2, "0")}</span>
                  <span className="block text-[20px] font-semibold tracking-[-0.035em] sm:mt-4 sm:text-[24px]">{s.t}</span>
                  <span className={`mt-1.5 block max-w-[34ch] text-[15px] leading-snug sm:text-[16px] ${i === 0 ? "text-black/70" : "text-ink-2"}`}>{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
          <Sprockets />
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-1.5 sm:mt-12 sm:gap-2">
          {(
            [
              [MapPinOff, "No shoot day"],
              [Clock3, "Changes without reshoots"],
              [Check, "You own the film"],
            ] as const
          ).map(([I, t]) => (
            <li key={t} className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/[.05] px-3 py-1.5 text-[12.5px] font-medium ring-1 ring-white/10 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-[14px]">
              <I className="size-4 text-lime" /> {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── 7 · beside the form: what they get ───────────────────────── */

/** What the free storyboard holds, shown beside the brief form so the side isn't empty. */
export function BriefAside() {
  // the page above already shows a full board; on phones the form follows straight on
  return (
    <div className="mt-10 hidden lg:block">
      <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-lime">
        What you get, free <Sketch />
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {BOARD.map((b, i) => (
          <span key={b.k} className="relative aspect-[16/10] overflow-hidden rounded-xl bg-black ring-1 ring-white/10">
            <Image src={`/images/film-${b.k}.jpg`} alt="" fill sizes="260px" className="object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-6 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white">
              SC 0{i + 1} · {b.sc}
            </span>
          </span>
        ))}
      </div>
      <p className="mt-4 text-[15px] text-white/70">Script, key shots and look, <span className="text-white">before you pay.</span></p>
    </div>
  );
}
