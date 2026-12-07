import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Floaters from "@/components/home/Floaters";
import FormBlock from "@/components/ui/FormBlock";
import LeadForm from "@/components/forms/LeadForm";
import Faq from "@/components/home/Faq";
import { StartBar, More } from "@/components/services/kit";
import PaidAds from "@/components/services/pages/PaidAds";
import SearchSeo from "@/components/services/pages/SearchSeo";
import SalesOutreach from "@/components/services/pages/SalesOutreach";
import SocialMedia from "@/components/services/pages/SocialMedia";
import AiContent from "@/components/services/pages/AiContent";
import VideoProduction from "@/components/services/pages/VideoProduction";
import Websites from "@/components/services/pages/Websites";
import { MARKETING, getOffer, type Offer } from "@/lib/offers";
import { getPillar } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => MARKETING.map((m) => ({ slug: m.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const o = getOffer((await params).slug);
  if (!o) return {};
  return { title: `${o.name}: ${o.plain}`, description: o.line, alternates: { canonical: `/marketing/${o.slug}` } };
}

/** Each service has its own page, laid out for what it does; they share only the ending. */
const PAGES: Record<string, (p: { o: Offer }) => React.ReactNode> = {
  "paid-ads": PaidAds,
  "seo-optimisation": SearchSeo,
  "sdr-outreach": SalesOutreach,
  "social-media-management": SocialMedia,
  "ai-content": AiContent,
  videography: VideoProduction,
  "website-redesign": Websites,
};

export default async function ServicePage({ params }: Props) {
  const o = getOffer((await params).slug);
  if (!o) notFound();
  const p = getPillar("marketing");
  const Body = PAGES[o.slug];

  return (
    <>
      <Floaters only="marketing" />
      <Body o={o} />

      {o.studio ? (
        <StartBar o={o} />
      ) : (
        <FormBlock
          id="ask"
          eyebrow="Get a quote"
          title="Tell us what you'd like made."
          intro="A few lines about the business. A person replies within one business day."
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

      <Faq tone="bg-paper" title={`${o.name}, answered.`} items={o.faq} />
      <More o={o} />
    </>
  );
}
