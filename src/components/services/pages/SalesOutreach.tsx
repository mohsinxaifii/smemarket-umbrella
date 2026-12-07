import Image from "next/image";
import { Building2, Linkedin, Mail, Send } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Hero, Head, Section, Included, RAIL } from "@/components/services/kit";
import type { Offer } from "@/lib/offers";

const PROSPECTS = [
  ["Gulf Freight Solutions", "Logistics · Jebel Ali", "Operations Manager"],
  ["Noor Medical Centre", "Clinic group · Abu Dhabi", "Practice Manager"],
  ["Al Marwa Contracting", "Fit-out · Dubai", "Procurement Lead"],
  ["Coastline Hotels", "Hospitality · RAK", "Head of Purchasing"],
  ["Sahara Trading LLC", "Wholesale · Sharjah", "General Manager"],
];

export default function SalesOutreach({ o }: { o: Offer }) {
  return (
    <>
      <Hero
        o={o}
        art={
          <div className="relative mx-auto max-w-[520px] pb-20">
            <div className="rounded-[20px] bg-white text-black shadow-[0_40px_100px_-30px_rgba(0,0,0,.95)]">
              <div className="flex items-center justify-between border-b border-black/10 px-5 py-3 text-[12px]">
                <span className="font-medium">New message</span>
                <span className="rounded-full bg-lime px-2 py-0.5 text-[10px] font-medium">Written by AI</span>
              </div>
              <div className="space-y-2 border-b border-black/10 px-5 py-3 text-[12px]">
                <p>
                  <span className="text-black/45">To </span>Omar · Operations Manager, Gulf Freight Solutions
                </p>
                <p>
                  <span className="text-black/45">Subject </span>Cold storage for your Jebel Ali loads
                </p>
              </div>
              <div className="space-y-3 px-5 py-4 text-[13px] leading-relaxed text-black/80">
                <p>Hi Omar,</p>
                <p>Saw Gulf Freight just added reefer routes to Oman. We run 40 cold-storage bays five minutes from Gate 4, and a few open up this month.</p>
                <p>Worth a 15-minute call next week to see if they fit?</p>
                <p>Rashid, Al Noor Cold Stores</p>
              </div>
              <div className="flex items-center justify-between border-t border-black/10 px-5 py-3">
                <span className="text-[11px] text-black/45">Step 1 of 4 · email</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black px-3.5 py-1.5 text-[12px] font-medium text-white">
                  <Send className="size-3.5" /> Approve & send
                </span>
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 max-w-[260px] rounded-[18px] rounded-br-[4px] bg-lime p-3.5 text-black shadow-2xl sm:-right-8">
              <p className="text-[11px] text-black/55">Reply from Omar · 2 days later</p>
              <p className="mt-1 text-[13px] font-medium leading-snug">Good timing. Can you do Thursday at 11?</p>
            </div>
          </div>
        }
      />

      {/* who it goes after */}
      <Section alt>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Head label="Step 1 · Who to contact" note="Describe your best customer once. The AI finds real businesses and the right person inside each one.">
            A list of the right people, not a spam list.
          </Head>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-[320px_1fr]">
          <div className="rounded-[22px] bg-card p-6 ring-1 ring-rule">
            <p className="text-[13px] text-muted">Your ideal customer</p>
            {[
              ["Industry", ["Logistics", "Wholesale", "Hospitality"]],
              ["Where", ["Dubai", "Abu Dhabi", "Northern Emirates"]],
              ["Size", ["20–500 staff"]],
              ["Person", ["Operations", "Purchasing"]],
            ].map(([k, vs]) => (
              <div key={k as string} className="mt-4">
                <span className="text-[12px] text-white/40">{k}</span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {(vs as string[]).map((v) => (
                    <span key={v} className="rounded-full bg-white/[0.07] px-2.5 py-1 text-[12px]">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Reveal as="ul" className="overflow-hidden rounded-[22px] ring-1 ring-rule" stagger={0.05}>
            {PROSPECTS.map(([c, t, r]) => (
              <li key={c} data-reveal className="flex items-center gap-4 border-b border-white/10 bg-card px-5 py-4 last:border-0">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.06]">
                  <Building2 className="size-5 text-white/60" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-medium">{c}</span>
                  <span className="block text-[13px] text-white/45">{t}</span>
                </span>
                <span className="hidden text-[13px] text-white/60 sm:block">{r}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* the sequence */}
      <Section>
        <Head label="Step 2 · The messages" note="A short, personal sequence across email and LinkedIn. It stops the moment someone replies.">
          Four touches. Each one written for that person.
        </Head>
        <div className={`relative mt-10 grid gap-4 md:mt-14 md:grid-cols-4 ${RAIL} max-md:*:w-[64%]`}>
          <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-lime/50 via-lime/20 to-transparent md:block" />
          {[
            [Mail, "Day 1", "Email", "A short note about something real in their business."],
            [Linkedin, "Day 3", "LinkedIn", "A connection request with one line, no pitch."],
            [Mail, "Day 7", "Follow-up", "A useful idea or example, in two sentences."],
            [Mail, "Day 12", "Last note", "A polite close. Easy to say yes, or no."],
          ].map(([I, d, t, s]) => {
            const Ic = I as typeof Mail;
            return (
              <div key={d as string} className="relative">
                <span className="relative z-10 grid size-11 place-items-center rounded-full bg-paper text-lime ring-1 ring-lime/40">
                  <Ic className="size-5" />
                </span>
                <p className="mt-5 text-[13px] text-white/45">{d as string}</p>
                <p className="mt-1 text-[19px] font-medium tracking-tight">{t as string}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{s as string}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* replies, sorted */}
      <Section alt>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Head label="Step 3 · The replies" note="Replies are read and sorted for you. The interested ones land in your inbox, ready for a call.">
              You only talk to people who want to talk.
            </Head>
            <div className="mt-10 space-y-2.5">
              {[
                ["Interested", "Good timing. Can you do Thursday at 11?", "Omar, Gulf Freight", true],
                ["Interested", "Send me your rates for 10 bays.", "Layla, Coastline Hotels", true],
                ["Not now", "We're covered until Q3, try us then.", "Sahara Trading", false],
                ["Wrong person", "Please speak to our procurement team.", "Noor Medical", false],
              ].map(([tag, msg, who, hot]) => (
                <div key={msg as string} className={`flex items-start gap-3 rounded-[16px] p-4 ring-1 ${hot ? "bg-lime/[0.07] ring-lime/30" : "bg-card ring-rule"}`}>
                  <span className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${hot ? "bg-lime text-black" : "bg-white/10 text-white/60"}`}>{tag}</span>
                  <span className="min-w-0">
                    <span className="block text-[14px]">&ldquo;{msg}&rdquo;</span>
                    <span className="block text-[12px] text-white/40">{who}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          {/* the funnel */}
          <div className="rounded-[24px] bg-card p-6 ring-1 ring-rule md:p-8">
            <div className="flex items-start justify-between">
              <span>
                <span className="block text-[13px] text-muted">A month of outreach</span>
                <span className="mt-1 block text-[22px] font-medium tracking-tight">{o.kpi}</span>
              </span>
            </div>
            <div className="mt-8 space-y-3">
              {[
                ["Contacted", 300, 100],
                ["Opened", 186, 62],
                ["Replied", 27, 22],
                ["Interested", 9, 12],
              ].map(([k, n, w], i) => (
                <div key={k as string}>
                  <div className="flex justify-between text-[14px]">
                    <span>{k}</span>
                    <span className="tabular-nums text-white/60">{n}</span>
                  </div>
                  <div className="mt-1.5 h-8 rounded-[8px] bg-white/[0.04]">
                    <div className={`h-full rounded-[8px] ${i === 3 ? "bg-lime" : "bg-lime/30"}`} style={{ width: `${w}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image src={o.img} alt="A business owner on a call with a new client" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover grayscale" style={{ objectPosition: "65% 35%" }} />
            <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur">Thursday, 11:00 · Gulf Freight</span>
          </div>
          <Head label="You stay in charge" note="It writes in your voice, from your own email and LinkedIn. You approve the messages before anything is sent, and you take the meetings.">
            The AI opens the door. You walk in.
          </Head>
        </div>
      </Section>

      <Included o={o} alt />
    </>
  );
}
