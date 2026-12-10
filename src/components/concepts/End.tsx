import { UserRoundCheck } from "lucide-react";
import FormBlock from "@/components/ui/FormBlock";
import AuditForm from "./AuditForm";
import Faq from "@/components/home/Faq";
import { getPillar } from "@/lib/site";
import { FAQ } from "./web-data";

/** The shared ending of both concept pages: the quote form, then questions. */
export default function End({ source }: { source: string }) {
  const p = getPillar("marketing");
  return (
    <>
      <FormBlock
        id="ask"
        eyebrow="Free website audit"
        title="Get your free website audit."
        intro="Send your site and how to reach you. One of our specialists reviews it and replies within one business day with what to fix first. No site yet? Leave it blank and we'll plan it with you."
        person={p.person}
        tone={p.tone}
        wa="Hi SMEmarket, I'd like a free conversion audit of my website."
        badge={
          <span className="grid size-16 place-items-center rounded-2xl bg-lime text-black shadow-[0_12px_40px_-10px_rgba(212,255,63,.6)]">
            <UserRoundCheck className="size-7" />
          </span>
        }
      >
        <AuditForm source={source} />
      </FormBlock>
      <div id="faq">
        <Faq tone="bg-paper-2" title="Websites, answered." items={FAQ} />
      </div>
    </>
  );
}
