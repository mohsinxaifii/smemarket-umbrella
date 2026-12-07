import Floaters from "@/components/home/Floaters";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import FormBlock from "@/components/ui/FormBlock";
import LeadForm from "@/components/forms/LeadForm";
import AskBoard from "@/components/forms/AskBoard";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import Faq from "@/components/home/Faq";
import ServiceList from "@/components/services/ServiceList";
import OtherServices from "@/components/services/OtherServices";
import { MARKETING, studioSignup } from "@/lib/offers";
import { getPillar } from "@/lib/site";

export const metadata: Metadata = {
  title: "Marketing & Growth for UAE SMEs",
  description: "AI Ad Engine, AI Search & SEO, Sales Outreach Automation, Autopilot Social, AI Content Studio, Brand Film Studio and Conversion Websites for UAE SMEs, run from the Growth Studio dashboard.",
  alternates: { canonical: "/marketing" },
};

const HOW = [
  { t: "Tell us your goal", d: "More enquiries, more footfall, a new launch. A few lines is enough." },
  { t: "Pick your services", d: "Sign up on Growth Studio and tick the services that will move that number." },
  { t: "AI agents do the work", d: "Our agents research, draft and run it. Nothing goes out without a person approving it." },
  { t: "You watch one number", d: "Each service has one number that shows whether it's working." },
];

export default function MarketingPage() {
  const p = getPillar("marketing");
  return (
    <>
      <Floaters only="marketing" />
      <PageHero
        eyebrow="Marketing & Growth · by SMEmarket"
        title="More customers, on autopilot."
        intro="AI-powered ads, search, social, content and sales outreach automation for UAE SMEs. Our AI agents do the work, our team signs it off, and you watch it live on one dashboard."
        image="/images/cafe-owners.jpg"
        alt="Two café owners behind their counter"
        person={p.person}
        tone={p.tone}
        actions={
          <>
            <Button href="#services" size="lg" arrow className="!rounded-full">
              See the services
            </Button>
            <Button href={studioSignup()} size="lg" variant="outline" className="!rounded-full">
              Start on Growth Studio
            </Button>
          </>
        }
        note={<>{MARKETING.length} services · month to month, no long contract</>}
      />

      {/* second on the page: every service as one list, each with its own page here */}
      <section id="services" className="scroll-mt-16 bg-paper pb-14 pt-6 md:pb-24 md:pt-10">
        <div className="container-x">
          <SectionHead eyebrow="The services" title="Seven ways to bring customers in." intro="Open any service to see what you get, how the AI and our team split the work, and what you watch on your dashboard." />
          <div className="mt-8 md:mt-14">
            <ServiceList items={MARKETING} />
          </div>
        </div>
      </section>

      {/* after the services: the way into Growth Studio, where owners sign up and run their marketing online */}
      <section className="bg-paper pb-10 md:pb-14">
        <div className="container-x">
          <a
            href={studioSignup()}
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
              Sign up free <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </span>
          </a>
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

      <section className="section-y bg-paper-2">
        <div className="container-x grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <SectionHead eyebrow="Not sure where to start?" title="Tap what sounds like you." intro="It goes straight into the form below, ready to send." />
          <AskBoard
            form="marketing"
            items={[
              { q: "I need more enquiries every month.", topic: "AI Ad Engine" },
              { q: "Nobody finds us on Google.", topic: "AI Search & SEO" },
              { q: "Our Instagram looks dead.", topic: "Autopilot Social" },
              { q: "We need a proper video of the business.", topic: "Brand Film Studio" },
              { q: "Our website is old and slow.", topic: "Conversion Websites" },
              { q: "I need more meetings with companies.", topic: "Sales Outreach Automation" },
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
          { q: "Do I have to take every service?", a: "No. Pick one, a few or all of them on the Growth Studio dashboard." },
          { q: "Is there a long contract?", a: "No. Monthly services run month to month. Websites and video shoots are a one-time price." },
          { q: "You use AI. Will it look like AI?", a: "No. AI helps us work faster; a person on our team checks and approves everything before it goes out, in your tone." },
          { q: "What is Growth Studio?", a: "The dashboard where you sign up, pick services and watch your results live. Brand Film Studio and AI Content Studio are made to order, so ask us for those here." },
        ]}
      />

      <OtherServices current="marketing" />
    </>
  );
}
