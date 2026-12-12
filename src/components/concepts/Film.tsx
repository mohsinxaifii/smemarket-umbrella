"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, CalendarRange, Globe, Check, Clock3, Images, Mic, Smile, UserRound, Layers, MapPinOff, Play, RefreshCcw, Sparkles, Users, Volume2, Wand2 } from "lucide-react";
import { SplitHeading } from "@/components/ui/Reveal";
import { scrollToId } from "@/components/layout/SmoothScroll";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { WA_FILM } from "./film-data";
import { PLAY_FILM, playFilm } from "./film-events";

/**
 * AI Video Studio · one film carries the page:
 * the promise over a loop of the film (hero) → the film itself, with sound, and its stills → what we make, in every frame shape
 * → why it looks real → the tools behind it → how it works → the brief form and questions (page.tsx).
 */

const FILM = { src: "/videos/film-bikaneri.mp4", poster: "/images/film-end.jpg", brand: "The Bikaneri Kitchen", length: "2:12" };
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

/* ───────────────────────── the offer: a free storyboard ───────────────────────── */

/** Sends them to the brief form with their site filled in (the form listens for this). */
export function claimStoryboard(site = "") {
  window.dispatchEvent(new CustomEvent("smem:prefill-marketing", { detail: { site: site.trim() } }));
  toBrief();
}

/** One field and one button: their website or Instagram, then "Get my free storyboard". */
export function StoryBar({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  const [v, setV] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        claimStoryboard(v);
      }}
      className={`flex w-full max-w-[600px] flex-col gap-2 rounded-[22px] p-2 sm:flex-row sm:items-center sm:rounded-full sm:p-1.5 sm:pl-5 ${dark ? "bg-black" : "bg-white"} ${className}`}
    >
      <label className="flex min-w-0 flex-1 items-center gap-2.5 px-3 sm:px-0">
        <Globe className={`size-[18px] shrink-0 ${dark ? "text-white/40" : "text-black/35"}`} />
        <input
          value={v}
          onChange={(e) => setV(e.target.value)}
          inputMode="url"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          aria-label="Your website or Instagram"
          placeholder="yourbrand.com or @instagram"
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
      {["Free, no obligation", "Script and key shots of your film", "Reply within one business day"].map((t) => (
        <span key={t} className="inline-flex items-center gap-1.5">
          <Check className={`size-4 ${dark ? "text-lime" : "text-black"}`} strokeWidth={3} /> {t}
        </span>
      ))}
    </p>
  );
}

/* ───────────────────────── 1 · the promise ───────────────────────── */

