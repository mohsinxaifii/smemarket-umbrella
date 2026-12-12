"use client";
import { useEffect, useState } from "react";
import { ArrowRight, Clapperboard } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { claimStoryboard } from "./Film";
import { WA_FILM } from "./film-data";

/**
 * The video page's floating actions: two separate pills side by side, WhatsApp (glass) and the storyboard (lime).
 * Bottom-right on bigger screens, a full-width bar on phones; it slides away while the keyboard is up.
 */
export function FilmDock() {
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const field = (el: EventTarget | null) => el instanceof HTMLElement && el.matches("input:not([type=checkbox]):not([type=radio]), textarea, select, [contenteditable]");
    const on = (e: FocusEvent) => field(e.target) && setTyping(true);
    // focus moving from one field to the next keeps the keyboard up, so wait a beat
    let t = 0;
    const off = () => {
      clearTimeout(t);
      t = window.setTimeout(() => setTyping(field(document.activeElement)), 120);
    };
    document.addEventListener("focusin", on);
    document.addEventListener("focusout", off);
    return () => {
      clearTimeout(t);
      document.removeEventListener("focusin", on);
      document.removeEventListener("focusout", off);
    };
  }, []);

  return (
    <div
      id="web-dock"
      className={`fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 flex items-center gap-2 transition-transform duration-300 md:inset-x-auto md:bottom-6 md:right-6 ${typing ? "max-md:translate-y-[150%]" : ""} animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_1s_both]`}
    >
      {/* two separate buttons: talk now, or claim the storyboard */}
      <a
        href={WA_FILM}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 flex-1 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#141414]/85 pl-1.5 pr-5 text-[14.5px] font-medium text-white shadow-[0_18px_40px_-18px_rgba(0,0,0,1)] ring-1 ring-white/15 backdrop-blur-xl transition hover:bg-[#1f1f1f] md:flex-none"
      >
        <span className="grid size-9 place-items-center rounded-full bg-[#25D366]">
          <WhatsAppIcon className="size-[18px]" />
        </span>
        WhatsApp
      </a>
      <button
        onClick={() => claimStoryboard()}
        className="group inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-lime pl-4 pr-5 text-[14.5px] font-semibold text-black shadow-[0_18px_40px_-18px_rgba(0,0,0,1)] transition hover:bg-white md:flex-none"
      >
        <Clapperboard className="size-4" />
        Free storyboard
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </div>
  );
}
