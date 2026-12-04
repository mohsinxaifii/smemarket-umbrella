import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Handshake, ReceiptText } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import FormBlock from "@/components/ui/FormBlock";
import LeadForm from "@/components/forms/LeadForm";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import Faq from "@/components/home/Faq";
import PackageGrid from "@/components/services/PackageGrid";
import OtherServices from "@/components/services/OtherServices";
import { PACKAGES, PACKAGE_CATS } from "@/lib/offers";
import { getPillar } from "@/lib/site";

export const metadata: Metadata = {
  title: "Service Marketplace: fixed-price packages for SMEs",
  description: "Company setup and PRO, accounting and VAT, legal, HR and IT for UAE SMEs, as fixed-price packages from vetted partners. SMEmarket coordinates the work.",
  alternates: { canonical: "/marketplace" },
};

const WHY = [
  { icon: ReceiptText, t: "A fixed price", d: "Scope and price agreed before anything starts. No hourly surprises." },
  { icon: BadgeCheck, t: "Vetted partners", d: "Every partner is checked by us before they deliver a single package." },
  { icon: Handshake, t: "One point of contact", d: "You deal with us. We chase the partner, the paperwork and the deadlines." },
];

export default function MarketplacePage() {
  const p = getPillar("marketplace");
  return (
    <>
      <PageHero
        eyebrow="Service Marketplace · by SMEmarket"
        title="The services every SME needs, at a fixed price."
        intro="Company setup and PRO, accounting and VAT, legal, HR and IT. Ready-made packages from partners we've vetted, coordinated by our team."
        image="/images/accountant.jpg"
        alt="An accountant going through paperwork"
        person={p.person}
        tone={p.tone}
        actions={
          <>
            <Button href="#packages" size="lg" arrow className="!rounded-full">
              Browse packages
            </Button>
            <Button href="#ask" size="lg" variant="outline" className="!rounded-full">
              Ask for something else
            </Button>
          </>
        }
        note={<>{PACKAGES.length} packages across {PACKAGE_CATS.length} categories</>}
      />

      <section className="section-y bg-ink text-paper">
        <div className="container-x">
          <SectionHead dark eyebrow="Why buy here" title="Like hiring in-house, without the hiring." />
          <Reveal className="mt-8 grid gap-3 md:mt-12 md:grid-cols-3 md:gap-4" stagger={0.1}>
            {WHY.map((w) => (
              <div key={w.t} data-reveal className="group flex items-center gap-4 rounded-[20px] border border-rule-dark p-4 transition duration-300 hover:border-lime sm:block sm:rounded-[24px] sm:p-6 md:p-8">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lime text-ink transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <w.icon className="size-5" />
                </span>
                <h3 className="text-[19px] font-semibold tracking-tight sm:mt-8 sm:text-[22px]">{w.t}</h3>
                <p className="mt-2 hidden text-[15px] leading-relaxed text-paper/70 sm:block md:text-[16px]">{w.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="packages" className="section-y bg-paper-2">
        <div className="container-x">
          <SectionHead eyebrow="Packages" title="Pick a package. We'll quote it today." intro="Filter by what you need, then tap Request. Your choice lands in the form, ready to send." />
          <div className="mt-8 md:mt-12">
            <PackageGrid />
          </div>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="relative aspect-[16/11] overflow-hidden rounded-[28px]">
            <Image src="/images/signing.jpg" alt="Someone signing a document" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <p className="label">How it works</p>
            <h2 className="display mt-4 text-section">Request, approve, done.</h2>
            <Reveal as="ol" className="mt-8 space-y-3" stagger={0.1}>
              {[
                ["Request a package", "Or tell us what you need if it isn't listed."],
                ["Get a fixed quote", "Scope, price and timeline, from a partner we've vetted."],
                ["We coordinate it", "We keep the partner on time and keep you posted until it's done."],
              ].map(([t, d], i) => (
                <li key={t} data-reveal className="flex gap-4 rounded-[22px] bg-paper-2 p-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-[14px] font-semibold text-lime">{i + 1}</span>
                  <span>
                    <span className="block text-[18px] font-semibold">{t}</span>
                    <span className="mt-1 hidden text-[15px] leading-relaxed text-ink-2 sm:block">{d}</span>
                  </span>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <FormBlock
        id="ask"
        eyebrow="Request a package"
        title="What do you need done?"
        intro="Pick a category, or just describe it. We'll come back with a fixed quote from a vetted partner."
        person={p.person}
        tone={p.tone}
        wa="Hi SMEmarket, I'd like a quote for a service package."
      >
        <LeadForm
          type="marketplace"
          topics={[...PACKAGE_CATS, "Something else"]}
          topicLabel="Category"
          messageLabel="What do you need?"
          messagePlaceholder="The package, or what you need done, and by when."
          messageRequired
          submitLabel="Get a quote"
          meta={{ source: "marketplace" }}
        />
      </FormBlock>

      <Faq
        tone="bg-paper-2"
        title="The marketplace, answered."
        items={[
          { q: "Who does the work?", a: "Partners we've vetted: licensed PRO agents, accountants, lawyers and IT firms. We coordinate and stay your point of contact." },
          { q: "How is the price set?", a: "Each package has a fixed scope. You get a fixed quote before anything starts, and that's what you pay." },
          { q: "What if what I need isn't listed?", a: "Ask anyway. Use the form with Something else and we'll find the right partner." },
          { q: "Are you a partner? Can I offer my services here?", a: "Yes. Send your company through the Directory page and tell us what you'd like to offer." },
        ]}
      />

      <OtherServices current="marketplace" />
    </>
  );
}
