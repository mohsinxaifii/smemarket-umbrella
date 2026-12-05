import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SplitHeading } from "@/components/ui/Reveal";
import SmartLink from "@/components/ui/SmartLink";
import Button from "@/components/ui/Button";
import Floaters, { Cluster, Dock } from "@/components/home/Floaters";
import WhoWeHelp from "@/components/home/WhoWeHelp";
import Closing from "@/components/home/Closing";
import Statement from "@/components/about/Statement";
import { HUE } from "@/lib/hues";
import { APP, PILLARS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "SMEmarket is the UAE's marketplace for buying, selling and growing small businesses. One trusted place to do the deal.",
  alternates: { canonical: "/about" },
};

/** About, in the home page's language: few words, the four service tiles travelling down through every section. */
export default function AboutPage() {
  return (
    <div className="relative isolate bg-black text-white">
      <div aria-hidden className="page-grain" />
      <Floaters />

      {/* hero: one line, old Dubai fading in behind, the four services floating round it */}
      <section data-dark className="relative flex min-h-svh items-center overflow-hidden">
        <Image quality={90} src="/images/al-seef.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[50%_40%] opacity-30 grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        <Cluster layout="hero" />
        <div className="container-x relative py-32 text-center">
          <p className="label">About SMEmarket</p>
          <SplitHeading as="h1" immediate className="mx-auto mt-6 max-w-[14ch] text-[clamp(3rem,min(7.4vw,12vh),7.4rem)] font-medium leading-[0.98] tracking-[-0.06em]">
            Small businesses deserve a proper market.
          </SplitHeading>
          <p className="mx-auto mt-8 max-w-xl animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.4s_both] text-[18px] leading-relaxed text-white/60 md:text-[20px]">
            One trusted place in the UAE to buy, sell and grow a small business.
          </p>
        </div>
      </section>

      {/* why we exist: one statement, read as you scroll */}
      <section data-dark className="py-28 md:py-44">
        <div className="container-x">
          <p className="label">Why we exist</p>
          <div className="mt-8 max-w-5xl">
            <Statement
              lead="Buying or selling a small business in the UAE is harder than it should be."
              rest="We check every listing, handle every enquiry, and stay with you until the deal is signed. Then we help you grow."
            />
          </div>
        </div>
      </section>

      <WhoWeHelp />

      {/* one team: each service's tile flies into its card */}
      <section data-dark className="py-28 md:py-40">
        <div className="container-x">
          <p className="label">One team</p>
          <h2 className="mt-4 max-w-[16ch] text-[clamp(2.6rem,min(6vw,10vh),5.8rem)] font-medium leading-[0.98] tracking-[-0.055em]">Buy. Sell. Grow. Same people throughout.</h2>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 md:mt-20 lg:grid-cols-4 lg:gap-4">
            {PILLARS.map((p) => (
              <SmartLink
                key={p.slug}
                href={p.href}
                className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#0d0d0d] p-6 transition duration-500 hover:-translate-y-1 hover:border-white/25 md:min-h-[360px] md:p-7"
              >
                <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 opacity-60" style={{ background: `radial-gradient(90% 70% at 50% 120%, ${HUE[p.slug]}30, transparent 70%)` }} />
                <span className="relative flex items-start justify-between">
                  <span className="text-[14px] tabular-nums text-white/55">{p.num}</span>
                  <Dock slug={p.slug} pri={2} className="w-16 md:w-[72px]" />
                </span>
                <span className="relative mt-auto">
                  <span className="block text-[14px]" style={{ color: HUE[p.slug] }}>
                    {p.person.role}
                  </span>
                  <span className="mt-2 block text-[clamp(1.6rem,2.2vw,2rem)] font-medium leading-[1.05] tracking-[-0.04em]">{p.name}</span>
                  <span className="mt-3 flex items-center justify-between gap-3 text-[15px] text-white/55">
                    {p.job}.
                    <ArrowUpRight className="size-4 shrink-0 text-white/40 transition-transform group-hover:rotate-45 group-hover:text-white" />
                  </span>
                </span>
              </SmartLink>
            ))}
          </div>
        </div>
      </section>

      {/* where we are */}
      <section data-dark className="pb-28 md:pb-40">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]">
            <Image quality={90} src="/images/creek-abra.jpg" alt="Dubai Creek seen from the bow of a traditional abra" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover grayscale" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
          <div>
            <p className="label">Where we are</p>
            <h2 className="mt-4 text-[clamp(2.4rem,min(5vw,9vh),4.6rem)] font-medium leading-[0.98] tracking-[-0.055em]">Licensed in Dubai. Working across the UAE.</h2>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {[
                ["Free zone", "Meydan, Dubai"],
                ["Licence", SITE.licence],
                ["Emirates", "All seven"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[13px] text-white/45">{k}</dt>
                  <dd className="mt-1 text-[16px] font-medium md:text-[18px]">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href={APP.listings} size="lg" arrow>
                Browse businesses
              </Button>
              <Button href={APP.sell} size="lg" variant="outline">
                Sell your business
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Closing />
    </div>
  );
}
