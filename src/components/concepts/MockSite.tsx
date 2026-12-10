"use client";
import Image from "next/image";
import { ArrowRight, MessageCircle, Star } from "lucide-react";

/** A made-up pool company's homepage. `s` 0 = the typical site, 5 = rebuilt to convert. */
export default function MockSite({ s, loader = false }: { s: number; loader?: boolean }) {
  const on = (n: number) => s >= n;
  const fade = (show: boolean) => `transition-all duration-700 ease-out-expo ${show ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-[1.5cqw]"}`;
  return (
    <div className="@container">
      <div className="relative aspect-[16/10] overflow-hidden bg-white text-[#0d2a30]">
        {/* nav */}
        <div className="flex h-[8cqw] items-center justify-between border-b border-black/[.06] px-[4cqw]">
          <b className="text-[2.1cqw] tracking-tight">Oasis Pools</b>
          <span className="relative h-[3cqw] flex-1">
            <span className={`absolute inset-0 flex items-center justify-center gap-[1.4cqw] text-[1.15cqw] text-black/45 ${fade(!on(1))}`}>
              {["Home", "About us", "Services", "Projects", "Gallery", "News", "Careers", "FAQ", "Contact"].map((x) => (
                <span key={x}>{x}</span>
              ))}
            </span>
            <span className={`absolute inset-0 flex items-center justify-center gap-[3cqw] text-[1.4cqw] font-medium text-black/70 ${fade(on(1))}`}>
              {["Build a pool", "Pool care", "Prices"].map((x) => (
                <span key={x}>{x}</span>
              ))}
            </span>
          </span>
          <span className="relative h-[4cqw] w-[13cqw]">
            <span className={`absolute inset-0 grid place-items-center text-[1.1cqw] text-black/40 ${fade(!on(2))}`}>EN | AR</span>
            <span className={`absolute inset-0 grid place-items-center rounded-full bg-[#0d2a30] text-[1.3cqw] font-semibold text-white ${fade(on(2))}`}>Free quote</span>
          </span>
        </div>

        <div className="grid h-[calc(100%-8cqw)] grid-cols-[1.15fr_1fr]">
          {/* left */}
          <div className="relative px-[4cqw] pt-[4.5cqw]">
            {/* before: slider + wall of text */}
            <div className={`absolute inset-x-[4cqw] top-[4.5cqw] ${fade(!on(1))}`}>
              <div className="grid aspect-[16/7] place-items-center rounded-[1cqw] bg-[#e9edef]">
                <p className="max-w-[80%] text-center text-[1.45cqw] text-black/50">Welcome to Oasis Pools LLC, your trusted partner for all your swimming pool needs since 2009</p>
              </div>
              <div className="mt-[1.2cqw] flex justify-center gap-[0.6cqw]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className={`size-[0.8cqw] rounded-full ${i === 0 ? "bg-black/40" : "bg-black/15"}`} />
                ))}
              </div>
              {[92, 100, 96, 88, 70].map((w, i) => (
                <span key={i} className="mt-[1cqw] block h-[0.9cqw] rounded bg-black/[.08]" style={{ width: `${w}%` }} />
              ))}
            </div>

            {/* after */}
            <div className={fade(on(1))}>
              <p className="text-[4.2cqw] font-semibold leading-[1.02] tracking-[-0.04em]">Pools built and cared for, across Dubai.</p>
              <p className="mt-[1.4cqw] text-[1.45cqw] text-black/55">Design, build and weekly care. Fixed prices.</p>
            </div>
            <div className="relative mt-[2.6cqw] h-[5cqw]">
              <span className={`absolute left-0 top-0 text-[1.2cqw] text-black/40 underline ${fade(on(1) && !on(2))}`}>Click here to contact us</span>
              <span className={`absolute left-0 top-0 inline-flex h-[5cqw] items-center gap-[0.8cqw] rounded-full bg-[#d4ff3f] px-[3cqw] text-[1.6cqw] font-semibold text-black shadow-[0_1cqw_3cqw_-1cqw_rgba(120,160,0,.6)] ${fade(on(2))}`}>
                Get a free quote <ArrowRight className="size-[1.6cqw]" />
              </span>
            </div>
            <div className={`mt-[2.4cqw] flex items-center gap-[1cqw] ${fade(on(3))}`}>
              <span className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-[1.6cqw] fill-[#fbbc04] text-[#fbbc04]" />
                ))}
              </span>
              <span className="text-[1.3cqw] text-black/60">4.9 from 212 Google reviews</span>
            </div>
          </div>

          {/* right */}
          <div className="relative overflow-hidden">
            {/* before: the long form */}
            <div className={`absolute inset-[3cqw] rounded-[1cqw] border border-black/10 p-[2cqw] ${fade(!on(4))}`}>
              <p className="text-[1.3cqw] font-semibold text-black/60">Contact form</p>
              {["Full name", "Company", "Email", "Phone", "Address", "Area", "Budget", "How did you hear about us?"].map((f) => (
                <span key={f} className="mt-[0.9cqw] block rounded-[0.5cqw] border border-black/10 px-[1cqw] py-[0.6cqw] text-[1cqw] text-black/35">
                  {f}
                </span>
              ))}
            </div>
            {/* after: the pool, and a short form */}
            <div className={`absolute inset-0 ${fade(on(4))}`}>
              <Image src="/images/ai-webbiz-pool.jpg" alt="" fill quality={75} sizes="(min-width:1024px) 22vw, 40vw" className="object-cover" />
              <div className="absolute bottom-[3cqw] left-[3cqw] right-[3cqw] rounded-[1.4cqw] bg-white p-[2cqw] shadow-[0_2cqw_5cqw_-1cqw_rgba(0,0,0,.4)]">
                <p className="text-[1.5cqw] font-semibold">Get your price today</p>
                {["Name", "Phone", "Villa or apartment?"].map((f) => (
                  <span key={f} className="mt-[0.9cqw] block rounded-[0.6cqw] border border-black/10 px-[1cqw] py-[0.7cqw] text-[1.1cqw] text-black/40">
                    {f}
                  </span>
                ))}
                <span className="mt-[1.1cqw] flex gap-[0.8cqw]">
                  <span className="flex-1 rounded-[0.6cqw] bg-[#0d2a30] py-[0.8cqw] text-center text-[1.2cqw] font-semibold text-white">Send</span>
                  <span className="flex items-center gap-[0.5cqw] rounded-[0.6cqw] bg-[#25d366] px-[1.4cqw] text-[1.2cqw] font-semibold text-white">
                    <MessageCircle className="size-[1.3cqw]" /> WhatsApp
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* speed: a slow site shows a loader */}
        <div className={`absolute inset-0 grid place-items-center bg-white/70 backdrop-blur-[2px] ${fade(loader && s === 0)}`}>
          <span className="size-[4cqw] animate-spin rounded-full border-[0.5cqw] border-black/10 border-t-black/40" />
        </div>
        {/* tracking */}
        <div className={`absolute right-[2cqw] top-[10cqw] space-y-[0.8cqw] ${fade(on(5))}`}>
          {["generate_lead → Google Ads", "whatsapp_tap → GA4", "new lead → CRM"].map((e, i) => (
            <span key={e} className="block rounded-[0.6cqw] bg-black/85 px-[1.2cqw] py-[0.6cqw] font-mono text-[1.1cqw] text-[#d4ff3f]" style={on(5) ? { animation: `cxRise .5s cubic-bezier(.16,1,.3,1) ${0.2 + i * 0.2}s both` } : undefined}>
              {e}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
