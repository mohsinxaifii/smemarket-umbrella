import { Check, Search } from "lucide-react";
import { NEXT_EVENT } from "@/lib/offers";

// near-opaque white, so no backdrop blur (it cost a re-blur every frame and showed nothing). data-loop: its
// looping animations only run while it is on screen (see SmoothScroll)
const panel = "w-[min(320px,80vw)] rounded-[20px] bg-white/95 p-4 text-black shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)]";

/** A small, live-looking picture of each service in use, in black and white. Loops on its own. */
export default function Visual({ slug }: { slug: string }) {
  if (slug === "marketing")
    return (
      <div data-loop className={panel}>
        <div className="flex items-center justify-between text-[12px]">
          <span className="font-medium">New enquiries</span>
          <span className="rounded-full bg-black px-2 py-0.5 text-white">This month</span>
        </div>
        <div className="mt-4 flex h-24 items-end gap-1.5">
          {[28, 36, 32, 48, 44, 60, 58, 74, 70, 88, 84, 100].map((h, i) => (
            <span key={i} className="v-bar flex-1 origin-bottom rounded-t-[4px] bg-black" style={{ height: `${h}%`, animationDelay: `${i * 70}ms`, opacity: 0.25 + (i / 12) * 0.75 }} />
          ))}
        </div>
        <div className="mt-3 flex gap-1.5 text-[11px]">
          {["Video", "Ads", "SEO", "Social"].map((t) => (
            <span key={t} className="rounded-full border border-black/15 px-2 py-0.5">{t}</span>
          ))}
        </div>
      </div>
    );

  if (slug === "advisory")
    return (
      <div data-loop className={panel}>
        <p className="text-[12px] text-black/50">Selling your business</p>
        <ul className="mt-3 space-y-2.5 text-[14px]">
          {["Valued", "Listed quietly", "Buyers checked", "Offer agreed"].map((t, i) => (
            <li key={t} className="flex items-center gap-2.5">
              <span className="v-tick grid size-5 place-items-center rounded-full border border-black/20" style={{ animationDelay: `${i * 0.6}s` }}>
                <Check className="size-3" strokeWidth={3} />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    );

  if (slug === "directory")
    return (
      <div data-loop className="w-[min(320px,80vw)] space-y-2">
        <div className={`${panel} !p-3 flex items-center gap-2 text-[14px]`}>
          <Search className="size-4 shrink-0 text-black/40" />
          <span className="v-type overflow-hidden whitespace-nowrap">Accountant in Dubai</span>
          <span className="v-caret h-4 w-px bg-black" />
        </div>
        {["Accounting & VAT", "Bookkeeping", "Audit & tax"].map((t, i) => (
          <div key={t} className={`${panel} v-row !p-3 flex items-center gap-3`} style={{ animationDelay: `${i * 0.15}s` }}>
            <span className="grid size-8 place-items-center rounded-lg bg-black text-[12px] text-white">{i + 1}</span>
            <span className="flex-1">
              <span className="block h-2 w-24 rounded bg-black/80" />
              <span className="mt-1.5 block text-[12px] text-black/50">{t} · Dubai</span>
            </span>
          </div>
        ))}
      </div>
    );

  return (
    <div data-loop className={panel}>
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-medium">{NEXT_EVENT.name}</span>
        <span className="text-black/50">Dubai</span>
      </div>
      <p className="mt-2 text-[18px] font-medium leading-tight tracking-[-0.02em]">{NEXT_EVENT.tag}</p>
      <div className="mt-4 space-y-2">
        {NEXT_EVENT.sessions[0].agenda.map(([time, t], i) => (
          <div key={time} className="flex items-center gap-3 text-[13px]">
            <span className="w-10 tabular-nums text-black/45">{time}</span>
            <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-black/10">
              <span className="v-fill absolute inset-y-0 left-0 w-full origin-left rounded-full bg-black" style={{ animationDelay: `${i * 0.9}s` }} />
            </span>
            <span className="w-[45%] truncate">{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
