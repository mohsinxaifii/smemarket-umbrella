"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { getLenis } from "@/components/layout/SmoothScroll";
import { ArrowRight, Check, Globe, Loader2, Lock, Monitor, MonitorSmartphone, Smartphone, X } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { waLink } from "@/lib/site";
import { submitLead, isPhone, isEmail } from "@/lib/leads";
import { SitePreview, type Spec } from "./SitePreview";

/**
 * "Design my website": the visitor types their address, we read their site, Grok designs a new homepage for it in
 * their own logo, fonts and colours, Grok Imagine paints its hero visual from their photos (server/preview.ts), and
 * SitePreview draws it on desktop and phone. A glimpse, not a working site: beside it, their name and WhatsApp
 * number ask us to build it, which is the lead.
 */

type Design = Spec;

const OPEN = "design:open";
/** Opens the studio for this address (from any bar on the page). */
export const openDesign = (url: string) => window.dispatchEvent(new CustomEvent(OPEN, { detail: url }));

/** Every "Design my website" button: brings the nearest address bar into view and puts the cursor in it. */
export function goDesign() {
  const bars = [...document.querySelectorAll<HTMLInputElement>("input[data-design]")];
  const mid = window.innerHeight / 2;
  const bar = bars.sort((a, b) => Math.abs(a.getBoundingClientRect().top - mid) - Math.abs(b.getBoundingClientRect().top - mid))[0];
  if (!bar) return openDesign("");
  bar.scrollIntoView({ behavior: "smooth", block: "center" });
  window.setTimeout(() => bar.focus({ preventScroll: true }), 550);
}

/* ───────────────────────── the bar in the hero ───────────────────────── */

export function DesignBar({ className = "", dark, noSite = true }: { className?: string; dark?: boolean; noSite?: boolean }) {
  const [url, setUrl] = useState("");
  const [warn, setWarn] = useState(false);
  return (
    <div className={`w-full max-w-[600px] ${className}`}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!/\w\.\w/.test(url)) return setWarn(true);
          setWarn(false);
          openDesign(url);
        }}
        className={`flex w-full items-center gap-2 rounded-full bg-white p-2 transition-shadow ${dark ? "shadow-[0_20px_50px_-20px_rgba(0,0,0,.45)] focus-within:!shadow-[0_0_0_4px_rgba(0,0,0,.25)]" : "focus-within:!shadow-[0_0_0_3px_rgba(212,255,63,.8)]"}`}
      >
        <Globe className="ml-4 size-5 shrink-0 text-black/35" />
        <input
          value={url}
          onChange={(e) => (setUrl(e.target.value), setWarn(false))}
          inputMode="url"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          aria-label="Your website address"
          placeholder="yourwebsite.com"
          data-design=""
          className="audit-in min-w-0 flex-1 bg-transparent py-3 text-[17px] text-black outline-none placeholder:text-black/40"
        />
        <button
          type="submit"
          className={`group relative inline-flex h-14 shrink-0 items-center gap-2 overflow-hidden rounded-full px-5 text-[16px] font-semibold tracking-[-0.01em] transition sm:pl-7 ${dark ? "bg-black text-lime hover:bg-[#1a1a1a]" : "bg-lime text-black shadow-[0_0_0_1px_rgba(0,0,0,.08),0_10px_30px_-6px_rgba(212,255,63,.85)] hover:scale-[1.03]"}`}
        >
          <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 animate-[ctaShine_3.2s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
          <span className="relative sm:hidden">Design it</span>
          <span className="relative hidden sm:inline">Design my website</span>
          <span className={`relative grid size-8 place-items-center rounded-full transition-transform group-hover:translate-x-1 ${dark ? "bg-lime text-black" : "bg-black text-lime"}`}>
            <ArrowRight className="size-4" />
          </span>
        </button>
      </form>
      {warn && <p className={`mt-2.5 text-center text-[14px] ${dark ? "text-black/70" : "text-white/70"}`}>Type your website address, like yourbusiness.com</p>}
      {noSite && (
        <button type="button" onClick={() => openDesign("")} className={`mx-auto mt-3 block text-[14px] underline underline-offset-4 transition ${dark ? "text-black/65 decoration-black/25 hover:text-black" : "text-white/55 decoration-white/20 hover:text-white"}`}>
          No website yet? Tell us about your business
        </button>
      )}
    </div>
  );
}

