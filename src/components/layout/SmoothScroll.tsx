"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

export function scrollToId(id: string, immediate = false) {
  const el = document.getElementById(id);
  if (!el) return false;
  if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.4, immediate });
  else el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  return true;
}

export default function SmoothScroll() {
  const pathname = usePathname();

  // looping widgets ([data-loop]) only animate while on screen; new ones are picked up as pages change
  useEffect(() => {
    const io = new IntersectionObserver((es) =>
      es.forEach((e) => {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) el.dataset.play = "";
        else delete el.dataset.play;
      }),
    );
    const seen = new WeakSet<Element>();
    const collect = () =>
      document.querySelectorAll("[data-loop]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    collect();
    const t = window.setInterval(collect, 1500);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    // phones: the address bar showing/hiding resizes the viewport; don't recalculate every pin when it does
    ScrollTrigger.config({ ignoreMobileResize: true });
    if (prefersReducedMotion()) return;
    // wheel and trackpad: each notch travels a little less and glides out a little longer, so the page feels
    // weighted and the floating tiles keep up. Touch stays native (a phone's own momentum feels right there).
    lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.85, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis?.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      // wait for layout, then jump to the anchor
      const t = setTimeout(() => scrollToId(hash, true), 60);
      return () => clearTimeout(t);
    }
    lenis?.scrollTo(0, { immediate: true });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname]);

  return null;
}
