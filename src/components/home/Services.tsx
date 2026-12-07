"use client";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { PILLARS } from "@/lib/site";
import SmartLink from "@/components/ui/SmartLink";
import { Dock } from "./Floaters";
import { HUE } from "@/lib/hues";
import Visual from "./Visual";

// each photo shows the service's own customer, framed so faces sit in the top part of the pane;
// the little UI is pinned to the bottom edge, so it never covers them
const PHOTO: Record<string, { img: string; pos: string }> = {
  marketing: { img: "owner-dashboard", pos: "55% 40%" },
  advisory: { img: "advisor-review", pos: "52% 25%" },
  directory: { img: "accountant", pos: "50% 20%" },
  training: { img: "training-session", pos: "32% 40%" },
};

/**
 * Carries on from the black hero. Pinned: the heading fills the screen, then the first card rises over it
 * and the heading sinks back into the dark. Each card rises over the last; on the final step all four spread
 * into a 2×2 grid. Each step follows the scroll directly.
 */
export default function Services() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      // phones get a plain scrolling list (pinning there fought the address bar and felt jumpy)
      if (prefersReducedMotion() || innerWidth < 768) return;
      const q = gsap.utils.selector(root);
      const box = q("[data-box]")[0] as HTMLElement;
      const cards = q("[data-card]") as HTMLElement[];
      const dims = q("[data-dim]") as HTMLElement[];
      const GAP = 16;
      const s = () => (box.offsetWidth - GAP) / 2 / box.offsetWidth;
      const dx = (i: number) => ((i % 2 ? 1 : -1) * (box.offsetWidth * s() + GAP)) / 2;
      const dy = (i: number) => ((i < 2 ? -1 : 1) * (box.offsetHeight * s() + GAP)) / 2;
      const n = cards.length;
      const touch = !matchMedia("(pointer: fine)").matches;
      const at = n + 0.25;

      // the first card peeks up from the bottom edge, so the heading screen shows there is more below
      const stage = q("[data-stage]")[0] as HTMLElement;
      const peek = () => ((innerHeight * 0.86 - (box.getBoundingClientRect().top - stage.getBoundingClientRect().top)) / box.offsetHeight) * 100;
      gsap.set(cards.slice(1), { yPercent: 130 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: q("[data-stage]")[0],
          start: "top top",
          // about half a screen of scroll per step and no snapping: the page moves exactly as much as you scroll,
          // never jumping on its own and never sitting still while you scroll
          end: () => `+=${window.innerHeight * (touch ? 4 : 3)}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      tl.addLabel("s0", 0);
      // the heading gives way to the first card
      tl.to(q("[data-head]"), { scale: 0.86, opacity: 0, filter: "blur(10px)", duration: 1 }, 0);
      cards.forEach((c, i) => {
        tl.addLabel(`s${i + 1}`, i + 1);
        tl.fromTo(c, { yPercent: i ? 130 : peek }, { yPercent: 0, ease: "power2.out", duration: 1, immediateRender: i === 0 }, i);
        cards.slice(0, i).forEach((under, j) => {
          tl.to(under, { scale: 1 - (i - j) * 0.04, y: -(i - j) * 14, duration: 1 }, i);
          tl.to(dims[j], { opacity: Math.min(0.6, (i - j) * 0.25), duration: 1 }, i);
        });
      });
      // then all four spread into the grid together (not on phones: a 2x2 of shrunken cards is unreadable there,
      // so the stack simply ends on the last card)
      if (innerWidth >= 768) cards.forEach((c, i) => {
        tl.to(c, { x: () => dx(i), y: () => dy(i), scale: s, ease: "power3.inOut", duration: 1.3 }, at + i * 0.05);
        tl.to(dims[i], { opacity: 0, duration: 0.8 }, at + 0.3);
      });
      tl.addLabel("grid", at + 1.45);
      tl.to({}, { duration: 0.1 });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="services" data-dark className="text-white">
      <div data-stage className="relative isolate h-svh overflow-hidden max-md:h-auto motion-reduce:h-auto">

        {/* the heading, centred, until the first card covers it */}
        <div data-head className="pointer-events-none absolute inset-0 z-0 grid place-items-center px-6 text-center max-md:relative max-md:pb-14 max-md:pt-24 motion-reduce:relative motion-reduce:py-24">
          <div>
            <h2 className="text-[clamp(3rem,min(7.5vw,12vh),8rem)] font-medium leading-[0.95] tracking-[-0.065em]">
              Four ways
              <br />
              <span className="text-white/40">we help.</span>
            </h2>
            {/* the four services as a row: each tile here flies into its own card as you scroll on */}
            <ul className="mx-auto mt-12 grid max-w-[880px] grid-cols-2 gap-x-6 gap-y-8 md:mt-16 md:grid-cols-4">
              {PILLARS.map((p) => (
                <li key={p.slug} className="flex flex-col items-center gap-4">
                  <Dock slug={p.slug} className="w-16 md:w-20" />
                  <span className="text-[15px] font-medium text-white/70 md:text-[16px]">{p.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative z-10 flex h-full items-center pt-[72px] pb-16 max-md:h-auto max-md:pt-0 max-md:pb-6 motion-reduce:h-auto">
          <div className="container-x w-full">
            <div data-box className="relative h-[min(70svh,680px)] max-md:h-auto max-md:space-y-4 motion-reduce:h-auto motion-reduce:space-y-6">
              {PILLARS.map((p, i) => (
                <div key={p.slug} data-card className="absolute inset-0 origin-center will-change-transform max-md:relative max-md:h-auto motion-reduce:relative motion-reduce:h-[70svh]" style={{ zIndex: i + 1 }}>
                  <SmartLink href={p.href} className="grid h-full overflow-hidden rounded-[28px] bg-[#0d0d0d] text-white shadow-[0_40px_120px_-30px_rgba(0,0,0,.9)] ring-1 ring-white/12 md:grid-cols-2 md:rounded-[36px]">
                    <div className="flex flex-col p-7 md:p-12">
                      <div className="flex items-start justify-between">
                        <span className="text-[15px] tabular-nums text-white/55">{p.num}</span>
                        <Dock slug={p.slug} pri={2} className="w-16 md:w-24" />
                      </div>
                      <h3 className="mt-auto pt-6 text-[clamp(2.2rem,4.6vw,4.6rem)] font-medium leading-[0.98] tracking-[-0.055em]">{p.name}</h3>
                      <p className="mt-5 max-w-[24ch] text-[clamp(1.15rem,1.6vw,1.5rem)] font-medium leading-snug tracking-[-0.02em]" style={{ color: HUE[p.slug] }}>{p.promise}</p>
                      <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-white/60 md:text-[16px]">{p.line}</p>
                      <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full px-5 py-3 text-[15px] font-medium text-black md:mt-8" style={{ background: HUE[p.slug] }}>
                        {p.cta} <ArrowRight className="size-4" />
                      </span>
                    </div>
                    {/* phones: a taller photo, with the little UI tucked small into its corner so the photo still shows */}
                    <div className="relative aspect-[4/3.6] overflow-hidden md:aspect-auto md:min-h-0">
                      <Image src={`/images/${PHOTO[p.slug].img}.jpg`} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover grayscale" style={{ objectPosition: PHOTO[p.slug].pos }} />
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex justify-start p-6 md:p-8 max-md:justify-end max-md:p-4">
                        <div className="max-md:origin-bottom-right max-md:scale-[0.72]">
                          <Visual slug={p.slug} />
                        </div>
                      </div>
                    </div>
                  </SmartLink>
                  <div data-dim aria-hidden className="pointer-events-none absolute inset-0 rounded-[28px] bg-black opacity-0 md:rounded-[36px]" />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
