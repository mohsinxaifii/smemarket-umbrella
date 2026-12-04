"use client";
import { useState } from "react";
import clsx from "clsx";
import { BadgeCheck, FileCheck2, Lock, MapPin, MessagesSquare, ShieldCheck, UserCheck } from "lucide-react";

type Part = "badge" | "name" | "figures" | "ask";

/** What protects you, each pinned to the part of a listing it's about. */
const NOTES: { part: Part; icon: typeof ShieldCheck; t: string; d: string; side: "l" | "r" }[] = [
  { part: "badge", icon: ShieldCheck, t: "Reviewed before it goes live", d: "Every listing is checked by our team. A form alone never publishes one.", side: "l" },
  { part: "figures", icon: FileCheck2, t: "Figures backed by documents", d: "Sales and profit are checked against bank statements, VAT returns or the books.", side: "l" },
  { part: "name", icon: Lock, t: "Your name stays private", d: "Buyers see the industry, area and figures. The name comes later, to serious buyers only.", side: "r" },
  { part: "ask", icon: MessagesSquare, t: "Buyers ask us, not you", d: "Every question comes to our team first. Sellers only meet buyers we've spoken to.", side: "r" },
];

/**
 * One listing in the middle, with what keeps a deal safe pinned around it. Point at a note and the part of
 * the listing it's about lights up (and the other way round). Nothing plays on a timer.
 */
export default function DealFlow() {
  const [on, setOn] = useState<Part | null>(null);
  const hl = (p: Part) => clsx("rounded-xl transition duration-300", on === p ? "bg-[#e9f1c9] ring-2 ring-ink" : on ? "opacity-40" : "");
  const bind = (p: Part) => ({ onMouseEnter: () => setOn(p), onMouseLeave: () => setOn(null), onFocus: () => setOn(p), onBlur: () => setOn(null), onClick: () => setOn((x) => (x === p ? null : p)) });

  const note = (n: (typeof NOTES)[number]) => {
    const I = n.icon;
    const active = on === n.part;
    return (
      <button key={n.part} {...bind(n.part)} className={clsx("group relative w-full rounded-[18px] p-3.5 text-left sm:rounded-[22px] sm:p-5 transition duration-300", active ? "bg-ink text-paper" : "bg-card ring-1 ring-rule hover:ring-ink/30", n.side === "l" ? "lg:text-right" : "")}>
        <span className={clsx("flex items-center gap-3", n.side === "l" && "lg:flex-row-reverse")}>
          <span className={clsx("grid size-10 shrink-0 place-items-center rounded-xl transition-colors", active ? "bg-lime text-ink" : "bg-paper-2")}>
            <I className="size-[18px]" />
          </span>
          <span className="text-[17px] font-semibold leading-snug md:text-[18px]">{n.t}</span>
        </span>
        <span className={clsx("mt-2 text-[15px] leading-relaxed", active ? "block text-paper/75" : "hidden text-ink-2 sm:block")}>{n.d}</span>
        {/* the pin line toward the listing */}
        <span aria-hidden className={clsx("absolute top-1/2 hidden h-[2px] w-8 transition-colors lg:block", n.side === "l" ? "-right-8" : "-left-8", active ? "bg-ink" : "bg-ink/15")}>
          <span className={clsx("absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full transition-colors", n.side === "l" ? "-right-1" : "-left-1", active ? "bg-lime ring-2 ring-ink" : "bg-ink/25")} />
        </span>
      </button>
    );
  };

  return (
    <section className="section-y bg-paper-2">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="label">Trust, built in</p>
          <h2 className="display mt-4 text-section">Everything that keeps a deal safe, on one listing.</h2>
          <p className="mt-4 hidden text-[17px] leading-relaxed text-ink-2 sm:block md:text-[19px]">Point at a note to see where it lives on the listing.</p>
        </div>

        <div className="mt-10 grid items-center gap-4 md:mt-14 lg:grid-cols-[1fr_minmax(0,420px)_1fr] lg:gap-14">
          <div className="order-2 grid gap-3 lg:order-1 lg:gap-24">{NOTES.filter((n) => n.side === "l").map(note)}</div>

          {/* the listing */}
          <div className="order-1 rounded-[28px] bg-card p-5 shadow-[0_50px_100px_-50px_rgba(21,19,15,.55)] ring-1 ring-rule md:p-7 lg:order-2">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-paper-2 px-3 py-1 text-[13px] font-semibold">Beauty & grooming</span>
              <span {...bind("badge")} className={clsx("flex cursor-default items-center gap-1.5 px-2.5 py-1 text-[13px] font-semibold", hl("badge"))}>
                <BadgeCheck className="size-4" /> Reviewed
              </span>
            </div>

            <div {...bind("name")} className={clsx("-mx-2 mt-5 cursor-default px-2 py-1.5", hl("name"))}>
              <p className="text-[13px] text-muted">Business name</p>
              <p className="flex items-center gap-2 text-[24px] font-semibold tracking-tight">
                <span className="select-none blur-[7px]">Kept private</span>
                <Lock className="size-4 text-muted" />
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[14px] text-muted">
                <MapPin className="size-3.5" /> JLT, Dubai
              </p>
            </div>

            <div className="mt-4 rounded-2xl bg-paper-2 p-4">
              <p className="text-[13px] text-muted">Asking price</p>
              <p className="text-[30px] font-semibold tracking-tight">AED 400,000</p>
            </div>

            <div {...bind("figures")} className={clsx("-mx-2 mt-3 cursor-default p-2", hl("figures"))}>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  ["500K", "Revenue"],
                  ["100K", "Profit"],
                  ["4x", "Multiple"],
                ].map(([v, k]) => (
                  <span key={k} className="rounded-2xl border border-rule bg-card py-3">
                    <span className="block text-[19px] font-semibold">{v}</span>
                    <span className="block text-[12px] text-muted">{k}</span>
                  </span>
                ))}
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-[13px] text-ink-2">
                <FileCheck2 className="size-3.5" /> Bank statements and VAT returns on file
              </p>
            </div>

            <div {...bind("ask")} className={clsx("-mx-2 mt-3 cursor-default p-2", hl("ask"))}>
              <span className="flex h-12 items-center justify-center gap-2 rounded-xl bg-ink text-[15px] font-semibold text-paper">
                <UserCheck className="size-4 text-lime" /> Ask SMEmarket about this business
              </span>
            </div>
          </div>

          <div className="order-3 grid gap-3 lg:gap-24">{NOTES.filter((n) => n.side === "r").map(note)}</div>
        </div>
      </div>
    </section>
  );
}
