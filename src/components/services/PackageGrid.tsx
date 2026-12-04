"use client";
import { useState } from "react";
import clsx from "clsx";
import { ArrowDownRight, Check } from "lucide-react";
import { PACKAGES, PACKAGE_CATS } from "@/lib/offers";
import { prefill } from "@/lib/prefill";

/**
 * The packages, filterable by category. Tap "Request" on one and it lands in the form below, ready to send.
 */
export default function PackageGrid({ form = "marketplace" }: { form?: string }) {
  const [cat, setCat] = useState<string>("All");
  const shown = cat === "All" ? PACKAGES : PACKAGES.filter((p) => p.cat === cat);
  const cats = ["All", ...PACKAGE_CATS];

  return (
    <div>
      <div role="tablist" aria-label="Package categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden">
        {cats.map((c) => {
          const n = c === "All" ? PACKAGES.length : PACKAGES.filter((p) => p.cat === c).length;
          const on = c === cat;
          return (
            <button
              key={c}
              role="tab"
              aria-selected={on}
              onClick={() => setCat(c)}
              className={clsx("flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[15px] font-semibold transition", on ? "border-ink bg-ink text-paper" : "border-rule-strong hover:border-ink")}
            >
              {c}
              <span className={clsx("rounded-full px-1.5 text-[12px] tabular-nums", on ? "bg-lime text-ink" : "bg-paper-2 text-muted")}>{n}</span>
            </button>
          );
        })}
      </div>

      <div key={cat} className="mt-6 grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {shown.map((p, k) => (
          <article
            key={p.name}
            style={{ animation: `pageIn .6s cubic-bezier(.16,1,.3,1) ${k * 50}ms both` }}
            className="group flex flex-col rounded-[20px] bg-card p-4 ring-1 sm:rounded-[24px] sm:p-6 ring-rule transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(21,19,15,.5)] hover:ring-ink"
          >
            <p className="text-[13px] font-semibold text-muted">{p.cat}</p>
            <h3 className="mt-1 text-[19px] font-semibold sm:mt-1.5 sm:text-[22px] leading-tight tracking-tight">{p.name}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{p.line}</p>
            <ul className="mt-4 hidden space-y-1.5 border-t border-rule pt-4 sm:block">
              {p.includes.map((x) => (
                <li key={x} className="flex items-start gap-2 text-[14px]">
                  <Check className="mt-0.5 size-4 shrink-0 text-ink/50" /> {x}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center justify-between gap-3 pt-4 sm:pt-6">
              <span className="text-[13px] font-semibold text-muted"><span className="sm:hidden">Fixed price</span><span className="hidden sm:inline">Fixed price, quoted upfront</span></span>
              <button
                onClick={() => prefill(form, `I'd like the ${p.name} package.`, p.cat)}
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 text-[14px] font-semibold text-paper transition group-hover:bg-lime group-hover:text-ink"
              >
                Request <ArrowDownRight className="size-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
