import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import type { Offer } from "@/lib/offers";
import { Reveal } from "@/components/ui/Reveal";

/**
 * The marketing services as one list: a row per service, each opening its own page here.
 * On hover a small photo slides open beside the name and a lime rule draws under the row,
 * so it reads as one menu of services rather than separate sites.
 */
export default function ServiceList({ items }: { items: Offer[] }) {
  return (
    <Reveal as="ol" className="border-t border-white/10" stagger={0.05}>
      {items.map((o, i) => (
        <li key={o.slug} data-reveal>
          <Link
            href={`/marketing/${o.slug}`}
            className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 border-b border-white/10 py-6 md:grid-cols-[56px_minmax(0,1.15fr)_minmax(0,1fr)_auto] md:gap-x-8 md:py-8"
          >
            <span aria-hidden className="absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-lime transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
            <span className="self-start pt-2 text-[14px] tabular-nums text-white/40 transition-colors group-hover:text-lime md:pt-3">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex min-w-0 items-center">
              {/* photo that opens beside the name on hover (desktop) */}
              <span className="relative hidden h-[72px] w-0 shrink-0 overflow-hidden rounded-[14px] opacity-0 transition-all duration-500 ease-out-expo group-hover:mr-5 group-hover:w-[104px] group-hover:opacity-100 lg:block">
                <Image src={o.img} alt="" fill sizes="104px" className="object-cover grayscale" />
              </span>
              <span className="min-w-0">
                <span className="block text-[clamp(1.6rem,3.1vw,2.7rem)] font-medium leading-[1.02] tracking-[-0.045em]">{o.name}</span>
                <span className="mt-2 flex flex-wrap items-center gap-2 text-[14px] text-white/50 md:text-[15px]">
                  {o.plain}
                  <span className={clsx("rounded-full px-2.5 py-0.5 text-[12px] font-medium", o.studio ? "bg-lime/10 text-lime ring-1 ring-lime/25" : "bg-white/[0.06] text-white/60 ring-1 ring-white/10")}>
                    {o.studio ? "On Growth Studio" : "Made to order"}
                  </span>
                </span>
              </span>
            </span>
            <span className="col-span-2 col-start-2 row-start-2 text-[15px] leading-relaxed text-white/60 md:col-span-1 md:col-start-3 md:row-start-1 md:text-[16px]">{o.line}</span>
            <span className="col-start-3 row-start-1 grid size-11 place-items-center rounded-full border border-white/15 transition duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-black md:col-start-4 md:size-12">
              <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
            </span>
          </Link>
        </li>
      ))}
    </Reveal>
  );
}
