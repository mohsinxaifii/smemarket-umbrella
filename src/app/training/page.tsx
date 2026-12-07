import Floaters from "@/components/home/Floaters";
import type { Metadata } from "next";
import FormBlock from "@/components/ui/FormBlock";
import LeadForm from "@/components/forms/LeadForm";
import SectionHead from "@/components/ui/SectionHead";
import Faq from "@/components/home/Faq";
import OtherServices from "@/components/services/OtherServices";
import NextEvent, { EventHero } from "@/components/services/NextEvent";
import { NEXT_EVENT as E } from "@/lib/offers";
import { getPillar } from "@/lib/site";

export const metadata: Metadata = {
  title: "Grok Bot Academy: learn to run your business with AI agents",
  description: "Grok Bot Academy: a half-day, in-person session in Dubai where SME owners learn to improve their business with AI agents. No tech skills needed.",
  alternates: { canonical: "/training" },
};

/** Training is Grok Bot Academy: the next session up top, its full agenda, then questions. Real details only. */
export default function TrainingPage() {
  const p = getPillar("training");
  return (
    <>
      <Floaters only="training" />
      <EventHero />

      {/* the full detail: sessions, agenda, what you build, who teaches */}
      <section id="next" className="scroll-mt-16 bg-paper pb-14 pt-16 md:pb-24 md:pt-24">
        <div className="container-x">
          <SectionHead eyebrow="The day" title="Four hours that change how you work." intro="In person, on your own laptop, with an instructor beside you. You leave with AI agents running on your own business." />
          <div className="mt-8 md:mt-12">
            <NextEvent />
          </div>
        </div>
      </section>

      <FormBlock
        id="ask"
        eyebrow="Questions?"
        title="Ask about the academy, or training for your team."
        intro="Questions about the session, or want a private one for your team? Tell us and a person replies within one business day."
        person={p.person}
        tone={p.tone}
        wa="Hi SMEmarket, I have a question about Grok Bot Academy."
      >
        <LeadForm
          type="training"
          topics={["The next session", "Training for my team"]}
          topicLabel="I'm interested in"
          messageLabel="Your question"
          messagePlaceholder="Your role, team size, and what you'd like AI to help with."
          submitLabel="Send"
          meta={{ source: "training" }}
        />
      </FormBlock>

      <Faq
        tone="bg-paper-2"
        title="Grok Bot Academy, answered."
        items={[
          { q: "I'm not technical at all. Will I keep up?", a: "Yes. It's built for owners, not engineers. You work on your own laptop with an instructor next to you, one step at a time." },
          { q: "What will I walk out with?", a: "Grok set up on your own business: helping with your inbox, your diary and finding leads, plus the know-how to keep adding to it after the day." },
          { q: "What should I bring?", a: `${E.sessions[0].bring}.` },
          { q: "Can I bring someone from my team?", a: "Yes, and it helps. Each person needs their own seat." },
          { q: "Can you train my whole team privately?", a: "Yes. Pick Training for my team in the form above and we'll plan it around your business." },
        ]}
      />

      <OtherServices current="training" />
    </>
  );
}
