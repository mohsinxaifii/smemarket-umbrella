"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { setCovered } from "@/lib/reveal";
import { getLenis } from "@/components/layout/SmoothScroll";
import Atmos from "./Atmos";

const LINE = "Built for the businesses that build the UAE.";
const REVEAL_AT = 3900;
const DONE_AT = 5300;

/**
 * Home page, first visit: a grainy colour field fills the screen, one line rises, a few small glints catch its edges,
 * fades, then the whole field dissolves into the page underneath. Click anywhere to skip.
 */
export default function Intro() {
  const [on, setOn] = useState(usePathname() === "/");
  const el = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLParagraphElement>(null);

  // three small star glints, one after another, each sitting on a letter edge. CSS only, so nothing heavy runs per frame.
  useEffect(() => {
    if (!on) return;
    const line = lineRef.current;
    const text = line?.firstChild;
    if (!line || !text || text.nodeType !== 3) return;
    const SPARKS: [number, number, number, number][] = [
      // [ms after first paint, char index, x across the char 0..1, y down the char box 0..1]
      [1400, 0, 0.15, 0.3],
      [1950, 14, 0.3, 0.22],
      [2500, 42, 0.85, 0.3],
    ];
    const els: HTMLSpanElement[] = [];
    // time since first paint, so the glints land on cue even if React mounted late; late ones are skipped
    const out = el.current?.getAnimations().find((a) => (a as CSSAnimation).animationName === "introOut");
    const off = out?.currentTime != null ? Number(out.currentTime) : 0;
    const timers = SPARKS.filter(([ms]) => ms - off > -150).map(([ms, i, fx, fy]) =>
      window.setTimeout(() => {
        if (i >= (text.textContent ?? "").length) return;
        const pr = line.getBoundingClientRect();
        const k = pr.width / (line.offsetWidth || 1);
        const r = document.createRange();
        r.setStart(text, i);
        r.setEnd(text, i + 1);
        const c = r.getBoundingClientRect();
        const s = document.createElement("span");
        s.className = "intro-spark";
        s.style.left = `${(c.left - pr.left + c.width * fx) / k}px`;
        s.style.top = `${(c.top - pr.top + c.height * fy) / k}px`;
        line.appendChild(s);
        els.push(s);
      }, Math.max(0, ms - off)),
    );
    return () => {
      timers.forEach(clearTimeout);
      els.forEach((e) => e.remove());
    };
  }, [on]);

  useEffect(() => {
    if (!on) return;
    const html = document.documentElement;
    if (html.dataset.intro !== "play") return setOn(false);
    getLenis()?.stop();
    // the page underneath starts as the intro begins to fade...
    const reveal = () => {
      getLenis()?.start();
      setCovered(false);
    };
    // ...and the intro only lets go of the screen once the fade has finished (dropping the flag earlier cuts the fade off)
    const finish = () => {
      delete html.dataset.intro;
      setCovered(false);
      setOn(false);
    };
    // keep time with the CSS animation, which started at first paint, not when React got here
    const out = el.current?.getAnimations().find((a) => (a as CSSAnimation).animationName === "introOut");
    const elapsed = out?.currentTime != null ? Number(out.currentTime) : 0;
    const t1 = window.setTimeout(reveal, Math.max(0, REVEAL_AT - elapsed));
    const t2 = window.setTimeout(finish, Math.max(0, DONE_AT - elapsed));
    const skip = () => {
      clearTimeout(t1);
      clearTimeout(t2);
      const s = el.current;
      if (s) {
        s.style.animation = "none";
        s.style.transition = "opacity .45s ease";
        s.style.opacity = "0";
      }
      reveal();
      window.setTimeout(finish, 450);
    };
    const node = el.current;
    node?.addEventListener("click", skip, { once: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      node?.removeEventListener("click", skip);
    };
  }, [on]);

  if (!on) return null;
  return (
    <div ref={el} aria-hidden className="intro fixed inset-0 z-[90] cursor-pointer bg-black">
        <Atmos strong />
        <div className="absolute inset-0 grid place-items-center px-6">
          <p ref={lineRef} className="intro-line relative max-w-[16ch] text-center text-[clamp(2.4rem,6.4vw,5.8rem)] font-medium leading-[1.02] tracking-[-0.05em] text-white">
            {LINE}
          </p>
        </div>
    </div>
  );
}