export function FilmHero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-black">
      {/* the film itself, cut into a silent loop: wide on screens, upright on phones */}
      <Loop src="/videos/film-loop.mp4" poster="/images/film-loop-poster.jpg" className="absolute inset-0 hidden size-full object-cover md:block" />
      <Loop src="/videos/film-loop-phone.mp4" poster="/images/film-loop-poster-phone.jpg" className="absolute inset-0 size-full object-cover md:hidden" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.55)_0%,rgba(0,0,0,0)_22%,rgba(0,0,0,.25)_42%,rgba(0,0,0,.94)_82%,#050505_100%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(0,0,0,.75)_0%,rgba(0,0,0,0)_62%)] md:block" />

      {/* phones: room for the bottom bar under the field */}
      <div className="container-x relative pb-28 pt-28 md:pb-16">
        <button
          onClick={() => claimStoryboard()}
          className="inline-flex animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_both] items-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-black/45 py-1.5 pl-1.5 pr-3.5 text-[13px] text-white/80 backdrop-blur transition hover:border-lime/50 hover:text-white sm:text-[14px]"
        >
          <span className="rounded-full bg-lime px-2.5 py-0.5 text-[12.5px] font-semibold text-black">Free</span>
          <span className="sm:hidden">Your film&apos;s storyboard</span>
          <span className="hidden sm:inline">Your film&apos;s storyboard, before you pay a dirham</span>
          <ArrowRight className="size-3.5" />
        </button>
        <SplitHeading as="h1" immediate className="display mt-5 max-w-[12ch] text-[clamp(2.9rem,min(8vw,13vh),7.6rem)] leading-[0.92] tracking-[-0.06em]">
          Films that look <span className="text-white/45">real.</span> <em className="accent text-lime">Made with AI.</em>
        </SplitHeading>
        <div className="mt-5 animate-[pageIn_.9s_cubic-bezier(.16,1,.3,1)_.3s_both] md:mt-7">
          <p className="max-w-[48ch] text-[16.5px] leading-relaxed text-white/70 md:text-[19px]">
            Brand films, ads and reels that look shot on location, <span className="text-white">without the crew, the location or the weeks.</span> Tell us your brand and we&apos;ll storyboard your film, free.
          </p>
          <StoryBar className="mt-6" />
          <Ticks className="mt-4" />
          <button onClick={playFilm} className="group mt-6 inline-flex items-center gap-3 text-[15px] font-medium text-white/85 transition hover:text-white">
            <span className="grid size-10 place-items-center rounded-full bg-white/15 ring-1 ring-white/25 backdrop-blur transition group-hover:bg-white group-hover:text-black">
              <Play className="ml-0.5 size-4 fill-current" />
            </span>
            Watch the film behind this text <span className="text-white/45">· {FILM.length}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 2 · the film ───────────────────────── */

const STILLS = [
  { k: "seeds", a: "Hands holding seeds" },
  { k: "tool", a: "A craftsman measuring" },
  { k: "camel", a: "An embroidered saddle cloth" },
  { k: "strings", a: "A hand on a folk instrument" },
  { k: "corridor", a: "Light falling in a sandstone corridor" },
  { k: "beads", a: "Silver jewellery" },
  { k: "mask", a: "A painted wooden face" },
];

