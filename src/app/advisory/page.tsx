import Floaters from "@/components/home/Floaters";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Compass, Map, Route, Scale } from "lucide-react";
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
  title: "Advisory: buy or sell a UAE business",
  description: "Buy or sell a UAE business with SMEmarket. Curated listings reviewed by our team, quiet selling with a 5% fee only on success, plus valuation and advice on the big decisions.",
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

/** Advice around the deal, and beyond it. */
const AREAS = [
  { icon: Scale, img: "accounts", t: "Valuation", d: "What the business is really worth, from its numbers, its lease and its market." },
  { icon: Compass, img: "whiteboard", t: "A second opinion", d: "Is the price fair, what to check, and what to ask the other side before you sign." },
  { icon: Map, img: "sticky-notes", t: "Getting ready to sell", d: "What to fix in the next year so buyers pay more and the deal moves faster." },
  { icon: Route, img: "team-meeting", t: "Strategy", d: "The next stage after you buy: positioning, planning and a clear next step." },
];

export default function AdvisoryPage() {
  const p = getPillar("advisory");
  return (
    <>
      <Floaters only="advisory" />
      <PageHero
        eyebrow="Advisory · by SMEmarket"
        title="Buy or sell a UAE business."
        intro="Curated businesses for sale, checked before they go up. One team that handles every enquiry and advises you from first question to signed SPA."
        image="/images/keys.jpg"
        alt="A new shop owner holding up the keys"
        person={p.person}
        tone={p.tone}
        actions={
          <>
            <Button href={APP.listings} size="lg" arrow className="!rounded-full">
              Browse businesses
            </Button>
            <Button href={APP.sell} size="lg" variant="outline" className="!rounded-full">
              Sell your business
            </Button>
          </>
        }
      />

      <PhotoBand title="The kinds of businesses that change hands here." tone="bg-paper" />

      {/* how it works, both sides */}
      <section className="section-y bg-paper-2">
        <div className="container-x">
          <p className="label">How it works</p>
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

      <section className="section-y bg-paper">
        <div className="container-x">
          <SectionHead eyebrow="Advice around the deal" title="The decisions that are hard to make alone." intro="From our in-house team: people who have run, bought and sold businesses." />
          <Reveal className="mt-7 grid gap-2 md:mt-12 md:grid-cols-2 md:gap-4 lg:grid-cols-4" stagger={0.08}>
            {AREAS.map((a) => (
              <div key={a.t} data-reveal className="group flex gap-4 overflow-hidden rounded-[20px] bg-card p-3 ring-1 ring-rule transition hover:ring-ink md:flex-col md:gap-0 md:rounded-[28px]">
                <span className="relative size-[64px] shrink-0 sm:size-[92px] overflow-hidden rounded-[14px] md:aspect-[16/10] md:size-auto md:w-full md:rounded-[20px]">
                  <Image src={`/images/${a.img}.jpg`} alt="" fill sizes="(min-width:1024px) 22vw, (min-width:768px) 45vw, 92px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.06]" />
                  <span className={`absolute left-3 top-3 hidden size-10 place-items-center rounded-xl md:grid ${p.tone}`}>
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
          <div className="mt-10 md:mt-14">
            <p className="mb-4 text-[16px] font-medium">Owners ask us most. Tap one to send it:</p>
            <AskBoard
              form="advisory"
              items={[
                { q: "What is my business actually worth?", topic: "Valuation" },
                { q: "Is this business I'm looking at priced fairly?", topic: "Buy a business" },
                { q: "How do I sell without my staff finding out?", topic: "Sell a business" },
                { q: "How do I get ready to sell in a year?", topic: "Sell a business" },
                { q: "Should I open a second branch or wait?", topic: "Strategy advice" },
              ]}
            />
          </div>
        </div>
      </section>

      <FormBlock
        id="ask"
        eyebrow="Talk to an advisor"
        title="What are you working on?"
        intro="Buying, selling, a valuation or a big decision. Tell us a little and a person replies within one business day. Everything stays confidential."
        person={p.person}
        tone={p.tone}
        wa="Hi SMEmarket, I'd like to talk about buying or selling a business."
      >
        <LeadForm
          type="advisory"
          topics={["Buy a business", "Sell a business", "Valuation", "Strategy advice"]}
          topicLabel="I want help with"
          messageLabel="Your message"
          messagePlaceholder="Industry, area, budget or asking price, timeline… whatever you know so far."
          messageRequired
          meta={{ source: "advisory" }}
        />
      </FormBlock>

      <Faq items={FAQ.slice(1, 5)} title="Buying and selling, answered." tone="bg-paper-2" />

      <OtherServices current="advisory" />
    </>
  );
}
