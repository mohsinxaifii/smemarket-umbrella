"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * The team as one paragraph, not cards: the roles stand out in white, their skills sit beside them in grey,
 * and the words light up one after another as the paragraph scrolls through the screen.
 */
const PARTS: [string, "role" | "text"][] = [
  ["We're the industry's ", "text"],
  ["top experts", "role"],
  [". We're ", "text"],
  ["marketers", "role"],
  [", ", "text"],
  ["advisors", "role"],
  [" and ", "text"],
  ["trainers", "role"],
  [" who have run businesses ourselves, so we know what an owner's week looks like. Our ", "text"],
  ["engineers", "role"],
  [" build the AI that takes the repetitive part of it off your hands.", "text"],
];

export default function Team() {
  const root = useRef<HTMLParagraphElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        root.current!.querySelectorAll("[data-w]"),
        { opacity: 0.15 },
        { opacity: 1, stagger: 0.04, ease: "none", scrollTrigger: { trigger: root.current, start: "top 80%", end: "bottom 55%", scrub: 0.5 } },
      );
    },
    { scope: root },
  );
  return (
    <div className="mt-10 md:mt-14">
      <p ref={root} className="max-w-[30ch] text-[clamp(1.7rem,3.4vw,3.3rem)] font-medium leading-[1.15] tracking-[-0.04em] md:max-w-none">
        {PARTS.flatMap(([t, k], i) =>
          t.split(/(?<= )/).map((w, j) => (
            <span key={`${i}-${j}`} data-w className={k === "role" ? "text-white" : "text-white/40"}>
              {w}
            </span>
          )),
        )}
      </p>
      <p className="mt-10 flex max-w-2xl items-start gap-3 text-[17px] leading-relaxed text-white/60 md:mt-14 md:text-[19px]">
        <span className="relative mt-2 flex size-2.5 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
          <span className="relative inline-flex size-2.5 rounded-full bg-lime" />
        </span>
        <span>
          <span className="text-lime">The AI does the work.</span> You decide what goes live.
        </span>
      </p>
    </div>
  );
}
