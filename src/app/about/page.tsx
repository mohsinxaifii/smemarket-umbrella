import type { Metadata } from "next";
import Image from "next/image";
import { SplitHeading } from "@/components/ui/Reveal";
import Floaters, { Cluster } from "@/components/home/Floaters";
import Closing from "@/components/home/Closing";
import Team from "@/components/about/Team";
import ServiceRows from "@/components/about/ServiceRows";
import { SITE } from "@/lib/site";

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
      <section data-dark className="py-20 md:py-28">
        <div className="container-x">
          <p className="label">What we do</p>
          <h2 className="mt-4 max-w-[18ch] text-[clamp(2.4rem,min(5.4vw,9vh),5rem)] font-medium leading-[0.98] tracking-[-0.055em]">Four things every SME needs.</h2>
          <ServiceRows />
        </div>
      </section>

      {/* the team, in one paragraph */}
      <section data-dark className="pb-8 pt-8 md:pb-12 md:pt-16">
        <div className="container-x">
          <p className="label">The team</p>
          <Team />
        </div>
      </section>

      <Closing compact />
    </div>
  );
}
