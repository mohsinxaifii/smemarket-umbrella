import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SplitHeading } from "@/components/ui/Reveal";
import SmartLink from "@/components/ui/SmartLink";
import Floaters, { Cluster, Dock } from "@/components/home/Floaters";
import Closing from "@/components/home/Closing";
import Team from "@/components/about/Team";
import { PILLARS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "SMEmarket is the one stop for UAE businesses: AI-powered marketing, business advisory, a marketplace of trusted providers and Grok Bot Academy. Meet the team.",
  alternates: { canonical: "/about" },
};

/** About, kept short: who we are, what we do, and the team behind it. */
export default function AboutPage() {
  return (
    <div className="relative isolate bg-black text-white">
      <div aria-hidden className="page-grain" />
      <Floaters />

      {/* who we are */}
      <section data-dark className="relative flex min-h-[86svh] items-center overflow-hidden">
        <Image quality={90} src="/images/al-seef.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[50%_40%] opacity-30 grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        <Cluster layout="hero" />
        <div className="container-x relative py-32 text-center">
          <p className="label">Who we are</p>
          <SplitHeading as="h1" immediate className="mx-auto mt-6 max-w-[15ch] text-[clamp(3rem,min(7vw,12vh),7rem)] font-medium leading-[0.98] tracking-[-0.06em]">
            The one stop for UAE businesses.
          </SplitHeading>
          <p className="mx-auto mt-8 max-w-xl animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.4s_both] text-[18px] leading-relaxed text-white/60 md:text-[20px]">
            Marketers, advisors and AI engineers in Dubai, helping SMEs grow, decide and work smarter with AI.
          </p>
          <p className="mt-6 animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.55s_both] text-[14px] text-white/40">
            {SITE.legal} · Meydan Free Zone, Dubai · Licence {SITE.licence}
          </p>
        </div>
      </section>

      {/* what we do: the four services, one line each */}
      <section data-dark className="py-20 md:py-32">
        <div className="container-x">
          <p className="label">What we do</p>
          <h2 className="mt-4 max-w-[18ch] text-[clamp(2.4rem,min(5.4vw,9vh),5rem)] font-medium leading-[0.98] tracking-[-0.055em]">Four things every SME needs.</h2>
          <ul className="mt-10 border-t border-white/10 md:mt-14">
            {PILLARS.map((p) => (
              <li key={p.slug} className="border-b border-white/10">
                <SmartLink href={p.href} className="group grid grid-cols-[56px_1fr_auto] items-center gap-4 py-6 md:grid-cols-[88px_minmax(0,0.9fr)_minmax(0,1.1fr)_auto] md:gap-8 md:py-8">
                  <Dock slug={p.slug} pri={2} className="w-12 md:w-16" />
                  <span className="text-[clamp(1.5rem,2.6vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.04em] transition-colors group-hover:text-lime">{p.name}</span>
                  <span className="col-span-2 col-start-2 row-start-2 text-[15px] leading-relaxed text-white/60 md:col-span-1 md:col-start-3 md:row-start-1 md:text-[16px]">{p.line}</span>
                  <ArrowUpRight className="col-start-3 row-start-1 size-5 text-white/35 transition group-hover:rotate-45 group-hover:text-lime md:col-start-4" />
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* the team, as roles and skills */}
      <section data-dark className="pb-24 md:pb-36">
        <div className="container-x">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label">The team</p>
              <h2 className="mt-4 max-w-[14ch] text-[clamp(2.4rem,min(5.4vw,9vh),5rem)] font-medium leading-[0.98] tracking-[-0.055em]">People who&apos;ve done it, and the AI behind them.</h2>
            </div>
            <p className="max-w-sm text-[16px] leading-relaxed text-white/55">One team across every service, so the person who grows your business also knows its numbers.</p>
          </div>
          <Team />
        </div>
      </section>

      <Closing />
    </div>
  );
}
