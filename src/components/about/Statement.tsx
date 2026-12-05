"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/** One large statement whose words light up, one after another, as it scrolls through the screen. */
export default function Statement({ lead, rest }: { lead: string; rest: string }) {
  const root = useRef<HTMLParagraphElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        root.current!.querySelectorAll("[data-w]"),
        { opacity: 0.14 },
        { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: root.current, start: "top 78%", end: "bottom 45%", scrub: 0.5 } },
      );
    },
    { scope: root },
  );
  const words = (t: string, cls = "") =>
    t.split(" ").map((w, i) => (
      <span key={`${cls}${i}`} data-w className={`inline-block ${cls}`}>
        {w}&nbsp;
      </span>
    ));
  return (
    <p ref={root} className="text-[clamp(2rem,min(4.4vw,7.5vh),4.2rem)] font-medium leading-[1.08] tracking-[-0.05em]">
      {words(lead)}
      {words(rest, "text-white/55")}
    </p>
  );
}