/* ───────────────────────── the studio (overlay) ───────────────────────── */

const STEPS = ["Reading your website", "Finding your logo, fonts and colours", "Writing your new homepage", "Art-directing your hero visual", "Putting it together"];

type State =
  | { s: "closed" }
  | { s: "loading"; domain: string }
  | { s: "unreadable"; domain: string; url: string }
  | { s: "error"; domain: string; message: string }
  | { s: "ready"; d: Design };

async function request(body: Record<string, string>) {
  const res = await fetch("/api/preview", { method: "POST", headers: { "content-type": "application/json", "x-sm": "1" }, body: JSON.stringify(body) });
  const data = (await res.json().catch(() => ({}))) as { unreadable?: boolean; error?: string };
  if (res.status === 422 && data.unreadable) return { unreadable: true as const };
  if (!res.ok) throw new Error(data.error || "We couldn't design it just now. Please try again, or message us on WhatsApp.");
  return data as unknown as Design;
}

export function DesignStudio() {
  const [st, setSt] = useState<State>({ s: "closed" });
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  // phones and tablets: once the "build it" form is on screen, the sticky button below steps aside
  const formRef = useRef<HTMLElement>(null);
  const [formSeen, setFormSeen] = useState(false);
  const ready = st.s === "ready";
  useEffect(() => {
    const el = formRef.current;
    if (!ready || !el) return;
    // "seen" once the form reaches the upper half of the screen, not when its top edge first peeks in
    const io = new IntersectionObserver(([e]) => setFormSeen(e.isIntersecting), { rootMargin: "0px 0px -50% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ready]);
  const run = useRef(0);

  const start = useCallback(async (url: string, extra?: { name: string; about: string }) => {
    const domain = url.replace(/^https?:\/\//i, "").replace(/^www\./i, "").split(/[/?#]/)[0].toLowerCase() || extra?.name || "";
    const mine = ++run.current;
    if (!url.trim() && !extra) return setSt({ s: "unreadable", domain: "", url: "" });
    setSt({ s: "loading", domain });
    setStep(0);
    setSent(false);
    try {
      const r = await request(extra ? { url, ...extra } : { url });
      if (mine !== run.current) return;
      if ("unreadable" in r) setSt({ s: "unreadable", domain, url });
      else setSt({ s: "ready", d: r });
    } catch (e) {
      if (mine === run.current) setSt({ s: "error", domain, message: (e as Error).message });
    }
  }, []);

  useEffect(() => {
    const on = (e: Event) => {
      start(String((e as CustomEvent).detail || ""));
    };
    window.addEventListener(OPEN, on);
    return () => window.removeEventListener(OPEN, on);
  }, [start]);

  // the loading steps move on with time; the last one waits for the answer
  useEffect(() => {
    if (st.s !== "loading") return;
    const t = [2500, 6000, 10000, 32000].map((ms, i) => window.setTimeout(() => setStep(i + 1), ms));
    return () => t.forEach(clearTimeout);
  }, [st.s]);

  const open = st.s !== "closed";
  useEffect(() => {
    if (!open) return;
    document.documentElement.dataset.studio = "open"; // the enquiry popup stays away while this is open
    // the page behind stays put: pause the smooth scroller (it moves the page on wheel even when overflow is hidden)
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    getLenis()?.stop();
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", key);
    return () => {
      delete document.documentElement.dataset.studio;
      root.style.overflow = prev;
      getLenis()?.start();
      window.removeEventListener("keydown", key);
    };
  }, [open]);

  const close = () => {
    run.current++;
    setSt({ s: "closed" });
  };
  if (!open) return null;

  const d = st.s === "ready" ? st.d : null;
  return (
    <div role="dialog" aria-modal="true" aria-label="Your new homepage" data-lenis-prevent className="fixed inset-0 z-[70] flex flex-col bg-[#060606]/95 backdrop-blur-md">
      {/* top bar */}
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
        <span className="grid size-8 place-items-center rounded-full bg-lime text-black">
          <MonitorSmartphone className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold text-white">{d ? `A new homepage for ${d.brand}` : "Designing your new homepage"}</p>
          <p className="truncate text-[12.5px] text-white/50">{d ? d.domain : "domain" in st ? st.domain : ""}</p>
        </div>
        <button onClick={close} aria-label="Close" className="grid size-10 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white">
          <X className="size-5" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:overflow-hidden">
        {/* the glimpse */}
        <div className="relative p-3 sm:p-6 lg:min-h-0 lg:overflow-y-auto">
          {d ? <Glimpse d={d} /> : (
            <div className="mx-auto w-full" style={{ maxWidth: "calc((100svh - 190px) * 16 / 9)" }}>
              <Browser domain={"domain" in st ? st.domain : ""}>
                <div className="relative aspect-video">
                  <Skeleton />
                </div>
              </Browser>
            </div>
          )}
        </div>

        {/* the side panel: progress, then what changed and the "build it" form */}
        <aside ref={formRef} className="border-t border-white/10 p-5 pb-10 sm:p-6 lg:overflow-y-auto lg:border-l lg:border-t-0">
          {st.s === "loading" && <Progress step={step} />}
          {st.s === "unreadable" && <Unreadable domain={st.domain} onSend={(name, about) => start(st.url, { name, about })} />}
          {st.s === "error" && <Failed message={st.message} />}
          {d && <Build d={d} sent={sent} onSent={() => setSent(true)} onAgain={close} />}
        </aside>
      </div>

      {/* phones and tablets: the form sits below the preview, so keep the way to it in reach */}
      {d && !sent && !formSeen && (
        <div className="border-t border-white/10 bg-[#060606] px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 lg:hidden">
          <button
            onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-lime text-[16px] font-semibold text-black active:scale-[.98]"
          >
            Build my new website <ArrowRight className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}

function Progress({ step }: { step: number }) {
  return (
    <div>
      <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-lime">Working on it</p>
      <h2 className="mt-2 text-[24px] font-semibold leading-tight tracking-[-0.02em] text-white">Your new homepage is on its way.</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-white/55">It takes under a minute. We start from your own logo, fonts, colours and photos.</p>
      <ol className="mt-6 space-y-3.5">
        {STEPS.map((t, i) => (
          <li key={t} className={`flex items-center gap-3 text-[15px] transition ${i <= step ? "text-white" : "text-white/35"}`}>
            <span className={`grid size-6 shrink-0 place-items-center rounded-full ${i < step ? "bg-lime text-black" : i === step ? "bg-white/10 text-lime" : "bg-white/[.04]"}`}>
              {i < step ? <Check className="size-3.5" strokeWidth={3} /> : i === step ? <Loader2 className="size-3.5 animate-spin" /> : null}
            </span>
            {t}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Unreadable({ domain, onSend }: { domain: string; onSend: (name: string, about: string) => void }) {
  const [name, setName] = useState("");
  const [about, setAbout] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (name.trim() && about.trim()) onSend(name.trim(), about.trim());
      }}
    >
      {domain ? (
        <>
          <h2 className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-white">We couldn&rsquo;t read {domain}.</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-white/55">Some sites block visitors like us. Tell us two things and we&rsquo;ll design it anyway.</p>
        </>
      ) : (
        <>
          <h2 className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-white">Tell us about your business.</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-white/55">Two things, and we&rsquo;ll design your first homepage in under a minute.</p>
        </>
      )}
      <Field label="Business name" value={name} onChange={setName} placeholder="Oasis Pools" />
      <label className="mt-4 block">
        <span className="text-[13.5px] font-medium text-white/75">What do you do?</span>
        <textarea
          value={about}
          onChange={(e) => setAbout(e.target.value)}
          rows={3}
          maxLength={300}
          placeholder="Pool building and maintenance for villas in Dubai"
          className="mt-1.5 w-full resize-none rounded-xl bg-white/[.06] px-4 py-3 text-[15px] text-white outline-none ring-1 ring-white/12 placeholder:text-white/30 focus:ring-lime/70"
        />
      </label>
      <button className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-lime text-[15.5px] font-semibold text-black transition hover:brightness-95">
        Design my website <ArrowRight className="size-4" />
      </button>
    </form>
  );
}

function Failed({ message }: { message: string }) {
  return (
    <div>
      <h2 className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-white">That didn&rsquo;t work this time.</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-white/60">{message}</p>
      <a
        href={waLink("Hi SMEmarket, I'd like a design for my website.")}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-[15.5px] font-semibold text-white"
      >
        <WhatsAppIcon className="size-5" /> Message a designer
      </a>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text", optional }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; optional?: boolean }) {
  return (
    <label className="mt-4 block">
      <span className="text-[13.5px] font-medium text-white/75">
        {label}
        {optional && <span className="font-normal text-white/40"> (optional)</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 h-12 w-full rounded-xl bg-white/[.06] px-4 text-[15px] text-white outline-none ring-1 ring-white/12 placeholder:text-white/30 focus:ring-lime/70"
      />
    </label>
  );
}

function Build({ d, sent, onSent, onAgain }: { d: Design; sent: boolean; onSent: () => void; onAgain: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [trap, setTrap] = useState("");
  const wa = waLink(`Hi SMEmarket, I just saw the new homepage you designed for ${d.domain} (design ${d.id}). I'd like to talk about building it.`);
  const changes = d.changes.length ? d.changes : ["One clear headline that says what you do", "One main button, always in view", "Your services up front, with photos"];
  return (
    <div>
      <h3 className="text-[13px] font-medium uppercase tracking-[0.12em] text-lime">What we changed</h3>
      <ul className="mt-3 space-y-2.5">
        {changes.map((c) => (
          <li key={c} className="flex gap-2.5 text-[15px] leading-snug text-white/80">
            <Check className="mt-0.5 size-4 shrink-0 text-lime" strokeWidth={3} /> {c}
          </li>
        ))}
      </ul>

      <div className="mt-7 rounded-2xl bg-white/[.04] p-5 ring-1 ring-white/10">
        {sent ? (
          <div>
            <span className="grid size-10 place-items-center rounded-full bg-lime text-black">
              <Check className="size-5" strokeWidth={3} />
            </span>
            <h3 className="mt-3 text-[20px] font-semibold leading-tight text-white">Got it. We&rsquo;ll be in touch.</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-white/60">A designer will message you within one business day to plan the real site with you.</p>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-[15px] font-semibold text-white">
              <WhatsAppIcon className="size-5" /> Talk about it now
            </a>
            <button onClick={onAgain} className="mt-3 w-full text-[14px] text-white/50 hover:text-white">
              Close and try another website
            </button>
          </div>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (name.trim().length < 2) return setErr("Please add your name.");
              if (!isPhone(phone)) return setErr("Please add a WhatsApp number we can reach.");
              if (email && !isEmail(email)) return setErr("That email doesn't look right.");
              setErr("");
              setBusy(true);
              const r = await submitLead({
                type: "marketing",
                name: name.trim(),
                phone: phone.trim(),
                email: email.trim() || undefined,
                business: d.brand,
                services: ["Website design"],
                message: `Wants the homepage from "Design my website" built for ${d.url || d.domain}.`,
                meta: { Form: "Design my website", Website: d.url || d.domain, Design: d.id, source: "webstudio" },
                website: trap,
              });
              setBusy(false);
              if (r.ok) onSent();
              else setErr(r.error);
            }}
          >
            <h3 className="text-[20px] font-semibold leading-tight text-white">Like it? Let&rsquo;s build it.</h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-white/55">Leave your details and a designer will walk you through the full site, free.</p>
            <input value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <Field label="Your name" value={name} onChange={setName} />
            <Field label="WhatsApp number" value={phone} onChange={setPhone} type="tel" placeholder="+971 50 000 0000" />
            <Field label="Email" value={email} onChange={setEmail} type="email" optional />
            {err && <p className="mt-3 text-[14px] text-[#ff8a7a]">{err}</p>}
            <button disabled={busy} className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-lime text-[15.5px] font-semibold text-black transition hover:brightness-95 disabled:opacity-60">
              {busy ? <Loader2 className="size-4 animate-spin" /> : null} Build my new website <ArrowRight className="size-4" />
            </button>
            <p className="mt-3 text-center text-[12.5px] text-white/40">Free. No obligation. We never share your details.</p>
          </form>
        )}
      </div>
    </div>
  );
}

/* ───────────────────────── frames ───────────────────────── */

function Browser({ domain, children }: { domain: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex h-full max-w-[1180px] flex-col overflow-hidden rounded-[14px] bg-[#1b1b1b] p-[5px] ring-1 ring-white/10">
      <div className="flex shrink-0 items-center gap-1.5 px-3 pb-2 pt-1.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto flex h-6 min-w-0 max-w-[340px] flex-1 items-center justify-center gap-1.5 truncate rounded-md bg-white/[.06] px-3 text-[11.5px] text-white/50">
          <Lock className="size-3" /> {domain}
        </span>
        <span className="w-[46px]" />
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-[10px] bg-white">{children}</div>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="absolute inset-0 animate-pulse bg-[#f4f4f2] p-[5%]">
      <div className="flex items-center justify-between">
        <div className="h-5 w-28 rounded bg-black/10" />
        <div className="hidden gap-4 sm:flex">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-3 w-14 rounded bg-black/10" />
          ))}
        </div>
        <div className="h-8 w-24 rounded-full bg-black/10" />
      </div>
      <div className="mt-[8%] grid gap-[5%] sm:grid-cols-2">
        <div>
          <div className="h-3 w-40 rounded bg-black/10" />
          <div className="mt-4 h-9 w-[90%] rounded bg-black/15" />
          <div className="mt-3 h-9 w-[70%] rounded bg-black/15" />
          <div className="mt-5 h-3 w-[80%] rounded bg-black/10" />
          <div className="mt-2 h-3 w-[60%] rounded bg-black/10" />
          <div className="mt-6 flex gap-3">
            <div className="h-10 w-32 rounded-full bg-black/15" />
            <div className="h-10 w-32 rounded-full bg-black/10" />
          </div>
        </div>
        <div className="hidden aspect-[4/3] rounded-2xl bg-black/10 sm:block" />
      </div>
    </div>
  );
}

/* ───────────────────────── the glimpse ───────────────────────── */

/**
 * Large screens: the desktop homepage in a browser, the phone version in a phone leaning on its corner.
 * Phones and tablets: one at a time, with a Phone / Desktop switch; phones open on the phone version.
 */
function Glimpse({ d }: { d: Design }) {
  const [view, setView] = useState<"phone" | "desktop">(() => (typeof window !== "undefined" && window.innerWidth < 640 ? "phone" : "desktop"));
  const phoneFrame = (
    <div className="rounded-[34px] bg-[#111] p-[7px] shadow-[0_40px_80px_-20px_rgba(0,0,0,.95)] ring-1 ring-white/20 lg:rounded-[28px] lg:p-[6px]">
      <div className="relative overflow-hidden rounded-[28px] lg:rounded-[22px]">
        <SitePreview d={d} phone aspect={9 / 19.5} />
      </div>
    </div>
  );
  const browser = (
    <Browser domain={d.domain}>
      <SitePreview d={d} aspect={16 / 10} />
    </Browser>
  );
  return (
    <>
      {/* phones and tablets */}
      <div className="lg:hidden">
        <div role="tablist" aria-label="Preview size" className="mx-auto mb-4 flex w-max rounded-full bg-white/[.06] p-1 ring-1 ring-white/10">
          {(["phone", "desktop"] as const).map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`flex h-9 items-center gap-2 rounded-full px-4 text-[14px] font-medium transition ${view === v ? "bg-white text-black" : "text-white/60 hover:text-white"}`}
            >
              {v === "phone" ? <Smartphone className="size-4" /> : <Monitor className="size-4" />}
              {v === "phone" ? "Phone" : "Desktop"}
            </button>
          ))}
        </div>
        {view === "phone" ? (
          <div key="p" className="mx-auto animate-[pageIn_.5s_cubic-bezier(.16,1,.3,1)_both]" style={{ width: "min(78vw, max(220px, calc((100dvh - 230px) * 9 / 19.5)), 320px)" }}>
            {phoneFrame}
          </div>
        ) : (
          <div key="d" className="mx-auto w-full animate-[pageIn_.5s_cubic-bezier(.16,1,.3,1)_both]" style={{ maxWidth: "max(calc((100dvh - 230px) * 16 / 10), 560px)" }}>
            {browser}
          </div>
        )}
      </div>

      {/* large screens */}
      <div className="mx-auto hidden w-full pb-10 pr-[7%] lg:block" style={{ maxWidth: "calc((100svh - 170px) * 16 / 10)" }}>
        <div className="relative">
          <div className="animate-[pageIn_.9s_cubic-bezier(.16,1,.3,1)_both]">{browser}</div>
          <div className="absolute -bottom-10 -right-[7%] w-[23%] animate-[pageIn_1s_cubic-bezier(.16,1,.3,1)_.25s_both]">{phoneFrame}</div>
        </div>
      </div>
    </>
  );
}
