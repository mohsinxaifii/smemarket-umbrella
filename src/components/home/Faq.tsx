"use client";
import { useState } from "react";
import clsx from "clsx";
import { Phone, Plus } from "lucide-react";
import { Avatar } from "@/components/ui/Character";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { SITE, waLink } from "@/lib/site";

/**
 * Questions as cards in two columns; the open one turns dark and shows its answer.
 * A plain "still wondering" strip closes the section (nothing sticks on scroll).
 */
export default function Faq({ items, title = "Questions, answered.", tone = "bg-paper" }: { items: { q: string; a: string }[]; title?: string; tone?: string }) {
  const [open, setOpen] = useState<string | null>(items[0]?.q ?? null);
  const shown = items;
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  // two columns that fill top to bottom, so an opening card only pushes its own column down
  const cols = [shown.filter((_, i) => i % 2 === 0), shown.filter((_, i) => i % 2 === 1)];

  const card = (f: { q: string; a: string }) => {
    const on = open === f.q;
    const n = items.indexOf(f) + 1;
    return (
      <li key={f.q} className={clsx("rounded-[24px] transition-colors duration-500", on ? "bg-paper-2 text-ink ring-1 ring-white/25" : "bg-card ring-1 ring-rule hover:ring-ink/30")} style={{ animation: "pageIn .45s cubic-bezier(.16,1,.3,1) both" }}>
        <button onClick={() => setOpen(on ? null : f.q)} aria-expanded={on} className="group flex w-full items-start gap-4 p-5 text-left md:p-6">
          <span className={clsx("mt-1 w-6 shrink-0 text-[13px] font-medium tabular-nums", on ? "text-lime" : "text-muted")}>{String(n).padStart(2, "0")}</span>
          <span className="flex-1 text-[17px] font-medium leading-snug md:text-[19px]">{f.q}</span>
          <span className={clsx("grid size-9 shrink-0 place-items-center rounded-full transition-all duration-500 ease-out-expo", on ? "rotate-45 bg-lime text-black" : "bg-paper-2 group-hover:bg-paper-2 group-hover:text-ink")}>
            <Plus className="size-4" />
          </span>
        </button>
        <div className={clsx("grid transition-[grid-template-rows] duration-500 ease-out-expo", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <div className="overflow-hidden">
            <p className="px-5 pb-6 pl-[3.75rem] pr-6 text-[16px] leading-relaxed text-ink/75 md:px-6 md:pb-7 md:pl-[4.25rem] md:text-[17px]">{f.a}</p>
          </div>
        </div>
      </li>
    );
  };

  return (
    <section className={clsx(tone, "section-y")}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="container-x">
        <div>
          <div>
            <p className="label">FAQ</p>
            <h2 className="display mt-4 text-section">{title}</h2>
          </div>
        </div>

          <div className="mt-8 grid items-start gap-3 md:mt-12 md:grid-cols-2 md:gap-4">
            {/* phones: one list in order; wider: two independent columns */}
            <ul className="grid gap-3 md:hidden">{shown.map(card)}</ul>
            {cols.map((c, i) => (
              <ul key={i} className="hidden gap-4 md:grid">
                {c.map(card)}
              </ul>
            ))}
          </div>

        {/* still wondering */}
        <div className="mt-6 flex flex-col gap-5 rounded-[28px] bg-[#d4ff3f]/10 p-5 sm:flex-row sm:items-center md:mt-8 md:p-6">
          <Avatar who="noor" mood="happy" body="Device" size={72} tone="bg-paper" />
          <div className="flex-1">
            <p className="text-[19px] font-medium">Still wondering?</p>
            <p className="text-[16px] text-ink-2">Noor and the team answer on WhatsApp, usually the same day.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-[#25D366] px-5 text-[15px] font-medium text-white transition hover:brightness-95">
              <WhatsAppIcon className="size-4" /> Ask on WhatsApp
            </a>
            <a href={SITE.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-ink px-5 text-[15px] font-medium text-black transition hover:bg-ink-2">
              <Phone className="size-4" /> Call us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
