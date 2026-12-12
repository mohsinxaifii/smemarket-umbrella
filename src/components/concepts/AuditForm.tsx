"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Loader2, Plus } from "lucide-react";
import { submitLead, isEmail, isPhone } from "@/lib/leads";
import { WhatsAppPending } from "@/components/forms/LeadForm";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { WA_AUDIT } from "./Enquire";

const TOPICS = ["New website", "Redesign", "Online store", "Landing pages", "Custom build", "Other"];

/**
 * The Websites page's own enquiry form: short on purpose.
 * Website, name, phone, optional email; what they need as one swipeable row of chips;
 * a note only if they want one (or another part of the page drops text in).
 * Listens to the same prefill event as the shared LeadForm, so a "Get a quote" card can fill it in.
 */
type FormCopy = {
  /** The chips under "What do you need?"; the first is sent when none is picked. */
  topics?: string[];
  /** What they want to talk about, for the lead's message ("a new website"). */
  subject?: string;
  button?: string;
  who?: string;
  note?: string;
  wa?: string;
  /** The label over the website field. */
  siteLabel?: string;
  sitePlaceholder?: string;
  /** Ask for an email too (optional field). Off keeps the form short. */
  email?: boolean;
};

export default function AuditForm({ source, topics = TOPICS, subject = "a new website", button = "Talk to a project lead", who = "A project lead", note: notePh = "What you sell, and what you want the site to do more of.", wa: waHref = WA_AUDIT, siteLabel = "Your website", sitePlaceholder = "yourwebsite.com", email = true }: { source: string } & FormCopy) {
  const [picked, setPicked] = useState<string[]>([]);
  const [note, setNote] = useState(false);
  const [err, setErr] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [wa, setWa] = useState<string | null>(null);
  const [first, setFirst] = useState("");
  const msg = useRef<HTMLTextAreaElement>(null);
  const site = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const on = (e: Event) => {
      const { text, topic, site: given } = (e as CustomEvent<{ text?: string; topic?: string; site?: string }>).detail;
      if (given && site.current) site.current.value = given;
      if (topic && topics.includes(topic)) setPicked((s) => (s.includes(topic) ? s : [...s, topic]));
      if (text) {
        setNote(true);
        requestAnimationFrame(() => {
          if (msg.current) msg.current.value = text;
        });
      }
      // with a mouse, start them on the first field; on touch the keyboard would jump up mid-scroll
      // (and when they already gave their site, start them on their name)
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setTimeout(() => (given ? nameRef.current : site.current)?.focus({ preventScroll: true }), 900);
    };
    window.addEventListener("smem:prefill-marketing", on);
    return () => window.removeEventListener("smem:prefill-marketing", on);
  }, [topics]);

  const toggle = (t: string) => setPicked((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) || "").trim();
    const bad: Record<string, string> = {};
    if (!v("name")) bad.name = "Please add your name.";
    if (!isPhone(v("phone"))) bad.phone = "Add a phone or WhatsApp number we can reach you on.";
    if (v("email") && !isEmail(v("email"))) bad.email = "That email doesn't look right.";
    setErr(bad);
    if (Object.keys(bad).length) {
      (e.currentTarget.querySelector("[aria-invalid='true']") as HTMLElement | null)?.focus();
      return;
    }
    setState("sending");
    setFirst(v("name").split(" ")[0]);
    const res = await submitLead({
      type: "marketing",
      name: v("name"),
      phone: v("phone"),
      email: v("email"),
      services: picked.length ? picked : [topics[0]],
      message: v("message") || (v("site") ? `Wants to talk about ${subject} for ${v("site")}` : `Wants to talk about ${subject}${subject === "a new website" ? " (no website yet)" : ""}`),
      meta: { source, ...(v("site") ? { Website: v("site") } : {}) },
      website: v("website"),
    });
    if (res.ok) {
      setWa(res.whatsapp ?? null);
      setState("done");
    } else {
      setState("idle");
      setErr({ form: res.error });
    }
  }

  if (state === "done" && wa) return <WhatsAppPending href={wa} name={first} />;
  if (state === "done")
    return (
      <div className="flex animate-[pageIn_.6s_cubic-bezier(.16,1,.3,1)_both] flex-col items-start gap-4 py-4" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-lime text-black">
          <Check className="size-7" strokeWidth={3} />
        </span>
        <p className="display text-[36px] leading-none">You&apos;re in{first ? `, ${first}` : ""}.</p>
        <p className="max-w-[36ch] text-[16px] leading-relaxed text-white/65">{who} will be in touch within one business day. Want it sooner? Say hi on WhatsApp.</p>
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-5 font-semibold text-white">
          <WhatsAppIcon className="size-5" /> WhatsApp us now
        </a>
      </div>
    );

  const field = "pop-field h-12 w-full rounded-2xl bg-white/[.06] px-4 text-[16px] text-white ring-1 ring-white/12 transition placeholder:text-white/30 focus:bg-white/[.09] focus:ring-2 focus:ring-lime/80 sm:h-[52px] sm:px-5";
  const label = "mb-1.5 block text-[13px] font-medium text-white/70";
  const bad = (k: string) => (err[k] ? <span className="mt-1 block text-[12.5px] text-[#ff8a6b]">{err[k]}</span> : null);

  return (
    <form onSubmit={send} noValidate aria-label={button} className="flex flex-col gap-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      {/* what they need: one swipe row on phones, wraps from tablets up */}
      {/* min-w-0: a fieldset otherwise grows to fit its widest child and spills out of the card */}
      <fieldset className="min-w-0">
        <legend className={label}>What do you need?</legend>
        <div className="-mx-6 flex gap-2 overflow-x-auto overscroll-x-contain px-6 pb-1 [scrollbar-width:none] [mask-image:linear-gradient(to_right,transparent,#000_24px,#000_calc(100%-40px),transparent)] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:[mask-image:none]">
          {topics.map((t) => {
            const on = picked.includes(t);
            return (
              <button
                type="button"
                key={t}
                onClick={() => toggle(t)}
                aria-pressed={on}
                className={`flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[14px] transition ${on ? "bg-white text-black" : "text-white/75 ring-1 ring-white/15 hover:ring-white/40"}`}
              >
                {on && <Check className="size-3.5" strokeWidth={3} />}
                {t}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className={label}>
            {siteLabel} <span className="font-normal text-white/35">(if you have one)</span>
          </span>
          <input ref={site} name="site" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="next" placeholder={sitePlaceholder} className={field} />
        </label>
        <label className="block">
          <span className={label}>Name</span>
          <input ref={nameRef} name="name" autoComplete="name" autoCapitalize="words" enterKeyHint="next" placeholder="Your full name" aria-invalid={!!err.name} className={field} />
          {bad("name")}
        </label>
        <label className="block">
          <span className={label}>Phone / WhatsApp</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="next" placeholder="Your number" aria-invalid={!!err.phone} className={field} />
          {bad("phone")}
        </label>
        {email && <label className="block sm:col-span-2">
          <span className={label}>
            Email <span className="font-normal text-white/35">(optional)</span>
          </span>
          <input name="email" type="email" autoComplete="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint={note ? "next" : "send"} placeholder="you@company.com" aria-invalid={!!err.email} className={field} />
          {bad("email")}
        </label>}
      </div>

      {note ? (
        <label className="block animate-[cxRise_.4s_cubic-bezier(.16,1,.3,1)_both]">
          <span className={label}>
            A note <span className="font-normal text-white/35">(optional)</span>
          </span>
          <textarea ref={msg} name="message" rows={3} placeholder={notePh} className={`${field} h-auto resize-none py-3`} />
        </label>
      ) : (
        <button type="button" onClick={() => setNote(true)} className="inline-flex w-fit items-center gap-1.5 text-[14px] font-medium text-white/60 transition hover:text-white">
          <Plus className="size-4" /> Add a note
        </button>
      )}

      {err.form && (
        <p className="rounded-xl bg-[#ff8a6b]/10 px-4 py-3 text-[14px] text-[#ff8a6b]" role="alert">
          {err.form}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="group relative mt-1 inline-flex h-14 items-center justify-center gap-3 overflow-hidden rounded-full bg-lime text-[16.5px] font-bold text-black transition hover:scale-[1.01] active:scale-[.99] disabled:opacity-70 sm:h-[60px]"
      >
        <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 animate-[ctaShine_3.2s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        {state === "sending" ? (
          <Loader2 className="size-5 animate-spin" />
        ) : (
          <>
            <span className="relative">{button}</span>
            <span className="relative grid size-9 place-items-center rounded-full bg-black text-lime transition-transform group-hover:translate-x-1">
              <ArrowRight className="size-4" />
            </span>
          </>
        )}
      </button>
      <p className="text-center text-[13px] text-white/45">We reply within one business day.</p>
    </form>
  );
}
