import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Bot, Check, UserCheck } from "lucide-react";
import Floaters from "@/components/home/Floaters";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import FormBlock from "@/components/ui/FormBlock";
import LeadForm from "@/components/forms/LeadForm";
import Faq from "@/components/home/Faq";
import { MARKETING, getOffer, studioSignup } from "@/lib/offers";
import { getPillar } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => MARKETING.map((m) => ({ slug: m.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const o = getOffer((await params).slug);
  if (!o) return {};
  return { title: `${o.name}: ${o.plain}`, description: o.line, alternates: { canonical: `/marketing/${o.slug}` } };
}

/**
 * One marketing service in full, on this site: the problem, what you get, how the AI agents and our team
 * split the work, and what you watch on the dashboard. Studio services sign up on Growth Studio;
 * made-to-order ones (video, AI content) end in the quote form.
 */
export default async function ServicePage({ params }: Props) {
  const o = getOffer((await params).slug);
  if (!o) notFound();
  const p = getPillar("marketing");
  const start = o.studio ? studioSignup(o.studio) : "#ask";
  const startLabel = o.studio ? "Start on Growth Studio" : "Get a quote";
  const others = MARKETING.filter((m) => m.slug !== o.slug);

  return (
    <>
      <Floaters only="marketing" />
      <PageHero
        eyebrow={`Marketing & Growth · ${o.plain}`}
        title={o.name}
        intro={o.line}
        image={o.img}
        alt=""
        person={{ ...p.person, role: o.studio ? "Runs on Growth Studio" : "Made to order" }}
        tone={p.tone}
        actions={
          <>
            <Button href={start} size="lg" arrow className="!rounded-full">
              {startLabel}
            </Button>
            <Button href="#included" size="lg" variant="outline" className="!rounded-full">
              What you get
            </Button>
          </>
        }
        note={
          <>
            The one number we report: <span className="text-lime">{o.kpi}</span>
          </>
        }
      />

      {/* the problem */}
      <section className="section-y bg-paper-2">
        <div className="container-x">
          <SectionHead eyebrow="Sound familiar?" title="What usually goes wrong." />
          <Reveal className="mt-8 grid gap-3 md:mt-12 md:grid-cols-3 md:gap-4" stagger={0.08}>
            {o.pain.map((x, i) => (
              <div key={x.t} data-reveal className="rounded-[24px] bg-card p-6 ring-1 ring-rule md:p-7">
                <span className="text-[14px] tabular-nums text-lime">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-[20px] font-medium leading-snug tracking-tight md:text-[22px]">{x.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2 md:text-[16px]">{x.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* what you get */}
      <section id="included" className="section-y scroll-mt-16 bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead eyebrow="What you get" title={`Inside ${o.name}.`} />
          <Reveal as="ul" className="border-t border-white/10" stagger={0.06}>
            {o.deliverables.map((d) => (
              <li key={d.t} data-reveal className="flex gap-4 border-b border-white/10 py-5 md:py-6">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-lime text-black">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                <span>
                  <span className="block text-[18px] font-medium tracking-tight md:text-[20px]">{d.t}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-ink-2 md:text-[16px]">{d.d}</span>
                </span>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* the AI side, made plain: who does what, and when */}
      <section className="section-y bg-paper-2">
        <div className="container-x">
          <SectionHead eyebrow="How it runs" title="AI agents do the work. People sign it off." intro="Every step has an agent doing the heavy lifting and a person on our team approving it." />
          <div className="mt-8 overflow-hidden rounded-[24px] ring-1 ring-rule md:mt-12 md:rounded-[28px]">
            <div className="hidden grid-cols-[180px_1fr_1fr] gap-6 border-b border-white/10 bg-card px-7 py-4 text-[14px] text-muted md:grid">
              <span>When</span>
              <span className="flex items-center gap-2">
                <Bot className="size-4 text-lime" /> AI agents
              </span>
              <span className="flex items-center gap-2">
                <UserCheck className="size-4 text-lime" /> Our team
              </span>
            </div>
            {o.rhythm.map((r) => (
              <div key={r.when} className="grid gap-3 border-b border-white/10 bg-paper px-5 py-5 last:border-0 md:grid-cols-[180px_1fr_1fr] md:gap-6 md:px-7 md:py-6">
                <span className="text-[17px] font-medium text-lime">{r.when}</span>
                <span className="flex gap-2.5 text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                  <Bot className="mt-1 size-4 shrink-0 text-lime md:hidden" /> {r.agents}
                </span>
                <span className="flex gap-2.5 text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
                  <UserCheck className="mt-1 size-4 shrink-0 text-lime md:hidden" /> {r.team}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* the dashboard */}
      <section className="section-y bg-paper">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[28px] border border-lime/25 bg-lime/[0.05] p-6 md:rounded-[36px] md:p-12">
            <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-lime/15 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
              <div>
                <p className="label">Your dashboard</p>
                <h2 className="display mt-4 text-section">Watch it work, live.</h2>
                <p className="mt-4 max-w-md text-[17px] leading-relaxed text-ink-2">
                  {o.studio ? "Sign up on Growth Studio and these numbers are on your dashboard from day one." : "We report these to you as the work goes out."}
                </p>
                <div className="mt-8">
                  <Button href={start} size="lg" arrow className="!rounded-full">
                    {startLabel}
                  </Button>
                </div>
              </div>
              <ul className="grid grid-cols-2 gap-3">
                {o.dashboard.map((d, i) => (
                  <li key={d} className={`rounded-[20px] p-5 ring-1 ${i === 0 ? "bg-lime text-black ring-lime" : "bg-card ring-rule"}`}>
                    <span className={`block text-[13px] ${i === 0 ? "text-black/60" : "text-muted"}`}>{i === 0 ? "The one number" : "Also tracked"}</span>
                    <span className="mt-6 block text-[18px] font-medium leading-tight tracking-tight md:text-[20px]">{d}</span>
                    <span aria-hidden className={`mt-4 block h-1.5 overflow-hidden rounded-full ${i === 0 ? "bg-black/15" : "bg-white/10"}`}>
                      <span className={`block h-full rounded-full ${i === 0 ? "bg-black" : "bg-lime/70"}`} style={{ width: `${[78, 62, 48, 70][i] ?? 55}%` }} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {!o.studio && (
        <FormBlock
          id="ask"
          eyebrow="Get a quote"
          title={`Tell us about your ${o.plain.toLowerCase()}.`}
          intro="A few lines about the business and what you'd like. A person replies within one business day."
          person={p.person}
          tone={p.tone}
          wa={`Hi SMEmarket, I'd like a quote for ${o.name}.`}
        >
          <LeadForm
            type="marketing"
            topics={[o.name]}
            topicLabel="Service"
            askSite
            messageLabel="Your goal"
            messagePlaceholder="What the business does, and what you'd like made."
            messageRequired
            submitLabel="Get my quote"
            meta={{ source: `marketing/${o.slug}` }}
          />
        </FormBlock>
      )}

      <Faq tone={o.studio ? "bg-paper-2" : "bg-paper"} title={`${o.name}, answered.`} items={o.faq} />

      {/* the rest of the marketing services, as the same list */}
      <section className="section-y bg-paper">
        <div className="container-x">
          <p className="label">More marketing services</p>
          <ul className="mt-6 grid gap-x-8 border-t border-white/10 sm:grid-cols-2">
            {others.map((m) => (
              <li key={m.slug} className="border-b border-white/10">
                <Link href={`/marketing/${m.slug}`} className="group flex items-center justify-between gap-4 py-5">
                  <span>
                    <span className="block text-[19px] font-medium tracking-tight transition-colors group-hover:text-lime md:text-[21px]">{m.name}</span>
                    <span className="block text-[14px] text-muted">{m.plain}</span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-white/35 transition group-hover:rotate-45 group-hover:text-lime" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
