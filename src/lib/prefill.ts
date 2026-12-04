"use client";
import { getLenis } from "@/components/layout/SmoothScroll";

/** Drops a message (and optionally picks a topic) in the page's lead form, then glides to it. */
export function prefill(form: string, text: string, topic?: string, anchor = "ask") {
  window.dispatchEvent(new CustomEvent(`smem:prefill-${form}`, { detail: { text, topic } }));
  const el = document.getElementById(anchor);
  const l = getLenis();
  if (el && l) l.scrollTo(el, { offset: -90, duration: 1.1 });
  else el?.scrollIntoView({ behavior: "smooth" });
}
