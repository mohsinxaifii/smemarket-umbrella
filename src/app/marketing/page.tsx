import Floaters from "@/components/home/Floaters";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import FormBlock from "@/components/ui/FormBlock";
import LeadForm from "@/components/forms/LeadForm";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import Faq from "@/components/home/Faq";
import ServiceList from "@/components/services/ServiceList";
import StudioFeed from "@/components/services/StudioFeed";
import OtherServices from "@/components/services/OtherServices";
import { MARKETING, studioSignup } from "@/lib/offers";
import { getPillar } from "@/lib/site";

export const metadata: Metadata = {
  title: "Marketing & Growth for UAE SMEs",
  description: "Paid Ads, Search & SEO, Sales Outreach, Social Media, AI Content, Video Production and Websites for UAE SMEs, run from the Growth Studio dashboard.",
  alternates: { canonical: "/marketing" },
};

const HOW = [
  { t: "Sign up on Growth Studio", d: "More enquiries, more footfall, a new launch. A few lines is enough." },
  { t: "Pick your services", d: "Sign up on Growth Studio and tick the services that will move that number." },
  { t: "AI agents do the work", d: "They read your business, then research, write, design and publish. Nothing goes live without your OK." },
  { t: "You approve, then watch it live", d: "Each service has one number that shows whether it's working." },
];

export default function MarketingPage() {
  const p = getPillar("marketing");
  return (
    <>
      <Floaters only="marketing" />
      <PageHero
        eyebrow="Marketing & Growth · by SMEmarket"
        title="More customers, on autopilot."
        intro="Growth Studio's AI agents run your ads, search, social and outreach from your own accounts. You approve what goes live."
        image="/images/marketing-owner-phone.jpg"
        pos="50% 35%"
        live={<StudioFeed />}
        alt="A business owner smiling at new enquiries on her phone"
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
          <SectionHead eyebrow="The services" title="Seven ways to bring customers in." />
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
            </span>
            <span className="relative inline-flex h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-lime px-6 text-[15px] font-medium text-black shadow-[0_0_40px_-8px_rgba(212,255,63,.6)] md:self-auto">
              Sign up free <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </span>
          </a>
        </div>
      </section>

      {/* how it works, as one quiet row: four short steps on a line */}
      <section className="bg-paper pb-16 pt-6 md:pb-24 md:pt-10">
        <div className="container-x">
          <p className="label">How it works</p>
          <Reveal as="ol" className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0" stagger={0.1}>
            {HOW.map((h, i) => (
              <li key={h.t} data-reveal className="relative lg:pr-8">
                <span className="flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-lime/40 text-[13px] text-lime">{i + 1}</span>
                  <span aria-hidden className="hidden h-px flex-1 bg-gradient-to-r from-lime/40 to-transparent lg:block" />
                </span>
                <h3 className="mt-4 text-[19px] font-medium tracking-tight md:text-[20px]">{h.t}</h3>
              </li>
            ))}
          </Reveal>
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
          { q: "I'm not a marketing person. Can I still use this?", a: "Yes, that's who it's for. You tell Growth Studio about your business in plain words, the AI agents do the work, and you just say yes or no to what they make." },
          { q: "Will the AI post something without asking me?", a: "No. Nothing goes live until you approve it, and the ads run from your own accounts, so you can always see what's out there." },
          { q: "Do I have to sign up for everything?", a: "No. Most owners start with one service, usually ads or Google, and add more once they see it working." },
          { q: "Am I locked into a contract?", a: "No. Monthly services run month to month, so you can stop whenever you like. Websites and video shoots are a one-off price." },
          { q: "How do I know it's actually working?", a: "Every service has one number you watch on your dashboard, like cost per enquiry for ads. If that number isn't moving, you'll see it as clearly as we do." },
        ]}
      />

      <OtherServices current="marketing" />
    </>
  );
}
