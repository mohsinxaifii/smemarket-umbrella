"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ArrowRight, ArrowUp, Globe, LayoutGrid, MessageCircleQuestion, Phone, Route, X } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { getLenis, scrollToId } from "@/components/layout/SmoothScroll";
import { prefill } from "@/lib/prefill";
import { SITE } from "@/lib/site";
import { WA_AUDIT } from "./Enquire";

/**
 * Header and footer for stand-alone landing pages (the Websites page).
 * Nothing here leaves the page: the logo goes to the top, the menu jumps to this page's sections,
 * and the only ways out are WhatsApp and a phone call.
 */

/** Pages that get the landing header and footer instead of the site's. */
export const isLanding = (path: string | null) => /^\/webstudio\/?$/.test(path || "");

/** This page's sections, in the order they're read on a phone. Ids live on the section wrappers in the page. */
const SECTIONS: { id: string; label: string; hint: string; top?: boolean }[] = [
  { id: "work", label: "Case studies", hint: "Live sites we designed and built", top: true },
  { id: "results", label: "Results", hint: "What a rebuild does for enquiries", top: true },
  { id: "services", label: "Services", hint: "New sites, redesigns, stores and custom builds", top: true },
  { id: "who", label: "Industries", hint: "Healthcare, retail, professional services and more" },
  { id: "included", label: "What's included", hint: "Tracking, SEO, Arabic and more, as standard" },
  { id: "process", label: "Our process", hint: "Who does what, from brief to launch", top: true },
  { id: "platforms", label: "Platforms", hint: "Shopify, WordPress or custom" },
  { id: "faq", label: "FAQ", hint: "Costs, timelines and ownership", top: true },
];