export function FilmShowcase() {
  const [playing, setPlaying] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  // "Watch the film" anywhere on the page: come here and play it with sound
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
    <section id="film" className="scroll-mt-16 bg-paper-2 py-16 sm:py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-4 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <SplitHeading className="display text-[clamp(2.6rem,6vw,6rem)] leading-[0.92] lg:col-span-7">
            Every frame of this film is <em className="accent">AI.</em>
          </SplitHeading>
          <p className="text-[16px] leading-relaxed text-ink-2 sm:text-[18px] lg:col-span-5">
            A brand film for {FILM.brand}. No camera crew, no location, no actors. <span className="text-white">Written, directed and finished by our studio.</span>
          </p>
        </div>

        <div ref={box} className="mt-8 overflow-hidden rounded-[18px] bg-[#1b1b1b] p-[6px] shadow-[0_50px_100px_-40px_rgba(0,0,0,1)] ring-1 ring-white/10 sm:mt-14">
          <div className="relative aspect-video overflow-hidden rounded-[12px] bg-black">
            {playing ? (
              <video ref={vid} src={FILM.src} poster={FILM.poster} controls playsInline autoPlay className="absolute inset-0 size-full bg-black object-contain" />
            ) : (
              <button onClick={() => setPlaying(true)} aria-label={`Play the ${FILM.brand} film, ${FILM.length}, with sound`} className="group absolute inset-0 block">
                <Image src={FILM.poster} alt={`${FILM.brand} brand film`} fill quality={90} sizes="(min-width:1280px) 1200px, 96vw" className="object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-[1.03]" />
                <span className="absolute inset-0 bg-black/20 transition group-hover:bg-black/10" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-20 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:scale-110 sm:size-24">
                    <Play className="ml-1 size-7 fill-current sm:size-8" />
                  </span>
                </span>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-black/60 px-3.5 py-2 text-[13px] font-medium text-white backdrop-blur-md sm:bottom-5 sm:left-5 sm:text-[14px]">
                  <Volume2 className="size-4" /> Sound on · {FILM.length}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* stills from the film, drifting past: the proof is in how real they look */}
        <div className="relative -mx-4 mt-6 overflow-hidden sm:mx-0 sm:mt-8 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <div className="flex w-max animate-[marquee_60s_linear_infinite] gap-3 motion-reduce:animate-none hover:[animation-play-state:paused]">
            {[...STILLS, ...STILLS].map((s, i) => (
              <div key={i} className="relative aspect-[16/10] w-[220px] shrink-0 overflow-hidden rounded-xl bg-black sm:w-[300px]">
                <Image src={`/images/film-${s.k}.jpg`} alt={i < STILLS.length ? `${s.a}, a still from the film` : ""} fill sizes="300px" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
        <p className="mt-4 text-center text-[14px] text-white/45">Stills from the film. None of it was filmed.</p>
      </div>
    </section>
  );
}

/* ───────────────────────── 2b · what the free storyboard looks like ───────────────────────── */

const BOARD = [
  { k: "sand", shot: "Extreme close-up · sand ripples, low sun", vo: "Every land leaves a language behind." },
  { k: "desert", shot: "Wide · seeds scattered over the dunes", vo: "A cuisine learnt them all." },
  { k: "dough", shot: "Close-up · hands and dough, firelight", vo: "Time makes taste." },
  { k: "gold", shot: "Top shot · fresh bhujia, held out", vo: "Bikaner made its own gold." },
];

export function Storyboard() {
  return (
    <section id="storyboard" className="scroll-mt-16 bg-paper py-16 sm:py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-4 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <SplitHeading className="display text-[clamp(2.6rem,6vw,6rem)] leading-[0.92] lg:col-span-7">
            See your film <em className="accent">before you pay.</em>
          </SplitHeading>
          <p className="text-[16px] leading-relaxed text-ink-2 sm:text-[18px] lg:col-span-5">
            Your free storyboard: <span className="text-white">the script, the key shots and the look of your film,</span> made for your brand. This is the one we made for {FILM.brand}.
          </p>
        </div>

        {/* a page from a real storyboard: scene, shot, voice-over */}
        <div className="mt-8 rounded-[24px] bg-[#f3efe7] p-3 text-black sm:mt-14 sm:rounded-[28px] sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-black/50 sm:pb-5 sm:text-[13px]">
            <span>Storyboard · {FILM.brand}</span>
            <span>Brand film · {FILM.length}</span>
          </div>
          <ol className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {BOARD.map((b, i) => (
              <li key={b.k}>
                <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
                  <Image src={`/images/film-sb-${b.k}.jpg`} alt="" fill sizes="(min-width:1024px) 300px, 46vw" className="object-cover" />
                  <span className="absolute left-2 top-2 rounded-md bg-black/65 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-white">SC {String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-2.5 text-[12.5px] font-medium leading-snug text-black/55 sm:text-[13.5px]">{b.shot}</p>
                <p className="mt-1 text-[14px] italic leading-snug sm:text-[16px]">&ldquo;{b.vo}&rdquo;</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 text-center sm:mt-12">
          <StoryBar dark className="border border-white/10" />
          <Ticks />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 3 · what we make ───────────────────────── */

const FORMATS = [
  { k: "jali", ratio: "16:9", shape: "aspect-video", t: "Brand films", d: "The story of your brand, for your website, launches and big screens." },
  { k: "bhujia", ratio: "4:5", shape: "aspect-[4/5]", t: "Product ads", d: "Your real product, in scenes you could never afford to shoot." },
  { k: "turban", ratio: "9:16", shape: "aspect-[9/16]", t: "Social reels", d: "Vertical cuts for Instagram, TikTok and Shorts, made to stop the scroll." },
  { k: "fire", ratio: "1:1", shape: "aspect-square", t: "Seasonal campaigns", d: "Ramadan, Eid, National Day and launches, ready in time." },
];

const MORE = [
  { i: UserRound, t: "AI presenters", d: "A spokesperson for your brand who speaks English and Arabic, for explainers, launches and training." },
  { i: Smile, t: "Brand characters", d: "A mascot or face that's yours alone, the same in every film, post and ad." },
  { i: Mic, t: "Voice and audio", d: "Voice-overs, jingles and podcast audio in your brand's own voice." },
  { i: CalendarRange, t: "Content every month", d: "A steady flow of reels and ads, consistent with your brand, without a shoot each time." },
];

export function Formats() {
  return (
    <section id="formats" className="scroll-mt-16 bg-paper py-16 sm:py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-4 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <SplitHeading className="display text-[clamp(2.6rem,6vw,6rem)] leading-[0.92] lg:col-span-7">
            One story. <em className="accent">Every screen.</em>
          </SplitHeading>
          <p className="text-[16px] leading-relaxed text-ink-2 sm:text-[18px] lg:col-span-5">
            Every film comes cut for where it will run, <span className="text-white">from the cinema-wide brand film to the 15-second reel.</span>
          </p>
        </div>

        {/* each card is drawn in its own frame shape, standing on one line like prints on a shelf */}
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-16 lg:grid-cols-[1.9fr_1fr_0.75fr_1fr] lg:items-end lg:gap-6">
          {FORMATS.map((f) => (
            <li key={f.k} className="flex flex-col">
              <div className={`relative ${f.shape} overflow-hidden rounded-2xl bg-black ring-1 ring-white/10`}>
                <Image src={`/images/film-${f.k}.jpg`} alt="" fill sizes="(min-width:1024px) 30vw, 46vw" className="object-cover" />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-black/60 px-2.5 py-1 text-[12px] font-semibold tabular-nums text-white backdrop-blur">{f.ratio}</span>
              </div>
              <p className="mt-4 text-[19px] font-medium tracking-[-0.03em] sm:text-[22px]">{f.t}</p>
              <p className="mt-1.5 max-w-[34ch] text-[14.5px] leading-snug text-ink-2 sm:text-[15.5px]">{f.d}</p>
            </li>
          ))}
        </ul>

        {/* the rest of the studio: the same craft, beyond films */}
        <p className="mt-14 text-[13px] font-semibold uppercase tracking-[0.14em] text-white/45 sm:mt-20">Also from the studio</p>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          {MORE.map((m) => (
            <li key={m.t} className="rounded-[20px] bg-white/[.04] p-4 ring-1 ring-white/10 sm:rounded-[22px] sm:p-6">
              <m.i className="size-5 text-lime sm:size-6" />
              <p className="mt-4 text-[16.5px] font-medium leading-tight tracking-[-0.03em] sm:mt-6 sm:text-[20px]">{m.t}</p>
              <p className="mt-1.5 text-[13.5px] leading-snug text-ink-2 sm:mt-2 sm:text-[15px]">{m.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── 4 · why it looks real ───────────────────────── */

const VS: [string, string][] = [
  ["Crew, cast and location", "None needed"],
  ["Permits and travel", "None needed"],
  ["A change means a reshoot", "A change means a new take"],
  ["One cut, one shape", "Cut for every screen"],
];

export function Craft() {
  return (
    <section className="bg-paper-2 py-16 sm:py-24 md:py-32">
      <div className="container-x">
        <SplitHeading className="display mx-auto max-w-[16ch] text-center text-[clamp(2.6rem,6vw,6rem)] leading-[0.92]">
          The tools are new. <em className="accent">The craft isn&apos;t.</em>
        </SplitHeading>
        <p className="mx-auto mt-5 max-w-[52ch] text-center text-[16px] leading-relaxed text-ink-2 sm:text-[18px]">
          Anyone can type a prompt. A film that looks real takes the same eye as a shoot: <span className="text-white">story, light, framing, and your product true in every frame.</span> Then the grade, music and sound.
        </p>

        {/* a shoot against our studio, line by line */}
        <div className="mx-auto mt-10 max-w-[880px] overflow-hidden rounded-[24px] ring-1 ring-white/10 sm:mt-14">
          <div className="grid grid-cols-2 bg-white/[.04] text-[12.5px] font-semibold uppercase tracking-[0.12em] sm:text-[13px]">
            <p className="flex items-center gap-2 px-4 py-4 text-white/45 sm:px-6">
              <Users className="size-4 shrink-0" /> A traditional shoot
            </p>
            <p className="flex items-center gap-2 bg-lime px-4 py-4 text-black sm:px-6">
              <Wand2 className="size-4 shrink-0" /> Our AI studio
            </p>
          </div>
          {VS.map(([a, b]) => (
            <div key={a} className="grid grid-cols-2 border-t border-white/10 text-[15px] sm:text-[16.5px]">
              <p className="px-4 py-4 text-white/45 sm:px-6">{a}</p>
              <p className="flex items-center gap-2 bg-lime/[.06] px-4 py-4 font-medium sm:px-6">
                <Check className="size-4 shrink-0 text-lime" strokeWidth={3} /> {b}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 5 · the toolkit ───────────────────────── */

const TOOLS = [
  { n: "Higgsfield", r: "Cinematic camera moves", lead: true },
  { n: "Google Veo", r: "Realistic motion and sound" },
  { n: "Kling", r: "Lifelike people and action" },
  { n: "Runway", r: "Shot edits and extensions" },
  { n: "Midjourney", r: "Look development and stills" },
  { n: "ElevenLabs", r: "Voice-overs, English and Arabic" },
  { n: "Topaz Video AI", r: "Upscaling and detail" },
  { n: "DaVinci Resolve", r: "Edit, colour grade and sound" },
];

export function Toolkit() {
  return (
    <section id="toolkit" className="scroll-mt-16 overflow-hidden bg-paper py-16 sm:py-24 md:py-32">
      {/* the names, big and slow, behind the heading */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <div className="flex w-max animate-[marquee_70s_linear_infinite] gap-10 whitespace-nowrap motion-reduce:animate-none">
          {[...TOOLS, ...TOOLS].map((t, i) => (
            <span key={i} className="display text-[clamp(3rem,9vw,8rem)] leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.16)]">
              {t.n}
            </span>
          ))}
        </div>
      </div>

      <div className="container-x mt-10 sm:mt-14">
        <div className="grid gap-4 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <SplitHeading className="display text-[clamp(2.6rem,6vw,6rem)] leading-[0.92] lg:col-span-7">
            The best AI, <em className="accent">for every shot.</em>
          </SplitHeading>
          <p className="text-[16px] leading-relaxed text-ink-2 sm:text-[18px] lg:col-span-5">
            No single model does it all. We pick the right one for each shot, <span className="text-white">then finish the film by hand.</span>
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-white/10 ring-1 ring-white/10 sm:mt-14 lg:grid-cols-4">
          {TOOLS.map((t) => (
            <li key={t.n} className={`flex min-h-[140px] flex-col justify-between p-4 sm:min-h-[170px] sm:p-6 ${t.lead ? "bg-lime text-black" : "bg-paper"}`}>
              <span className={`inline-flex w-fit items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] ${t.lead ? "text-black/55" : "text-white/40"}`}>
                {t.lead ? (
                  <>
                    <Sparkles className="size-3.5" /> Our main studio
                  </>
                ) : (
                  "In our toolkit"
                )}
              </span>
              <span>
                <span className="block text-[21px] font-semibold leading-tight tracking-[-0.035em] sm:text-[26px]">{t.n}</span>
                <span className={`mt-1 block text-[14px] leading-snug sm:text-[15px] ${t.lead ? "text-black/70" : "text-ink-2"}`}>{t.r}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-center text-[14px] text-white/45">AI video moves fast. When a better tool arrives, your film gets it.</p>
      </div>
    </section>
  );
}

/* ───────────────────────── 6 · how it works ───────────────────────── */

const STEPS = [
  { i: Images, t: "Your free storyboard", d: "Tell us your brand. We send the script, key shots and look of your film. Free." },
  { i: Layers, t: "We make the film", d: "We generate, direct and edit every shot, and share a first cut for your changes." },
  { i: RefreshCcw, t: "Final cut, every format", d: "Graded, scored and cut for your website, ads and every social feed." },
];

export function FilmSteps() {
  return (
    <section id="process" className="scroll-mt-4 bg-paper-2 py-16 sm:py-24 md:py-32">
      <div className="container-x">
        <SplitHeading className="display mx-auto max-w-[14ch] text-center text-[clamp(2.6rem,6vw,6rem)] leading-[0.92]">
          Three steps. The first one&apos;s <em className="accent">free.</em>
        </SplitHeading>
        <ol className="relative mt-10 grid gap-5 sm:mt-16 sm:gap-10 md:grid-cols-3 md:gap-8">
          <span aria-hidden className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-lime via-lime/30 to-white/10 md:hidden" />
          <span aria-hidden className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-lime via-lime/30 to-white/15 md:block" />
          {STEPS.map((s, i) => (
            <li key={s.t} className="relative grid grid-cols-[48px_1fr] gap-x-4 md:block md:text-center">
              <span className={`relative grid size-12 place-items-center rounded-full md:mx-auto md:size-16 ${i === 0 ? "bg-lime text-black" : "bg-paper-2 text-white ring-1 ring-white/20"}`}>
                <s.i className="size-5 sm:size-6" />
              </span>
              <span>
                <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-white/40 sm:mt-6 sm:text-[13px]">Step {i + 1}</p>
                <p className="mt-1 text-[21px] font-medium tracking-[-0.035em] sm:mt-2 sm:text-[24px]">{s.t}</p>
                <p className="mx-auto mt-1.5 max-w-[30ch] text-[15px] leading-snug text-ink-2 sm:mt-3 sm:text-[16px] sm:leading-relaxed">{s.d}</p>
              </span>
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-12 flex max-w-[980px] flex-col gap-4 rounded-[24px] bg-white/[.04] px-5 py-5 ring-1 ring-white/10 sm:mt-16 sm:px-8 sm:py-6 md:flex-row md:items-center md:justify-between">
          <span>
            <span className="block text-[19px] font-semibold leading-tight tracking-[-0.03em] sm:text-[22px]">
              Your part: the brief and your <span className="text-lime">approvals.</span>
            </span>
            <span className="mt-1 block text-[15px] text-white/55">One producer runs it all. No filming on your side.</span>
          </span>
          <ul className="flex flex-wrap gap-2">
            {(
              [
                [MapPinOff, "No shoot day"],
                [Clock3, "Changes without reshoots"],
                [Check, "You own the film"],
              ] as const
            ).map(([I, t]) => (
              <li key={t} className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white/[.05] px-3.5 py-2 text-[14px] font-medium ring-1 ring-white/10">
                <I className="size-4 text-lime" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 7 · the last push ───────────────────────── */

export function FilmBand() {
  return (
    <section className="bg-paper-2 pb-16 sm:pb-24 md:pb-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[28px] bg-black sm:rounded-[32px]">
          <Image src="/images/film-door.jpg" alt="" fill sizes="100vw" className="object-cover opacity-70" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.85),rgba(0,0,0,.3))]" />
          <div className="relative px-5 py-14 sm:px-10 sm:py-20 md:py-24">
            <p className="display max-w-[14ch] text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.95]">
              Your brand, on screen. <em className="accent text-lime">Next.</em>
            </p>
            <p className="mt-4 max-w-[44ch] text-[16px] leading-relaxed text-white/70 sm:text-[17px]">Start with a free storyboard of your film. If you love it, we make it.</p>
            <StoryBar className="mt-7" />
            <Ticks className="mt-4" />
            <a href={WA_FILM} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-white/75 underline decoration-white/25 underline-offset-4 transition hover:text-white">
              <WhatsAppIcon className="size-4" /> Rather talk? WhatsApp a producer
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
