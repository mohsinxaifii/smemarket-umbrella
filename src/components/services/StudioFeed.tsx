"use client";
import { useEffect, useState } from "react";
import clsx from "clsx";

// what the Growth Studio agents might report in a working day: examples, not claims
const FEED = [
  { from: "Paid Ads", say: "3 new ad designs are ready for your OK" },
  { from: "Search & SEO", say: "Your Google profile was updated" },
  { from: "Social Media", say: "Next week's posts are planned" },
  { from: "Sales Outreach", say: "A reply came in from a Dubai firm" },
  { from: "Paid Ads", say: "New enquiry from your Instagram ad" },
];

/** Growth Studio notifications arriving one by one on the hero photo: the AI at work, shown, not written. */
export default function StudioFeed() {
  const [n, setN] = useState(2);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setN((x) => x + 1), 3200);
    return () => clearInterval(t);
  }, []);
  // the newest three, newest on top
  const shown = [n, n - 1, n - 2].map((k) => ({ k, ...FEED[k % FEED.length] }));

  return (
    <ul aria-hidden className="relative h-[130px] w-[min(290px,70vw)] max-md:origin-bottom-right max-md:scale-[0.8]">
      {shown.map((x, i) => (
        <li
          key={x.k}
          className={clsx(
            "absolute inset-x-0 bottom-0 transition-[translate,opacity,scale] duration-700 ease-out-expo",
            i === 2 && "opacity-0",
          )}
          style={{ translate: `0 ${-i * 66}px`, scale: i === 2 ? 0.94 : 1 }}
        >
          <span className="flex animate-[pageIn_.7s_cubic-bezier(.16,1,.3,1)_both] items-center gap-3 rounded-[16px] bg-white/95 p-3 text-black shadow-[0_20px_50px_-20px_rgba(0,0,0,.7)]">
          <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-black text-[11px] font-medium text-lime">AI</span>
          <span className="min-w-0 leading-tight">
            <span className="block text-[11.5px] text-black/50">{x.from} · now</span>
            <span className="block truncate text-[13.5px] font-medium">{x.say}</span>
          </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