const toTop = () => {
  const l = getLenis();
  if (l) l.scrollTo(0, { duration: 1.2 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
};
/** Same as the hero's address bar: the site goes into the form, and the page glides there. */
function startAudit(url: string) {
  const u = url.trim();
  const site = u ? (/^https?:\/\//.test(u) ? u : `https://${u}`) : "";
  const field = document.querySelector<HTMLInputElement>('#ask input[name="site"]');
  if (field && site) field.value = site;
  prefill("marketing", "I'd like a free website audit. ", "Free conversion audit");
}
const audit = () => prefill("marketing", "I'd like a free website audit. ", "Free conversion audit");

function Mark({ onClick, className = "h-6 w-auto md:h-7" }: { onClick: () => void; className?: string }) {
  return (
    <button onClick={onClick} aria-label="Back to the top" className="flex shrink-0 items-center">
      <Image quality={90} src="/brand/logo-on-dark.png" alt="SMEmarket" width={1206} height={215} priority className={className} />
    </button>
  );
}

export function LandingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [url, setUrl] = useState("");
  // the menu's cards rise in one after another each time it opens
  const rise = (n: number) => (open ? { animation: `pageIn .6s cubic-bezier(.16,1,.3,1) ${90 + n * 60}ms both` } : undefined);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    // the menu marks the section on screen
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", on);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const l = getLenis();
    if (open) l?.stop();
    else l?.start();
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  // close first, let the page unlock, then glide
  const go = (fn: () => void) => {
    setOpen(false);
    requestAnimationFrame(() => requestAnimationFrame(fn));
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={clsx("border-b transition-colors duration-500", scrolled || open ? "border-white/10 bg-black/80 backdrop-blur-md" : "border-transparent bg-transparent")}>
        <div className={clsx("container-x flex items-center justify-between gap-6 transition-[height] duration-500 ease-out-expo", scrolled ? "h-16" : "h-[76px]")}>
          <Mark onClick={() => go(toTop)} />

          <nav aria-label="On this page" className="hidden items-center gap-0.5 xl:flex">
            {SECTIONS.filter((s) => s.top).map((s) => (
              <button
                key={s.id}
                onClick={() => scrollToId(s.id)}
                className={clsx("group relative px-3.5 py-2 text-[15px] font-medium transition-colors", active === s.id ? "text-white" : "text-ink-2 hover:text-white")}
              >
                {s.label}
                <span className={clsx("absolute inset-x-3.5 bottom-1 h-[2px] origin-left rounded-full bg-lime transition-transform duration-500 ease-out-expo", active === s.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={audit} className="group hidden h-11 items-center gap-2 rounded-full bg-lime pl-5 pr-1.5 text-[15px] font-semibold text-black transition hover:bg-white sm:flex">
              Free audit
              <span className="grid size-8 place-items-center rounded-full bg-black text-lime transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="size-4" />
              </span>
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid size-11 place-items-center rounded-[10px] border border-rule-strong xl:hidden"
            >
              {open ? (
                <X className="size-5" />
              ) : (
                <span className="grid gap-[5px]">
                  <span className="block h-[2px] w-5 rounded-full bg-ink" />
                  <span className="block h-[2px] w-3.5 rounded-full bg-ink" />
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* the menu: start with the audit, then the work, three ways in, and how to reach us */}
      <div
        data-lenis-prevent
        className={clsx(
          "fixed inset-x-0 bottom-0 overflow-y-auto bg-paper transition-[clip-path] duration-700 ease-out-expo xl:hidden",
          scrolled ? "top-16" : "top-[76px]",
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div className="container-x flex min-h-full flex-col gap-3 py-5 pb-[max(20px,env(safe-area-inset-bottom))]">
          {/* start here: the free audit, right in the menu */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              go(() => startAudit(url));
            }}
            style={rise(0)}
            className="rounded-[24px] bg-lime p-5 text-black"
          >
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-black/55">Start here</p>
            <p className="mt-1.5 text-[24px] font-medium leading-[1.1] tracking-[-0.04em]">Get a free audit of your website.</p>
            <div className="mt-4 flex items-center gap-2 rounded-full bg-white p-1.5 pl-4">
              <Globe className="size-4 shrink-0 text-black/35" />
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                inputMode="url"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="go"
                aria-label="Your website address"
                placeholder="yourwebsite.com"
                className="pop-field min-w-0 flex-1 bg-transparent text-[16px] text-black outline-none placeholder:text-black/35"
              />
              <button type="submit" aria-label="Get my free audit" className="grid size-10 shrink-0 place-items-center rounded-full bg-black text-lime transition active:scale-95">
                <ArrowRight className="size-4" />
              </button>
            </div>
            <p className="mt-3 text-[13px] text-black/60">Reviewed by our specialists. Reply within one business day.</p>
          </form>

          {/* the work, as a strip of three live sites */}
          <button onClick={() => go(() => scrollToId("work"))} style={rise(1)} className="group relative overflow-hidden rounded-[24px] bg-[#111] p-4 text-left ring-1 ring-white/10">
            <span className="grid grid-cols-3 gap-1.5">
              {["bikaneri", "solethreads", "kachori"].map((k) => (
                <span key={k} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-black">
                  <Image src={`/images/poster-${k}-phone.jpg`} alt="" fill sizes="110px" className="object-cover object-top transition-transform duration-700 group-active:scale-105" />
                </span>
              ))}
            </span>
            <span className="mt-3.5 flex items-center justify-between">
              <span>
                <span className="block text-[18px] font-medium tracking-[-0.03em]">Case studies</span>
                <span className="block text-[13px] text-white/45">Live sites we designed and built</span>
              </span>
              <span className="grid size-9 place-items-center rounded-full bg-white/10">
                <ArrowRight className="size-4" />
              </span>
            </span>
          </button>

          <div className="grid grid-cols-3 gap-2" style={rise(2)}>
            {(
              [
                ["services", LayoutGrid, "Services"],
                ["process", Route, "Process"],
                ["faq", MessageCircleQuestion, "FAQ"],
              ] as const
            ).map(([id, I, l]) => (
              <button key={id} onClick={() => go(() => scrollToId(id))} className={clsx("flex flex-col items-start gap-5 rounded-[20px] bg-[#111] p-3.5 text-left ring-1 ring-white/10 transition active:scale-[.98]", active === id && "ring-lime/50")}>
                <I className="size-5 text-lime" />
                <span className="text-[15px] font-medium">{l}</span>
              </button>
            ))}
          </div>

          <div className="mt-auto grid grid-cols-2 gap-2 pt-2" style={rise(3)}>
            <a href={WA_AUDIT} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-[15px] font-semibold text-white">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
            <a href={SITE.phoneHref} className="flex h-12 items-center justify-center gap-2 rounded-full border border-rule-strong text-[15px] font-medium">
              <Phone className="size-4" /> Call us
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export function LandingFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black text-white">
      <div className="container-x py-14 md:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Mark onClick={toTop} className="h-7 w-auto" />
            <p className="mt-5 max-w-[18ch] text-[clamp(1.7rem,3vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.045em]">
              Websites built to <em className="accent text-lime">sell.</em>
            </p>
            <div className="mt-7 grid grid-cols-2 gap-2 sm:flex sm:gap-3">
              <button onClick={audit} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 text-[15px] font-semibold text-black transition hover:bg-white">
                Free audit <ArrowRight className="size-4" />
              </button>
              <a href={WA_AUDIT} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-[15px] font-semibold text-white transition hover:brightness-110">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
            </div>
          </div>

          <nav aria-label="On this page" className="grid grid-cols-2 gap-x-10 gap-y-1 text-[15px]">
            {SECTIONS.map((s) => (
              <button key={s.id} onClick={() => scrollToId(s.id)} className="py-1.5 text-left text-white/60 transition hover:text-white">
                {s.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-[13px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.legal} · Licence {SITE.licence}
          </p>
          <div className="flex items-center gap-5">
            <a href={SITE.phoneHref} className="transition hover:text-white">
              {SITE.phone}
            </a>
            {/* the one link off the page: required next to a lead form, and it opens in its own tab so the visitor stays here */}
            <a href="/privacy" target="_blank" rel="noopener" className="transition hover:text-white">
              Privacy
            </a>
            <button onClick={toTop} className="inline-flex items-center gap-1.5 transition hover:text-white">
              Back to top <ArrowUp className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
