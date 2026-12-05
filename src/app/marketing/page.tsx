import Floaters from "@/components/home/Floaters";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import FormBlock from "@/components/ui/FormBlock";
import LeadForm from "@/components/forms/LeadForm";
import AskBoard from "@/components/forms/AskBoard";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import Faq from "@/components/home/Faq";
import ServiceExplorer from "@/components/services/ServiceExplorer";
import OtherServices from "@/components/services/OtherServices";
import { MARKETING } from "@/lib/offers";
import { GROWTH, getPillar } from "@/lib/site";

export const metadata: Metadata = {
  title: "Marketing & Growth for UAE SMEs",
  description: "Videography, AI video and content, websites, paid ads, SEO and social media for UAE SMEs. One team, one clear price per service.",
  alternates: { canonical: "/marketing" },
};

const HOW = [
  { t: "Tell us your goal", d: "More enquiries, more footfall, a new launch. A few lines is enough." },
  { t: "We pick the mix", d: "The few services that will move that number, with a clear price for each." },
  { t: "We make it and run it", d: "Our team and AI tools do the work. Nothing goes out without a person approving it." },
  { t: "You watch one number", d: "Each service has one number that shows whether it's working." },
];

export default function MarketingPage() {
  const p = getPillar("marketing");
  return (
    <>
      <Floaters only="marketing" />
      <PageHero
        eyebrow="Marketing & Growth · by SMEmarket"
        title="More customers, from one team."
        intro="Videos, websites, ads, SEO and social media for UAE SMEs. Pick one service or the whole set, each with a clear price."
        image="/images/cafe-owners.jpg"
        alt="Two café owners behind their counter"
        person={p.person}
        tone={p.tone}
        actions={
          <>
            <Button href="#services" size="lg" arrow className="!rounded-full">
              See the services
            </Button>
            <Button href="#ask" size="lg" variant="outline" className="!rounded-full">
              Get a quote
            </Button>
          </>
        }
        note={<>{MARKETING.length} services · month to month, no long contract</>}
      />

      {/* straight after the hero: the way into Growth Studio, where owners see plans and run their marketing online */}
      <section className="bg-paper pb-10 md:pb-14">
        <div className="container-x">
          <a
            href={GROWTH.url}
            target="_blank"
            rel="noopener"
            className="group relative flex flex-col gap-5 overflow-hidden rounded-[28px] border border-[#d4ff3f]/30 bg-[#d4ff3f]/[0.06] p-6 transition duration-500 hover:border-[#d4ff3f]/60 hover:bg-[#d4ff3f]/[0.1] md:flex-row md:items-center md:justify-between md:p-8"
          >
            <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[#d4ff3f]/20 blur-3xl" />
            <span className="relative">
              <span className="flex items-center gap-2 text-[14px] font-medium text-lime">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-lime" />
                </span>
                SME Growth Studio
              </span>
              <span className="mt-2 block text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.04em]">Run your marketing online, with live dashboards.</span>
              <span className="mt-2 block text-[15px] text-white/60 md:text-[16px]">See every plan, start in minutes, and watch your results as they come in.</span>
            </span>
            <span className="relative inline-flex h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-lime px-6 text-[15px] font-medium text-black shadow-[0_0_40px_-8px_rgba(212,255,63,.6)] md:self-auto">
              Open Growth Studio <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </span>
          </a>
        </div>
      </section>

      <section id="services" className="section-y bg-paper-2">
        <div className="container-x">
          <SectionHead eyebrow="The services" title="Everything that brings customers in." intro="Hover or tap a service to see what you get, then ask us for a quote." />
          <div className="mt-8 md:mt-12">
            <ServiceExplorer items={MARKETING} form="marketing" />
          </div>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x">
          <SectionHead eyebrow="How it works" title="From goal to results in four steps." />
          <Reveal className="mt-8 grid gap-3 md:mt-12 md:grid-cols-2 md:gap-4 lg:grid-cols-4" stagger={0.1}>
            {HOW.map((h, i) => (
              <div key={h.t} data-reveal className="group flex items-center gap-4 rounded-[20px] bg-paper-2 p-4 transition duration-300 hover:-translate-y-1 hover:bg-[#d4ff3f]/10 sm:block sm:rounded-[24px] sm:p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper-2 text-[15px] font-medium text-lime transition-transform duration-500 group-hover:rotate-[360deg]">{i + 1}</span>
                <h3 className="text-[18px] font-medium tracking-tight sm:mt-8 sm:text-[21px]">{h.t}</h3>
                <p className="mt-2 hidden text-[15px] leading-relaxed text-ink-2 sm:block">{h.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* the Growth Studio: where the monthly services live in full */}
      <section className="bg-paper pb-14 md:pb-24">
        <div className="container-x">
          <a href={GROWTH.url} target="_blank" rel="noopener" className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[32px] bg-paper-2 p-6 text-ink md:min-h-[380px] md:p-12">
            <Image src="/images/marina-dusk.jpg" alt="" fill sizes="100vw" className="object-cover opacity-60 transition-transform duration-1000 ease-out-expo group-hover:scale-[1.04]" />
            <span className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <span className="relative">
              <span className="text-[14px] font-medium uppercase tracking-wide text-lime">SME Growth Studio</span>
              <span className="display mt-3 block max-w-2xl text-[clamp(2rem,4vw,3.4rem)]">Dashboards and the full detail for every monthly service.</span>
              <span className="mt-6 inline-flex h-12 items-center gap-2 rounded-[12px] bg-lime px-5 text-[15px] font-medium text-black">
                Visit Growth Studio <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </span>
          </a>
        </div>
      </section>

      <section className="section-y bg-paper-2">
        <div className="container-x grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <SectionHead eyebrow="Not sure where to start?" title="Tap what sounds like you." intro="It goes straight into the form below, ready to send." />
          <AskBoard
            form="marketing"
            items={[
              { q: "I need more enquiries every month.", topic: "Paid ads" },
              { q: "Nobody finds us on Google.", topic: "SEO" },
              { q: "Our Instagram looks dead.", topic: "Social media management" },
              { q: "We need a proper video of the business.", topic: "Videography" },
              { q: "Our website is old and slow.", topic: "Website" },
              { q: "We miss WhatsApp messages.", topic: "Enquiry desk" },
            ]}
          />
        </div>
      </section>

      <FormBlock
        id="ask"
        eyebrow="Get a quote"
        title="What do you want more of?"
        intro="Pick the services you're interested in and tell us about the business. We'll come back with a plan and a price."
        person={p.person}
        tone={p.tone}
        wa="Hi SMEmarket, I'd like to ask about marketing and growth."
      >
        <LeadForm
          type="marketing"
          topics={MARKETING.map((m) => m.name)}
          topicLabel="Which services?"
          askSite
          messageLabel="Your goal"
          messagePlaceholder="What the business does, and what you'd like more of."
          messageRequired
          submitLabel="Get my quote"
          meta={{ source: "marketing" }}
        />
      </FormBlock>

      <Faq
        tone="bg-paper"
        title="Marketing, answered."
        items={[
          { q: "Do I have to take every service?", a: "No. Pick one, a few or all of them. Each has its own clear price." },
          { q: "Is there a long contract?", a: "No. Monthly services run month to month. Websites and video shoots are a one-time price." },
          { q: "You use AI. Will it look like AI?", a: "No. AI helps us work faster; a person on our team checks and approves everything before it goes out, in your tone." },
          { q: "What's the difference with Growth Studio?", a: "Growth Studio is our marketing team. Its site has the full detail and prices for the monthly services. Videography and AI content are newer, so ask us here." },
        ]}
      />

      <OtherServices current="marketing" />
    </>
  );
}
