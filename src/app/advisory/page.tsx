import Floaters from "@/components/home/Floaters";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Building2, Compass, Handshake, Landmark, Route, Users } from "lucide-react";
import Swipe from "@/components/ui/Swipe";
import PhotoBand from "@/components/ui/PhotoBand";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import FormBlock from "@/components/ui/FormBlock";
import LeadForm from "@/components/forms/LeadForm";
import AskBoard from "@/components/forms/AskBoard";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import Marketplace from "@/components/home/Marketplace";
import Faq from "@/components/home/Faq";
import OtherServices from "@/components/services/OtherServices";
import { APP, FAQ, getPillar } from "@/lib/site";

export const metadata: Metadata = {
  title: "Business Advisory for UAE SMEs",
  description: "Business advice from people who have run SMEs: strategy, finance and cash flow, setup and structure, expansion, operations, and buying or selling a business in the UAE.",
  alternates: { canonical: "/advisory" },
};

const BUY = [
  { t: "Browse curated listings", d: "Every business is reviewed before it goes up. Filter by city, industry and price." },
  { t: "Ask us about it", d: "Send a message or WhatsApp us about any listing. A person replies within one business day." },
  { t: "Get the full picture", d: "We share the name, the books and the lease, and arrange a visit with the owner." },
  { t: "Check, agree, sign", d: "We help you check the figures and agree terms, all the way to the SPA." },
];
const SELL = [
  { t: "Answer 7 quick questions", d: "About two minutes, no account needed. Nothing is published when you send it." },
  { t: "We review and prepare it", d: "We check your business and write the listing with you. Your business name stays private." },
  { t: "We handle the buyers", d: "Every enquiry comes to us first. We qualify buyers and only bring you the serious ones." },
  { t: "Sell, then pay", d: "Listing is free. 5% of the final price, only when the SPA is signed." },
];

/**
 * What we advise on. Placeholder copy written by us (Dec 2026) until Ahmed sends the final advisory content;
 * the layout is final, so swapping the words here is all that's needed.
 */
const AREAS = [
  { icon: Compass, img: "whiteboard", t: "Strategy & growth", d: "Where to focus next year, what to stop, and a plan with numbers you can track." },
  { icon: Landmark, img: "accounts", t: "Finance & cash flow", d: "Pricing, margins, cash flow and funding: know what the business really makes." },
  { icon: Building2, img: "signing", t: "Setup & structure", d: "Licences, free zone or mainland, partners and shareholdings, set up right." },
  { icon: Route, img: "dubai-towers", t: "Expansion", d: "A second branch, a new emirate or the wider GCC: when, where and how much." },
  { icon: Users, img: "team-meeting", t: "Operations & people", d: "Hiring, roles, processes and where AI can take work off your team." },
  { icon: Handshake, img: "handshake", t: "Buying or selling", d: "Valuation, finding the right business or buyer, and the deal through to the SPA." },
];

const HOW = [
  { t: "Tell us the decision", d: "A few lines on what you're weighing up. Everything stays confidential." },
  { t: "A first call, free", d: "An advisor who has run a business listens and asks the hard questions." },
  { t: "A clear plan", d: "Options, numbers and a recommendation, in plain words." },
  { t: "We stay with you", d: "One-off advice or a regular check-in, whatever the decision needs." },
];

