"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Globe, ListChecks, Loader2, ScanSearch, X } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { prefill } from "@/lib/prefill";
import { waLink } from "@/lib/site";
import { submitLead, isPhone, isEmail } from "@/lib/leads";


/**
 * Everything on the Websites page that asks for the enquiry:
 * a CTA row to drop between sections, a floating dock, and a timed popup.
 */

export const WA_AUDIT = waLink("Hi SMEmarket, I'd like a free audit of my website.");
const goAudit = (text = "I'd like a free website audit. ") => prefill("marketing", text, "Free conversion audit");

/** Two buttons, side by side: the free audit (scrolls to the form) and WhatsApp. On phones, two equal halves. */
export function CtaPair({ className = "", center, light }: { className?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3 ${center ? "sm:justify-center" : ""} ${className}`}>
      <button
        onClick={() => goAudit()}
        className={`group inline-flex h-12 items-center justify-center gap-2 rounded-full pl-4 pr-1.5 text-[15px] font-semibold tracking-[-0.01em] transition active:scale-[.98] sm:h-14 sm:justify-start sm:gap-3 sm:pl-6 sm:pr-2 sm:text-[16px] ${light ? "bg-black text-lime hover:bg-[#1a1a1a]" : "bg-lime text-black hover:bg-white"}`}
      >
        <span className="sm:hidden">Free audit</span>
        <span className="hidden sm:inline">Get my free audit</span>
        <span className={`grid size-9 place-items-center rounded-full transition-transform group-hover:translate-x-0.5 sm:size-10 ${light ? "bg-lime text-black" : "bg-black text-lime"}`}>
          <ArrowRight className="size-4" />
        </span>
      </button>
      <a
        href={WA_AUDIT}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-4 text-[15px] font-semibold transition active:scale-[.98] sm:h-14 sm:gap-2.5 sm:px-6 sm:text-[16px] ${light ? "bg-black/10 text-black hover:bg-black/15" : "bg-[#25D366] text-white hover:brightness-110"}`}
      >
        <WhatsAppIcon className="size-5" /> WhatsApp<span className="hidden sm:inline"> us</span>
      </a>
    </div>
  );
}

/** A closing line for a section: a short push, then the two buttons. */
export function CtaRow({ line, sub, className = "" }: { line: string; sub?: string; className?: string }) {
  return (
    <div className={`mt-10 flex flex-col gap-4 rounded-[24px] bg-white/[.03] p-5 ring-1 ring-white/10 sm:mt-16 sm:items-center sm:gap-6 sm:rounded-[28px] sm:px-6 sm:py-9 sm:text-center md:mt-20 md:flex-row md:justify-between md:px-10 md:text-left ${className}`}>
      <div>
        <p className="text-[19px] font-medium leading-tight tracking-[-0.03em] sm:text-[24px] sm:tracking-[-0.035em] md:text-[28px]">{line}</p>
        {sub && <p className="mt-2 hidden text-[15.5px] text-white/55 sm:block">{sub}</p>}
      </div>
      <CtaPair className="shrink-0" center />
    </div>
  );
}

/**
 * Always there.
 * Phones: a full-width bar on the bottom edge, two equal halves, clear of the home indicator;
 * it steps aside while the keyboard is up so it never sits on top of a field.
 * Tablets and up: two equal pills on the right edge.
 */
export function EnquiryDock() {
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const field = (el: EventTarget | null) => el instanceof HTMLElement && el.matches("input:not([type=checkbox]):not([type=radio]), textarea, select, [contenteditable]");
    const on = (e: FocusEvent) => field(e.target) && setTyping(true);
    // focus moving from one field to the next keeps the keyboard up, so wait a beat
    let t = 0;
    const off = () => {
      clearTimeout(t);
      t = window.setTimeout(() => setTyping(field(document.activeElement)), 120);
    };
    document.addEventListener("focusin", on);
    document.addEventListener("focusout", off);
    return () => {
      clearTimeout(t);
      document.removeEventListener("focusin", on);
      document.removeEventListener("focusout", off);
    };
  }, []);
  const pill = "inline-flex items-center justify-center gap-2.5 font-semibold transition md:h-12 md:w-[150px] md:justify-start md:rounded-full md:pl-3.5 md:pr-4 md:text-[14.5px] md:hover:-translate-y-0.5";
  return (
    <div
      id="web-dock"
      className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/10 bg-black/80 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl transition-transform duration-300 md:inset-x-auto md:bottom-6 md:right-6 md:flex md:flex-col md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none ${typing ? "max-md:translate-y-full" : ""} animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_1s_both]`}
    >
      <a href={WA_AUDIT} target="_blank" rel="noopener noreferrer" className={`${pill} h-12 rounded-2xl bg-[#25D366] text-[15px] text-white shadow-[0_14px_34px_-10px_rgba(37,211,102,.75)] hover:brightness-110 active:scale-[.98]`}>
        <WhatsAppIcon className="size-5 shrink-0" />
        WhatsApp
      </a>
      <button onClick={() => goAudit()} className={`${pill} relative h-12 overflow-hidden rounded-2xl bg-lime text-[15px] font-bold text-black shadow-[0_14px_34px_-8px_rgba(212,255,63,.8)] active:scale-[.98] max-md:order-first`}>
        <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 animate-[ctaShine_3.2s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        <Globe className="relative size-5 shrink-0" />
        <span className="relative">Free audit</span>
      </button>
    </div>
  );
}

