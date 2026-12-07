import { Check, Search, Star } from "lucide-react";
import { MARKETING, NEXT_EVENT } from "@/lib/offers";

const STUDIO = MARKETING.filter((o) => o.studio);

// near-opaque white, so no backdrop blur (it cost a re-blur every frame and showed nothing). data-loop: its
// looping animations only run while it is on screen (see SmoothScroll). Kept compact: it sits on the bottom
// edge of the photo, under the people in it.
const panel = "w-[min(290px,78vw)] rounded-[18px] bg-white/95 p-4 text-black shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)]";

/** A small, live-looking picture of each service in use, in black and white. Loops on its own. */
export default function Visual({ slug }: { slug: string }) {
  if (slug === "marketing")
    return (
      <div data-loop className={panel}>
        <div className="flex items-center justify-between text-[12px]">
          <span className="font-medium">Growth Studio</span>
          <span className="flex items-center gap-1.5 text-black/50">
            <span className="size-1.5 animate-pulse rounded-full bg-black" /> AI at work
          </span>
        </div>
        {/* every service the Studio runs, straight from the marketing offers */}
        <ul className="mt-3 space-y-2">
          {STUDIO.map((o, i) => (
            <li key={o.slug} className="flex items-start gap-2.5">
              <span className="v-tick mt-px grid size-5 shrink-0 place-items-center rounded-full border border-black/20" style={{ animationDelay: `${i * 0.5}s` }}>
                <Check className="size-3" strokeWidth={3} />
              </span>
              <span className="leading-tight">
                <span className="block text-[13px] font-medium">{o.name}</span>
                <span className="block text-[11.5px] text-black/50">{o.plain}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-black/10 pt-2.5 text-[11px] text-black/50">One dashboard. Nothing goes live without your OK.</p>
      </div>
    );

  if (slug === "advisory")
    return (
      <div data-loop className={panel}>
        <p className="text-[12px] font-medium">Talk to an advisor about</p>
        {/* the advisory areas, as on the Advisory page */}
        <div className="mt-3 flex flex-wrap gap-1.5 text-[12.5px]">
          {["Strategy & growth", "Cash flow & pricing", "Setup & licences", "Expansion", "Bringing AI into the team", "Buying or selling"].map((t) => (
            <span key={t} className="rounded-full border border-black/15 px-2.5 py-1">
              {t}
            </span>
          ))}
        </div>
        <p className="mt-3 border-t border-black/10 pt-2.5 text-[11px] text-black/50">Advisors who have run SMEs. The first call is free.</p>
      </div>
    );

  if (slug === "directory")
    return (
      <div data-loop className={`${panel} !p-3`}>
        <div className="flex items-center gap-2 rounded-xl bg-black/[.05] px-3 py-2.5 text-[14px]">
          <Search className="size-4 shrink-0 text-black/40" />
          <span className="v-type overflow-hidden whitespace-nowrap">Accountant in Dubai</span>
          <span className="v-caret h-4 w-px bg-black" />
        </div>
        {[
          ["Accounting & VAT", "4.9"],
          ["Bookkeeping", "4.8"],
        ].map(([t, r], i) => (
          <div key={t} className="v-row mt-2 flex items-center gap-3 px-1" style={{ animationDelay: `${i * 0.15}s` }}>
            <span className="grid size-7 place-items-center rounded-lg bg-black text-[12px] text-white">{i + 1}</span>
            <span className="flex-1 text-[13px]">
              {t} <span className="text-black/45">· Dubai</span>
            </span>
            <span className="flex items-center gap-1 text-[12px] tabular-nums">
              <Star className="size-3 fill-black" /> {r}
            </span>
          </div>
        ))}
      </div>
    );

  return (
    <div data-loop className={panel}>
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-medium">{NEXT_EVENT.name}</span>
        <span className="text-black/50">Dubai · {NEXT_EVENT.sessions[0].time}</span>
      </div>
      <p className="mt-1.5 text-[15px] font-medium leading-tight tracking-[-0.02em]">{NEXT_EVENT.tag}</p>
      <ul className="mt-3 space-y-2 text-[13px]">
        {["Bring Grok into your business", "Automate the daily work", "Find and win more leads", "Learn from top industry experts"].map((t, i) => (
          <li key={t} className="flex items-center gap-2.5">
            <span className="v-tick grid size-5 shrink-0 place-items-center rounded-full border border-black/20" style={{ animationDelay: `${i * 0.6}s` }}>
              <Check className="size-3" strokeWidth={3} />
            </span>
            {t}
          </li>
        ))}
      </ul>
      <p className="mt-3 border-t border-black/10 pt-2.5 text-[11px] text-black/50">Hands-on, on your own laptop. No tech skills needed.</p>
    </div>
  );
}
