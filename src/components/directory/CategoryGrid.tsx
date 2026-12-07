"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Briefcase,
  Calculator,
  Hammer,
  Landmark,
  Megaphone,
  Monitor,
  Scale,
  Truck,
  Users,
} from "lucide-react";
import { DIRECTORY_GROUPS } from "@/lib/site";
import { getLenis } from "@/components/layout/SmoothScroll";

export const GROUP_ICON: Record<string, typeof Briefcase> = {
  pro: Briefcase,
  accounting: Calculator,
  marketing: Megaphone,
  legal: Scale,
  fitout: Hammer,
  finance: Landmark,
  it: Monitor,
  people: Users,
  logistics: Truck,
};

/**
 * Every horizontal with its verticals underneath, as calm cards (no photos, so nine of them stay easy to scan).
 * Tap a vertical and the search at the top of the page runs it. On phones each card folds shut, so nine
 * of them are one short list; tap a name to open it.
 */
export default function CategoryGrid() {
  const [open, setOpen] = useState<string | null>(null);
  const pick = (label: string, q: string) => {
    window.dispatchEvent(
      new CustomEvent("smem:dir-search", { detail: { label, q } }),
    );
    const el = document.getElementById("dir-q");
    const l = getLenis();
    if (el && l) l.scrollTo(el, { offset: -160, duration: 1 });
    else el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  return (
    <div className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-4">
      {DIRECTORY_GROUPS.map((g, i) => {
        const Icon = GROUP_ICON[g.slug];
        return (
          <div
            key={g.slug}
            style={{
              animation: `pageIn .6s cubic-bezier(.16,1,.3,1) ${i * 40}ms both`,
            }}
            className="group rounded-[22px] border border-white/10 bg-card p-4 transition sm:p-5 duration-300 hover:border-lime/40 md:rounded-[26px] md:p-6"
          >
            <button
              type="button"
              aria-expanded={open === g.slug}
              onClick={() => setOpen(open === g.slug ? null : g.slug)}
              className="flex w-full items-center gap-3 text-left sm:pointer-events-none"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-lime/10 text-lime ring-1 ring-lime/20 transition-colors duration-300 group-hover:bg-lime group-hover:text-black">
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className="min-w-0">
                <span className="block text-[18px] font-medium leading-tight tracking-tight md:text-[19px]">
                  {g.name}
                </span>
                <span className="block text-[14px] text-muted">{g.hint}</span>
              </span>
              <ChevronDown
                className={`ml-auto size-5 shrink-0 text-white/40 transition-transform duration-300 sm:hidden ${open === g.slug ? "rotate-180 text-lime" : ""}`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] sm:grid-rows-[1fr] ${open === g.slug ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="min-h-0 overflow-hidden">
                <ul className="mt-5 border-t border-white/[0.07] pt-2">
                  {g.items.map((v) => (
                    <li key={v.label}>
                      <button
                        type="button"
                        onClick={() => pick(v.label, v.q)}
                        className="group/v flex w-full items-center justify-between gap-3 rounded-lg py-2 text-left text-[15px] text-ink-2 transition-colors hover:text-lime"
                      >
                        {v.label}
                        <ArrowUpRight className="size-4 shrink-0 text-white/25 transition-all group-hover/v:rotate-45 group-hover/v:text-lime" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