export default function AdvisoryPage() {
  const p = getPillar("advisory");
  return (
    <>
      <Floaters only="advisory" />
      <PageHero
        eyebrow="Business Advisory · by SMEmarket"
        title="Advice for the big decisions."
        intro="Strategy, finance, structure, expansion, and buying or selling a business. Practical advice for UAE SMEs from people who have run one."
        image="/images/advice-cafe.jpg"
        alt="An owner talking through plans over coffee"
        person={p.person}
        tone={p.tone}
        actions={
          <>
            <Button href="#ask" size="lg" arrow className="!rounded-full">
              Talk to an advisor
            </Button>
            <Button href="#deals" size="lg" variant="outline" className="!rounded-full">
              Buy or sell a business
            </Button>
          </>
        }
      />

      {/* what we advise on: the whole business, not only deals */}
      <section className="section-y bg-paper-2">
        <div className="container-x">
          <SectionHead eyebrow="What we advise on" title="The decisions that are hard to make alone." intro="From our in-house team: people who have run, grown, bought and sold businesses." />
          <Reveal className="mt-7 grid gap-2 md:mt-12 md:grid-cols-2 md:gap-4 lg:grid-cols-3" stagger={0.07}>
            {AREAS.map((a) => (
              <div key={a.t} data-reveal className="group flex gap-4 overflow-hidden rounded-[20px] bg-card p-3 ring-1 ring-rule transition hover:ring-lime/50 md:flex-col md:gap-0 md:rounded-[28px]">
                <span className="relative size-[64px] shrink-0 overflow-hidden rounded-[14px] sm:size-[92px] md:aspect-[16/9] md:size-auto md:w-full md:rounded-[20px]">
                  <Image src={`/images/${a.img}.jpg`} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 92px" className="object-cover grayscale transition-transform duration-700 ease-out-expo group-hover:scale-[1.06]" />
                  <span className="absolute left-3 top-3 hidden size-10 place-items-center rounded-xl bg-black/60 text-lime backdrop-blur md:grid">
                    <a.icon className="size-5" strokeWidth={1.75} />
                  </span>
                </span>
                <span className="self-center md:self-auto md:px-3 md:pb-3 md:pt-5">
                  <span className="block text-[18px] font-medium tracking-tight md:text-[21px]">{a.t}</span>
                  <span className="mt-1 hidden text-[15px] leading-relaxed text-ink-2 sm:block">{a.d}</span>
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* how advisory works */}
      <section className="section-y bg-paper">
        <div className="container-x">
          <SectionHead eyebrow="How it works" title="From a question to a clear next step." />
          <Reveal className="mt-8 grid gap-3 md:mt-12 md:grid-cols-2 md:gap-4 lg:grid-cols-4" stagger={0.1}>
            {HOW.map((h, i) => (
              <div key={h.t} data-reveal className="flex items-center gap-4 rounded-[20px] bg-paper-2 p-4 sm:block sm:rounded-[24px] sm:p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lime/10 text-[15px] font-medium text-lime ring-1 ring-lime/25">{i + 1}</span>
                <h3 className="text-[18px] font-medium tracking-tight sm:mt-8 sm:text-[21px]">{h.t}</h3>
                <p className="mt-2 hidden text-[15px] leading-relaxed text-ink-2 sm:block">{h.d}</p>
              </div>
            ))}
          </Reveal>
          <div className="mt-10 md:mt-14">
            <p className="mb-4 text-[16px] font-medium">Owners ask us most. Tap one to send it:</p>
            <AskBoard
              form="advisory"
              items={[
                { q: "Should I open a second branch or wait?", topic: "Expansion" },
                { q: "Why are sales up but there's no cash in the bank?", topic: "Finance & cash flow" },
                { q: "Free zone or mainland for my next company?", topic: "Setup & structure" },
                { q: "What is my business actually worth?", topic: "Buying or selling" },
                { q: "Where can AI save my team time?", topic: "Operations & people" },
              ]}
            />
          </div>
        </div>
      </section>

      <PhotoBand title="The kinds of businesses that change hands here." tone="bg-paper-2" />

      {/* buying or selling: one part of advisory, with its own steps */}
      <section id="deals" className="section-y scroll-mt-16 bg-paper-2">
        <div className="container-x">
          <p className="label">Buying or selling a business</p>
          <h2 className="display mt-4 max-w-3xl text-section">Four steps, whichever side of the table you&apos;re on.</h2>
          <div className="mt-8 md:mt-14">
          <Swipe bp="lg" desktop="lg:grid lg:grid-cols-2 lg:gap-4" itemWidth="88%">
            {[
              { side: "Buying", steps: BUY, href: APP.listings, cta: "Browse businesses", dark: false, img: "/images/cafe-counter.jpg", alt: "A café counter, the kind of business you could own" },
              { side: "Selling", steps: SELL, href: APP.sell, cta: "Start your listing", dark: true, img: "/images/handshake.jpg", alt: "Two business owners shaking hands on a deal" },
            ].map((c) => (
              <div key={c.side} className={`group flex h-full flex-col overflow-hidden rounded-[24px] md:rounded-[28px] ${c.dark ? "bg-paper-2 text-ink" : "bg-card ring-1 ring-rule"}`}>
                <div className="relative aspect-[16/7] overflow-hidden">
                  <Image src={c.img} alt={c.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]" />
                  <span className={`absolute left-5 top-5 rounded-full px-3 py-1 text-[14px] font-medium ${c.dark ? "bg-lime text-black" : "bg-paper text-ink"}`}>{c.side}</span>
                </div>
                <div className="flex flex-1 flex-col p-5 pt-1 md:p-9 md:pt-3">
                <Reveal as="ul" stagger={0.08}>
                  {c.steps.map((s, i) => (
                    <li key={s.t} data-reveal className={`flex gap-3.5 border-b py-4 last:border-0 md:gap-4 md:py-5 ${c.dark ? "border-rule-dark" : "border-rule"}`}>
                      <span className={`grid size-9 shrink-0 place-items-center rounded-full text-[14px] font-medium ${c.dark ? "bg-lime text-black" : "bg-paper-2 text-lime"}`}>{i + 1}</span>
                      <span>
                        <span className="block text-[17px] font-medium md:text-[19px]">{s.t}</span>
                        <span className={`mt-1 hidden text-[15px] leading-relaxed sm:block md:text-[16px] ${c.dark ? "text-ink/70" : "text-ink-2"}`}>{s.d}</span>
                      </span>
                    </li>
                  ))}
                </Reveal>
                <a href={c.href} className={`group mt-6 inline-flex h-12 w-fit items-center gap-2 rounded-full px-5 text-[15px] font-medium ${c.dark ? "bg-lime text-black" : "bg-paper-2 text-ink"}`}>
                  {c.cta} <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                </a>
                </div>
              </div>
            ))}
          </Swipe>
          </div>
        </div>
      </section>

      <Marketplace head={false} cards={false} />

      <FormBlock
        id="ask"
        eyebrow="Talk to an advisor"
        title="What are you working on?"
        intro="A big decision, a plan, the numbers, or a deal. Tell us a little and an advisor replies within one business day. Everything stays confidential."
        person={p.person}
        tone={p.tone}
        wa="Hi SMEmarket, I'd like to talk to an advisor about my business."
      >
        <LeadForm
          type="advisory"
          topics={AREAS.map((a) => a.t)}
          topicLabel="I want help with"
          messageLabel="Your message"
          messagePlaceholder="Your business, the decision you're weighing up, and your timeline."
          messageRequired
          meta={{ source: "advisory" }}
        />
      </FormBlock>

      <Faq
        items={[
          { q: "What kind of advice do you give?", a: "Practical business advice for SMEs: strategy and growth, finance and cash flow, setup and structure, expansion, operations and people, and buying or selling a business." },
          { q: "Who are the advisors?", a: "Our in-house team: people who have run, grown, bought and sold businesses in the UAE." },
          { q: "Is the first conversation free?", a: "Yes. Tell us what you're weighing up and an advisor will call you. We agree any paid work with you up front." },
          ...FAQ.slice(2, 5),
        ]}
        title="Advisory, answered."
        tone="bg-paper-2"
      />

      <OtherServices current="advisory" />
    </>
  );
}
