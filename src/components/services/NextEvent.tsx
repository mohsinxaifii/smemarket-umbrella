"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ArrowUpRight, CalendarDays, Check, Laptop, MapPin, Ticket } from "lucide-react";
import { NEXT_EVENT as E } from "@/lib/offers";
import { prefill } from "@/lib/prefill";

/**
 * The next live session, in full: date, place, the session (or a picker when there are several),
 * what you build and who teaches. Once the day has passed it turns into a "next date coming" note.
 */
export default function NextEvent() {
  const [past, setPast] = useState(false);
  const [s, setS] = useState(0);
  useEffect(() => setPast(Date.now() > new Date(E.ends).getTime()), []);
  const ses = E.sessions[s];

  if (past)
    return (
      <div className="rounded-[28px] bg-paper-2 p-6 text-ink md:p-10">
        <p className="text-[14px] font-medium text-lime">{E.name}</p>
        <h3 className="display mt-2 text-[clamp(1.8rem,3vw,2.6rem)]">The next academy date is coming soon.</h3>
        <p className="mt-3 max-w-xl text-[17px] text-ink/70">Join the list below and you&apos;ll hear first.</p>
        <button onClick={() => prefill("training", "Please let me know the next Grok Bot Academy date.")} className="mt-6 inline-flex h-12 items-center gap-2 rounded-[12px] bg-lime px-5 text-[15px] font-medium text-black">
          Get the next date <ArrowUpRight className="size-4" />
        </button>
      </div>
    );

  return (
    <div className="overflow-hidden rounded-[28px] bg-paper-2 text-ink md:rounded-[32px]">
      <div className="grid gap-8 p-5 md:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        {/* the event */}
        <div>
          <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wide text-lime">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-lime" />
            </span>
            {E.name} · next session · limited seats
          </p>
          <h3 className="display mt-3 text-[clamp(1.8rem,3vw,2.6rem)]">{E.date}</h3>
          <ul className="mt-6 grid gap-2.5 text-[15px] md:text-[16px]">
            <li className="flex items-start gap-3">
              <CalendarDays className="mt-0.5 size-4 shrink-0 text-lime" /> {E.sessions.map((x) => `${x.t} ${x.time}`).join(" · ")}
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-lime" />
              <a href={E.map} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                {E.venue}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Ticket className="mt-0.5 size-4 shrink-0 text-lime" /> {E.refund}.
            </li>
          </ul>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={E.url} target="_blank" rel="noopener" className="group inline-flex h-14 items-center justify-center gap-2 rounded-[12px] bg-lime px-6 text-[16px] font-medium text-black transition hover:brightness-95">
              Book your seat <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>
            <button onClick={() => prefill("training", "I'd like to know more about Grok Bot Academy.")} className="inline-flex h-14 items-center justify-center rounded-[12px] border border-ink/25 px-6 text-[16px] font-medium transition hover:border-ink">
              Ask a question
            </button>
          </div>

          <div className="mt-8 hidden border-t border-rule-dark pt-6 sm:block">
            <p className="text-[13px] font-medium uppercase tracking-wide text-ink/50">Who teaches</p>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {E.speakers.map((p) => (
                <li key={p.n} className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper/10 text-[14px] font-medium">
                    {p.n
                      .split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-medium">{p.n}</span>
                    <span className="block text-[13px] leading-snug text-ink/55">{p.r}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* the two sessions: pick one */}
        <div className="rounded-[22px] bg-paper p-4 text-ink md:p-6">
          {E.sessions.length === 1 ? (
            <div className="flex items-baseline justify-between gap-3 rounded-2xl bg-paper-2 px-4 py-3">
              <span className="text-[16px] font-medium">{ses.t}</span>
              <span className="text-[14px] text-muted">{ses.time}</span>
            </div>
          ) : (
          <div role="tablist" className="relative grid grid-cols-2 rounded-full bg-paper-2 p-1">
            <span className={clsx("absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-[0_0_24px_-6px_rgba(255,255,255,.5)] transition-transform duration-500 ease-out-expo", s === 1 && "translate-x-full")} />
            {E.sessions.map((x, i) => (
              <button key={x.t} role="tab" aria-selected={s === i} onClick={() => setS(i)} className={clsx("relative z-10 rounded-full px-2 py-2.5 text-center transition-colors", s === i ? "text-black" : "text-ink/70 hover:text-ink")}>
                <span className="block text-[14px] font-medium">{x.t}</span>
                <span className={clsx("block text-[12px]", s === i ? "text-black/60" : "text-muted")}>{x.time}</span>
              </button>
            ))}
          </div>
          )}

          <div key={s} className="animate-[pageIn_.5s_cubic-bezier(.16,1,.3,1)_both]">
            <p className="mt-5 text-[14px] text-muted">Best if you&apos;re</p>
            <p className="text-[17px] font-medium">{ses.best}</p>

            <ol className="mt-5 border-l-2 border-ink/10 pl-4">
              {ses.agenda.map(([t, d], i) => (
                <li key={t} className="relative pb-4 last:pb-0" style={{ animation: `pageIn .5s cubic-bezier(.16,1,.3,1) ${100 + i * 80}ms both` }}>
                  <span className="absolute -left-[23px] top-1 size-3 rounded-full bg-lime ring-2 ring-ink" />
                  <span className="block text-[13px] font-medium tabular-nums text-muted">{t}</span>
                  <span className="block text-[16px] font-medium leading-snug">{d}</span>
                </li>
              ))}
            </ol>

            <p className="mt-5 flex items-center gap-2 rounded-xl bg-paper-2 px-3 py-2.5 text-[14px]">
              <Laptop className="size-4 shrink-0" /> Bring: {ses.bring}
            </p>
          </div>

          <p className="mt-5 text-[13px] font-medium uppercase tracking-wide text-muted">You build, on your own work</p>
          <ul className="mt-2 space-y-1.5">
            {E.builds.map((b) => (
              <li key={b} className="flex items-start gap-2 text-[14px] font-medium">
                <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-paper-2 text-lime">
                  <Check className="size-2.5" strokeWidth={3.5} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Days, hours and minutes until the first session starts (9am Dubai time on the day). */
function useCountdown(startIso: string) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(new Date(startIso).getTime() - Date.now());
    tick();
    const t = setInterval(tick, 30_000);
    return () => clearInterval(t);
  }, [startIso]);
  return left;
}

/** The top of the Training page: the next Grok Bot Academy session, front and centre, with a live countdown. */
export function EventHero() {
  const left = useCountdown(E.starts);
  const past = left !== null && Date.now() > new Date(E.ends).getTime();
  const parts =
    left !== null && left > 0
      ? [
          [Math.floor(left / 86_400_000), "days"],
          [Math.floor((left / 3_600_000) % 24), "hours"],
          [Math.floor((left / 60_000) % 60), "min"],
        ]
      : null;

  return (
    <section className="relative overflow-hidden bg-paper-2 pb-12 pt-[108px] text-ink md:pb-20 md:pt-[132px]">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <p className="flex animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_both] items-center gap-2 text-[14px] font-medium text-ink/70">
            Training & Upskilling <span className="text-ink/30">·</span> <span className="text-lime">{E.name}</span>
          </p>
          <h1 className="display mt-4 animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.1s_both] text-[clamp(2.6rem,min(5.8vw,10vh),5.4rem)]">
            Grok Bot <span className="text-lime">Academy.</span>
          </h1>
          <p className="mt-4 max-w-xl animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.2s_both] text-[17px] leading-relaxed text-ink/75 md:text-[20px]">
            Learn how to improve your business with AI agents. {E.line} {E.who}
          </p>

          {!past && (
            <div className="mt-7 animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.3s_both]">
              <p className="flex items-center gap-2 text-[14px] font-medium">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-lime" />
                </span>
                {E.date} · Dubai · limited seats
              </p>
              {parts && (
                <div className="mt-3 flex gap-2">
                  {parts.map(([n, l]) => (
                    <span key={l} className="min-w-[78px] rounded-2xl bg-paper/[.07] px-3 py-2.5 text-center ring-1 ring-paper/10">
                      <span className="block text-[28px] font-medium leading-none tabular-nums tracking-tight">{String(n).padStart(2, "0")}</span>
                      <span className="mt-1 block text-[12px] text-ink/55">{l}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="mt-8 flex animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.4s_both] flex-col gap-3 sm:flex-row">
            <a href={E.url} target="_blank" rel="noopener" className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-lime px-7 text-[16px] font-medium text-black transition hover:brightness-95">
              {past ? "See the academy" : "Book your seat"} <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>
            <a href="#next" className="inline-flex h-14 items-center justify-center rounded-full border border-ink/25 px-7 text-[16px] font-medium transition hover:border-ink">
              See the agenda
            </a>
          </div>
        </div>

        <div className="relative animate-[pageIn_1s_cubic-bezier(.16,1,.3,1)_.2s_both]">
          <div className="relative aspect-[16/11] overflow-hidden rounded-[24px] sm:aspect-[4/3.4] sm:rounded-[32px]">
            <Image src="/images/event-room.jpg" alt="Business owners at their screens in a Dubai training room" fill priority quality={90} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
          {/* the two sessions, at a glance */}
          <div className={`absolute -bottom-6 left-3 right-3 grid gap-2 sm:left-6 sm:right-auto ${E.sessions.length > 1 ? "grid-cols-2 sm:w-[360px]" : "sm:w-[220px]"}`}>
            {E.sessions.map((x) => (
              <span key={x.t} className="rounded-2xl bg-paper p-3 text-ink shadow-[0_20px_40px_-20px_rgba(0,0,0,.6)]">
                <span className="block text-[14px] font-medium">{x.t}</span>
                <span className="block text-[13px] text-muted">{x.time}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
