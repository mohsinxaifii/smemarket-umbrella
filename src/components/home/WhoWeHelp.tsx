"use client";
import { useRef } from "react";
import Image from "next/image";
import { Cluster } from "./Floaters";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const ROWS: [string, string][][] = [
  [
    ["restaurant-plate", "Restaurants"],
    ["salon", "Salons"],
    ["tailoring-studio", "Tailors"],
    ["gym", "Gyms"],
    ["shop-counter", "Shops"],
  ],
  [
    ["barber-cut", "Barbers"],
    ["warehouse", "Trading"],
    ["dubai-shop-owner", "Retail"],
    ["advice-cafe", "Cafés"],
    ["laptop-charts", "Online stores"],
  ],
];

/** The kinds of businesses we work with, as two rows of photos that slide opposite ways as you scroll. */
export default function WhoWeHelp() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>("[data-row]", root.current).forEach((r, i) =>
        gsap.fromTo(r, { xPercent: i ? -22 : 0 }, { xPercent: i ? 0 : -22, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }),
      );
    },
    { scope: root },
  );
  return (
    <section ref={root} data-dark className="overflow-hidden py-20 text-white md:py-40">
      <div className="container-x relative">
        <Cluster layout="side" />
        <h2 className="max-w-[14ch] text-[clamp(2.6rem,min(6vw,10vh),5.8rem)] font-medium leading-[0.98] tracking-[-0.055em]">Built for businesses like yours.</h2>
      </div>
      <div className="mt-12 space-y-3 md:mt-20 md:space-y-4">
        {ROWS.map((row, i) => (
          <div key={i} data-row className={`flex w-max gap-3 md:gap-4 ${i ? "-ml-[10vw]" : "ml-[4vw]"}`}>
            {[...row, ...row].map(([img, label], j) => (
              <figure key={j} className="relative h-[220px] w-[300px] shrink-0 overflow-hidden rounded-[22px] md:h-[300px] md:w-[440px] md:rounded-[28px]">
                <Image src={`/images/_w/${img}-828.webp`} alt={label} fill unoptimized loading="lazy" className="object-cover grayscale" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <figcaption className="absolute bottom-4 left-5 text-[clamp(1.5rem,2.2vw,2.1rem)] font-medium tracking-[-0.04em] text-white md:bottom-6 md:left-7">{label}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
