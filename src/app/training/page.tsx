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
  title: "Operators Room: AI bootcamp for SME owners in Dubai",
  description: "Two half-day, in-person AI sessions in Dubai for owners of 5 to 100-person firms. Build AI agents on your own work. No tech skills needed.",
  alternates: { canonical: "/training" },
};

/** Training is the Operators Room bootcamp: the next session up top, its full agenda, then questions. Real details only. */
export default function TrainingPage() {
  const p = getPillar("training");
  return (
    <>
      <Floaters only="training" />
      <EventHero />

      {/* the full detail: sessions, agenda, what you build, who teaches */}
      <section id="next" className="scroll-mt-16 bg-paper pb-14 pt-16 md:pb-24 md:pt-24">
        <div className="container-x">
          <SectionHead eyebrow="The day" title="Pick a session, or book both." intro="Morning and afternoon are booked separately. Each is about four hours, in person, on your own laptop." />
          <div className="mt-8 md:mt-12">
            <NextEvent />
          </div>
        </div>
      </section>

      <FormBlock
        id="ask"
        eyebrow="Questions?"
        title="Ask about the bootcamp, or training for your team."
        intro="Not sure which session fits, or want a private session for your team? Tell us and a person replies within one business day."
        person={p.person}
        tone={p.tone}
        wa="Hi SMEmarket, I have a question about the Operators Room bootcamp."
      >
        <LeadForm
          type="training"
          topics={["Grok session", "Claude session", "Both sessions", "Training for my team"]}
          topicLabel="I'm interested in"
          messageLabel="Your question"
          messagePlaceholder="Your role, team size, and what you'd like AI to help with."
          submitLabel="Send"
          meta={{ source: "training" }}
        />
      </FormBlock>

      <Faq
        tone="bg-paper-2"
        title="The bootcamp, answered."
        items={[
          { q: "Do I need tech skills?", a: "No. It's built for owners, not engineers, and you work on your own inbox, diary and pipeline with an instructor." },
          { q: "Which session should I pick?", a: `The Grok session (${E.sessions[0].time}) suits people new to AI who want a quick, simple setup. The Claude session (${E.sessions[1].time}) suits people already comfortable with AI who want to go deeper. You can book both.` },
          { q: "What does it cost?", a: `${E.price}. ${E.refund}.` },
          { q: "What should I bring?", a: "Your laptop, and an active subscription for your session: SuperGrok for the morning, Claude Pro for the afternoon." },
          { q: "Can I bring my ops manager?", a: "Yes. Each person needs their own seat." },
          { q: "Can you train my team privately?", a: "Yes. Pick Training for my team in the form above and we'll plan it with you." },
        ]}
      />

      <OtherServices current="training" />
    </>
  );
}
