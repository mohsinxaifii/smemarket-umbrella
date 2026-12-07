"use client";
import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import type { Offer } from "@/lib/offers";
import { Reveal } from "@/components/ui/Reveal";

/**
 * The marketing services as a plain list of names. Nothing else shows until you point at one:
 * the others fade back, its name slides over, a lime rule draws under it and its one-line summary
 * opens beneath. Touch screens show the summary all the time.
 */
export default function ServiceList({ items }: { items: Offer[] }) {
  const [on, setOn] = useState<number | null>(null);

  return (
    <Reveal as="ol" className="border-t border-white/10" stagger={0.06}>
      {items.map((o, i) => {
        const me = on === i;
        const dim = on !== null && !me;
        return (
          <li key={o.slug} data-reveal onPointerEnter={() => setOn(i)} onPointerLeave={() => setOn(null)}>
            <Link href={`/marketing/${o.slug}`} onFocus={() => setOn(i)} onBlur={() => setOn(null)} className="group relative block border-b border-white/10 py-5 outline-none md:py-6">
              <span aria-hidden className={clsx("absolute inset-x-0 -bottom-px h-px origin-left bg-lime transition-transform duration-700 ease-out-expo", me ? "scale-x-100" : "scale-x-0")} />

              <span className="flex items-center gap-4 md:gap-8">
                <span className={clsx("w-7 shrink-0 text-[13px] tabular-nums transition-colors duration-500 md:w-10 md:text-[14px]", me ? "text-lime" : dim ? "text-white/15" : "text-white/35")}>{String(i + 1).padStart(2, "0")}</span>
                <span
                  className={clsx(
                    "min-w-0 flex-1 text-[clamp(1.35rem,2.3vw,2rem)] font-medium leading-[1.1] tracking-[-0.035em] transition-[color,translate] duration-700 ease-out-expo",
                    me ? "md:translate-x-4" : "",
                    dim ? "text-white/25" : "text-white",
                  )}
                >
                  {o.wrap[0] && <span className={clsx("transition-colors duration-500", me ? "text-lime" : dim ? "text-white/15" : "text-white/35")}>{o.wrap[0]} </span>}
                  {o.name}
                  {o.wrap[1] && <span className={clsx("transition-colors duration-500", me ? "text-lime" : dim ? "text-white/15" : "text-white/35")}> {o.wrap[1]}</span>}
                </span>
                <span className={clsx("grid size-10 shrink-0 place-items-center self-center rounded-full transition-all duration-500 ease-out-expo md:size-11", me ? "bg-lime text-black" : "text-white/40")}>
                  <ArrowRight className={clsx("size-5 transition-transform duration-500 ease-out-expo", me ? "translate-x-0" : "-translate-x-1")} />
                </span>
              </span>

              {/* the summary: always on touch, opens on hover elsewhere */}
              <span className={clsx("grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo [@media(hover:none)]:grid-rows-[1fr] [@media(hover:none)]:opacity-100", me ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                <span className="overflow-hidden">
                  <span className={clsx("flex flex-wrap items-baseline gap-x-6 gap-y-1 pl-11 pt-2 transition-transform duration-700 ease-out-expo md:pl-[72px] md:pt-2", me && "md:translate-x-4")}>
                    <span className="max-w-[60ch] text-[15px] leading-relaxed text-white/55 md:text-[16px]">{o.line}</span>
                    <span className="text-[13px] text-lime/80">{o.studio ? "On Growth Studio" : "Made to order"}</span>
                  </span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </Reveal>
  );
}
