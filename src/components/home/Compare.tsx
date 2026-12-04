"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowRight, Check, X } from "lucide-react";
import { useCycle, useInView } from "@/lib/useInView";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

/** Each message from a typical "businesses for sale" group, what's wrong with it, and what we do instead. */
const PAIRS = [
  { who: "+971 55 ••• 2210", msg: "Fwd: Café for sale in JLT 🔥 serious buyers only", issue: "Nobody checked it", fix: "Every listing reviewed before it goes up" },
  { who: "+971 50 ••• 8841", msg: "Price?? Send figures pls", issue: "Anyone can ask", fix: "Every enquiry checked by our team first" },
  { who: "+971 52 ••• 0397", msg: "It's the one near Cluster D, owner is Ahmed", issue: "Name out in the open", fix: "Your business name kept private" },
  { who: "+971 55 ••• 2210", msg: "Revenue around 80k a month, trust me", issue: "No proof", fix: "Real figures, with documents to back them" },
  { who: "+971 56 ••• 4410", msg: "Who's handling this? 6 people messaged me", issue: "You chase everyone", fix: "One team handles every buyer for you" },
  { who: "+971 50 ••• 1772", msg: "Broker fee upfront before I list it", issue: "Pay before it sells", fix: "Free to list, pay only when it sells" },
];

/**
 * The honest comparison, side by side: a real-feeling "businesses for sale" group chat on the left,
 * what SMEmarket does on the right. Each message lines up with the promise that fixes it; they light up
 * together, one pair at a time, or whichever pair you hover.
 */
export default function Compare() {
  const root = useRef<HTMLElement>(null);
  const inView = useInView(root, 0.25);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);
  const [i, setI] = useCycle(PAIRS.length, 2400, inView && !held);
  useEffect(() => {
    if (inView) setSeen(true);
  }, [inView]);

  const on = (k: number) => ({ onMouseEnter: () => (setHeld(true), setI(k)), onMouseLeave: () => setHeld(false), onFocus: () => setI(k) });

  return (
    <section ref={root} className="section-y bg-paper">
      <div className="container-x">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="label">The difference</p>
            <h2 className="display mt-4 text-section">Not another WhatsApp group.</h2>
          </div>
          <p className="hidden text-[17px] leading-relaxed text-ink-2 sm:block md:text-[19px] lg:pb-2">Most small businesses in the UAE still change hands through forwarded messages. Here&apos;s what that looks like, and what changes here.</p>
        </div>

        <div className="mt-8 grid gap-3 md:mt-12 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch lg:gap-4">
          {/* the group chat */}
          <div className="overflow-hidden rounded-[28px] bg-[#0b141a] text-paper">
            <div className="flex items-center gap-3 border-b border-white/10 bg-[#1f2c33] px-5 py-3.5">
              <span className="grid size-10 place-items-center rounded-full bg-[#25D366]/20 text-[#25D366]">
                <WhatsAppIcon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[15px] font-semibold">Businesses for sale UAE 🇦🇪</span>
                <span className="block truncate text-[12px] text-white/50">1,024 members · 37 unread</span>
              </span>
            </div>
            <ul className="space-y-2.5 p-4 md:p-5">
              {PAIRS.map((p, k) => (
                <li
                  key={k}
                  tabIndex={0}
                  {...on(k)}
                  className={clsx("relative max-w-[88%] cursor-default rounded-2xl rounded-tl-md px-3.5 py-2.5 outline-none transition duration-500", k % 2 ? "ml-auto rounded-tl-2xl rounded-tr-md" : "", i === k ? "bg-[#2a3942] ring-2 ring-[#e5484d]/70" : "bg-[#1f2c33] opacity-70")}
                  style={seen ? { animation: `pageIn .5s cubic-bezier(.16,1,.3,1) ${k * 120}ms both` } : { opacity: 0 }}
                >
                  <span className="block text-[12px] font-semibold text-[#53bdeb]">{p.who}</span>
                  <span className="mt-0.5 block text-[15px] leading-snug">{p.msg}</span>
                  {/* phones: the fix appears right under the message it answers */}
                  {i === k && (
                    <span className="mt-2 flex animate-[pageIn_.45s_cubic-bezier(.16,1,.3,1)_both] items-start gap-1.5 rounded-lg bg-lime px-2.5 py-1.5 text-[13px] font-semibold text-ink lg:hidden">
                      <Check className="mt-0.5 size-3.5 shrink-0" strokeWidth={3} /> {p.fix}
                    </span>
                  )}
                  {i === k && (
                    <span className="absolute -top-2.5 right-3 flex animate-[chipIn_.45s_cubic-bezier(.34,1.56,.64,1)_both] items-center gap-1 rounded-full bg-[#e5484d] px-2 py-0.5 text-[11px] font-bold text-white">
                      <X className="size-3" strokeWidth={3} /> {p.issue}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* the turn */}
          <div className="hidden items-center justify-center lg:flex">
            <span className="grid size-12 rotate-90 place-items-center rounded-full bg-ink text-lime lg:rotate-0">
              <ArrowRight className="size-5" />
            </span>
          </div>

          {/* what we do instead */}
          <div className="hidden flex-col rounded-[28px] bg-card p-4 ring-1 ring-rule md:p-5 lg:flex">
            <div className="flex items-center justify-between px-1 pb-3">
              <span className="text-[15px] font-semibold">On SMEmarket</span>
              <span className="rounded-full bg-lime px-2.5 py-1 text-[12px] font-semibold">
                {i + 1} / {PAIRS.length} fixed
              </span>
            </div>
            <ul className="flex flex-1 flex-col gap-2">
              {PAIRS.map((p, k) => (
                <li
                  key={k}
                  tabIndex={0}
                  {...on(k)}
                  className={clsx("flex flex-1 cursor-default items-center gap-3 rounded-2xl px-4 py-3 outline-none transition duration-500", i === k ? "bg-ink text-paper" : "bg-paper-2")}
                >
                  <span
                    key={i === k ? "on" : "off"}
                    className={clsx("grid size-7 shrink-0 place-items-center rounded-full", i === k || k < i ? "bg-lime text-ink" : "bg-ink/10 text-ink/40")}
                    style={i === k ? { animation: "tickPop .5s cubic-bezier(.34,1.56,.64,1) both" } : undefined}
                  >
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-[15px] font-semibold leading-snug md:text-[16px]">{p.fix}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