const CLOSED = "smem-web-popup-closed"; // when they last closed it (ms)
const SENT = "smem-web-lead-sent"; // they've already sent us a lead
const QUIET_MS = 30 * 60 * 1000; // after a close, stay away for half an hour
const blocked = () => {
  try {
    return !!localStorage.getItem(SENT) || Date.now() - Number(localStorage.getItem(CLOSED) || 0) < QUIET_MS;
  } catch {
    return false;
  }
};
const remember = (k: string) => {
  try {
    localStorage.setItem(k, String(Date.now()));
  } catch {}
};

/**
 * Opens 10s after the page opens, on every visit, unless they closed it in the last half hour
 * or have already sent us a lead. Waits while someone is typing in the form; never after a lead is sent.
 * Short form: name, WhatsApp number, website. Sends a real lead.
 */
export function EnquiryPopup({ delay = 10000 }: { delay?: number }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [err, setErr] = useState("");
  const first = useRef<HTMLInputElement>(null);
  const close = () => {
    setOpen(false);
    remember(CLOSED);
  };

  useEffect(() => {
    if (blocked()) return;
    const start = performance.now();
    // only hold off while someone is actually typing in the lead form
    const formInView = () => !!document.activeElement?.closest?.("#ask");
    let t = 0;
    const fire = () => {
      if (blocked()) return;
      // typing in the form right now: try again a little later instead of interrupting
      if (formInView()) {
        t = window.setTimeout(fire, 5000);
        return;
      }
      setOpen(true);
    };
    t = window.setTimeout(fire, delay);
    const leave = (e: MouseEvent) => {
      if (e.clientY <= 0 && performance.now() - start > 6000) fire();
    };
    // anyone who has already sent the lead form is done (the hero's URL bar doesn't count)
    const sent = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("#ask")) remember(SENT);
    };
    document.addEventListener("mouseout", leave);
    document.addEventListener("submit", sent, true);
    return () => {
      clearTimeout(t);
      document.removeEventListener("mouseout", leave);
      document.removeEventListener("submit", sent, true);
    };
  }, [delay]);

  useEffect(() => {
    if (!open) return;
    // with a mouse, put the cursor in the first field; on touch that would throw the keyboard over the offer
    const ft = window.matchMedia("(hover: hover) and (pointer: fine)").matches ? window.setTimeout(() => first.current?.focus(), 350) : 0;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", esc);
    // the page behind stays put while the popup is open
    const root = document.documentElement;
    const was = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      clearTimeout(ft);
      window.removeEventListener("keydown", esc);
      root.style.overflow = was;
    };
  }, [open]);

  // phones: the sheet follows a finger dragging the handle down, and closes past a threshold
  const sheet = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; dy: number } | null>(null);
  const grab = (e: React.PointerEvent) => {
    drag.current = { y: e.clientY, dy: 0 };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const pull = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !sheet.current) return;
    d.dy = Math.max(0, e.clientY - d.y);
    sheet.current.style.transition = "none";
    sheet.current.style.transform = `translateY(${d.dy}px)`;
  };
  const drop = () => {
    const d = drag.current;
    drag.current = null;
    if (!d || !sheet.current) return;
    sheet.current.style.transition = "transform .3s cubic-bezier(.16,1,.3,1)";
    if (d.dy > 110) {
      sheet.current.style.transform = "translateY(110%)";
      setTimeout(close, 220);
    } else sheet.current.style.transform = "";
  };

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.stopPropagation();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) || "").trim();
    if (!v("site")) return setErr("Please add your website address.");
    if (!v("name")) return setErr("Please add your name.");
    if (!isEmail(v("email"))) return setErr("Please add a valid email.");
    if (!isPhone(v("phone"))) return setErr("Please add a phone number we can reach you on.");
    setErr("");
    setState("sending");
    const site = v("site");
    const res = await submitLead({
      type: "marketing",
      name: v("name"),
      phone: v("phone"),
      email: v("email"),
      services: ["Free conversion audit"],
      message: site ? `Free audit request for ${site}` : "Free audit request (no website yet)",
      meta: { source: "webstudio popup", ...(site ? { Website: site } : {}) },
      website: v("website"),
    });
    if (res.ok) {
      remember(SENT);
      setState("done");
    }
    else {
      setState("idle");
      setErr(res.error);
    }
  }

  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="pop-t" className="fixed inset-0 z-[60] flex items-end justify-center overscroll-contain sm:items-center sm:overflow-y-auto sm:p-6">
      <button aria-label="Close" tabIndex={-1} onClick={close} className="fixed inset-0 animate-[pageIn_.4s_ease_both] bg-black/80 backdrop-blur-md" />
      <div
        ref={sheet}
        className="relative max-h-[92dvh] w-full max-w-[1040px] animate-[sheetUp_.5s_cubic-bezier(.16,1,.3,1)_both] overflow-y-auto overscroll-contain rounded-t-[28px] bg-[#0b0b0b] shadow-[0_40px_120px_-30px_rgba(0,0,0,.9)] ring-1 ring-lime/25 sm:my-auto sm:max-h-none sm:animate-[popIn_.7s_cubic-bezier(.16,1,.3,1)_both] sm:overflow-hidden sm:rounded-[30px] lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]"
      >
        {/* phones: a grab handle to swipe the sheet away */}
        <div onPointerDown={grab} onPointerMove={pull} onPointerUp={drop} onPointerCancel={drop} className="sticky top-0 z-10 flex h-7 touch-none items-start justify-center bg-gradient-to-b from-[#0b0b0b] to-transparent pt-2.5 sm:hidden">
          <span className="h-1.5 w-11 rounded-full bg-white/25" />
        </div>
        <button onClick={close} aria-label="Close" className="absolute right-3 top-3 z-20 grid size-11 place-items-center rounded-full bg-black/60 text-white ring-1 ring-white/15 backdrop-blur transition hover:bg-white hover:text-black sm:right-4 sm:top-4 sm:size-10">
          <X className="size-5" />
        </button>

        {/* why act: the result, how the audit works, what it gives you */}
        <div className="relative hidden flex-col justify-center overflow-hidden bg-[radial-gradient(120%_80%_at_20%_0%,rgba(212,255,63,.2),transparent_60%),#101010] p-10 lg:flex">
          <p className="text-[14px] font-medium text-white/60">Our clients have seen up to</p>
          <p className="mt-1 flex items-end gap-3">
            <span className="display text-[104px] leading-[0.8] tracking-[-0.07em] text-lime">10x</span>
            <span className="pb-2 text-[20px] font-medium leading-tight tracking-[-0.03em]">
              higher
              <br />
              conversion rates
            </span>
          </p>

          {/* how the audit works */}
          <ol className="relative mt-10 space-y-6">
            <span aria-hidden className="absolute bottom-5 left-[21px] top-5 w-px bg-gradient-to-b from-lime via-lime/40 to-white/10" />
            {[
              [Globe, "You send your website", "Takes ten seconds. Just the address."],
              [ScanSearch, "Our specialists go through it", "Every page, on phone and desktop, like your customers see it."],
              [ListChecks, "You get your fix list", "Within one business day: what's costing you customers, and what to fix first."],
            ].map(([I, t, d], n) => {
              const Icon = I as typeof Globe;
              return (
                <li key={t as string} className="relative flex animate-[popPin_.6s_cubic-bezier(.16,1,.3,1)_both] gap-4" style={{ animationDelay: `${0.2 + n * 0.15}s` }}>
                  <span className={`relative z-10 grid size-11 shrink-0 place-items-center rounded-2xl ${n === 2 ? "bg-lime text-black" : "bg-[#181818] text-lime ring-1 ring-white/15"}`}>
                    <Icon className="size-5" />
                  </span>
                  <span className="pt-0.5">
                    <span className="block text-[17px] font-medium tracking-[-0.02em]">{t as string}</span>
                    <span className="mt-0.5 block text-[14px] leading-snug text-white/55">{d as string}</span>
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="mt-10 border-t border-white/10 pt-8">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/45">Your audit shows you</p>
            <ul className="mt-3 space-y-2.5 text-[15px] text-white/85">
              {["Exactly where visitors drop off", "What to fix first for more enquiries", "A clear plan, yours to keep"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-lime text-black">
                    <Check className="size-3" strokeWidth={3.5} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* the offer and the form */}
        <div className="relative min-w-0 px-5 pb-[max(24px,env(safe-area-inset-bottom))] pt-1 sm:p-10">
          {state === "done" ? (
            <div className="flex h-full flex-col justify-center gap-4 py-10" role="status">
              <span className="grid size-14 place-items-center rounded-full bg-lime text-black">
                <Check className="size-7" strokeWidth={3} />
              </span>
              <p className="display text-[40px] leading-none">You&apos;re in.</p>
              <p className="max-w-[36ch] text-[16px] leading-relaxed text-white/65">Our specialists are on it. Expect your audit within one business day. Want it sooner? Say hi on WhatsApp.</p>
              <a href={WA_AUDIT} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-[#25D366] px-5 font-semibold text-white">
                <WhatsAppIcon className="size-5" /> WhatsApp us now
              </a>
            </div>
          ) : (
            <>
              {/* a tilted lime strip running edge to edge, "100% free" looping without a seam */}
              <div aria-hidden className="pointer-events-none -mx-5 mt-3 overflow-hidden py-3 sm:-mx-10 sm:-mt-4">
                <div className="-mx-6 -rotate-[2.5deg] bg-lime py-2.5 text-black">
                  <div className="flex w-max animate-[marquee_16s_linear_infinite] motion-reduce:animate-none">
                    {[0, 1].map((half) => (
                      <span key={half} className="flex shrink-0">
                        {Array.from({ length: 8 }, (_, n) => (
                          <span key={n} className="flex items-center gap-4 pr-4 text-[14px] font-extrabold uppercase tracking-[0.14em]">
                            100% free
                            <span className="text-[11px]">✦</span>
                          </span>
                        ))}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <span className="sr-only">100% free.</span>
              <p id="pop-t" className="display mt-4 text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[0.92] sm:mt-5">
                Get your free <em className="accent text-lime">website audit.</em>
              </p>
              <p className="mt-3 max-w-[40ch] text-[15.5px] leading-relaxed text-white/65 sm:mt-4 sm:text-[16px]">
                Our specialists find exactly what&apos;s costing you customers, and show you how to fix it. <span className="text-white">Sent to you within one business day.</span>
              </p>
              <form onSubmit={send} aria-label="Free website audit (popup)" className="mt-5 flex sm:mt-7 flex-col gap-3">
                <div className="grid gap-x-3 gap-y-3.5 sm:grid-cols-2">
                  {[
                    { n: "site", l: "Website URL", t: "url", ac: "url", ph: "yourwebsite.com", wide: true, ref: first, raw: true },
                    { n: "name", l: "Name", t: "text", ac: "name", ph: "Your full name" },
                    { n: "email", l: "Email", t: "email", ac: "email", ph: "you@company.com", raw: true },
                    { n: "phone", l: "Phone number", t: "tel", ac: "tel", ph: "Phone or WhatsApp", wide: true },
                  ].map((f, n, all) => (
                    <label key={f.n} className={`block ${f.wide ? "sm:col-span-2" : ""}`}>
                      <span className="mb-1.5 block text-[13.5px] font-medium text-white/75">{f.l}</span>
                      <input
                        ref={f.ref}
                        name={f.n}
                        type={f.t === "url" ? "text" : f.t}
                        autoComplete={f.ac}
                        placeholder={f.ph}
                        inputMode={f.t === "url" ? "url" : undefined}
                        autoCapitalize={f.raw ? "none" : "words"}
                        autoCorrect="off"
                        spellCheck={false}
                        enterKeyHint={n === all.length - 1 ? "send" : "next"}
                        className="pop-field h-[52px] w-full rounded-2xl bg-white/[.06] px-5 text-[16px] text-white ring-1 ring-white/12 transition placeholder:text-white/30 focus:bg-white/[.09] focus:ring-2 focus:ring-lime/80"
                      />
                    </label>
                  ))}
                </div>
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                {err && <p className="text-[14px] text-[#ff8a6b]">{err}</p>}
                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="group relative mt-2 inline-flex h-[60px] items-center justify-center gap-3 overflow-hidden rounded-full bg-lime text-[17px] font-bold text-black transition hover:scale-[1.02] disabled:opacity-70"
                >
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 animate-[ctaShine_3.2s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                  {state === "sending" ? (
                    <Loader2 className="size-5 animate-spin" />
                  ) : (
                    <>
                      <span className="relative">Get my free audit</span>
                      <span className="relative grid size-9 place-items-center rounded-full bg-black text-lime transition-transform group-hover:translate-x-1">
                        <ArrowRight className="size-4" />
                      </span>
                    </>
                  )}
                </button>
                <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-1 text-[13px] text-white/45">
                  <span className="inline-flex items-center gap-1"><Check className="size-3.5 text-lime" strokeWidth={3} /> No spam</span>
                  <span className="inline-flex items-center gap-1"><Check className="size-3.5 text-lime" strokeWidth={3} /> No obligation</span>
                </p>
                <a href={WA_AUDIT} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center justify-center gap-2 text-[14.5px] text-white/60 transition hover:text-white">
                  <WhatsAppIcon className="size-4 text-[#25D366]" /> or get it on WhatsApp instead
                </a>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
