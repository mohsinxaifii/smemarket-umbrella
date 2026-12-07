import Image from "next/image";
import {
  Calendar,
  MessageCircle,
  Phone as PhoneIcon,
  Star,
} from "lucide-react";
import {
  Hero,
  Head,
  Section,
  Included,
  Browser,
  Phone,
} from "@/components/services/kit";
import type { Offer } from "@/lib/offers";

/** A clinic's homepage, drawn: example content. `n` shows numbered callouts. */
function Site({ n }: { n?: boolean }) {
  const Dot = ({ k }: { k: number }) =>
    n ? (
      <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-lime text-[10px] font-bold text-black ring-2 ring-white">
        {k}
      </span>
    ) : null;
  return (
    <div className="bg-[#f7f5f1] text-[#1d2b2a]">
      <div className="flex items-center justify-between px-5 py-3 text-[11px]">
        <b className="text-[13px] tracking-tight">Bright Smile</b>
        <span className="hidden gap-4 text-black/55 sm:flex">
          <span>Treatments</span>
          <span>Prices</span>
          <span>Team</span>
        </span>
        <span className="relative rounded-full bg-[#1d2b2a] px-3 py-1.5 font-medium text-white">
          Book a visit
          <Dot k={1} />
        </span>
      </div>
      <div className="grid grid-cols-[1.1fr_1fr] items-center gap-4 px-5 pb-5 pt-2">
        <div>
          <p className="text-[clamp(1rem,2vw,1.45rem)] font-semibold leading-[1.1] tracking-tight">
            Family dental care in Al Nahda.
          </p>
          <p className="mt-2 text-[11px] leading-snug text-black/60">
            Open 7 days. Same-week appointments, clear prices.
          </p>
          <span className="relative mt-3 inline-flex items-center gap-1 text-[10px] text-black/60">
            <Star className="size-3 fill-[#fbbc04] text-[#fbbc04]" /> 4.9 from
            380 Google reviews
            <Dot k={2} />
          </span>
        </div>
        <div className="relative rounded-[12px] bg-white p-3 shadow-sm">
          <p className="text-[11px] font-semibold">Book in 30 seconds</p>
          {["Name", "Phone", "Preferred day"].map((f) => (
            <span
              key={f}
              className="mt-1.5 block rounded-md border border-black/10 px-2 py-1.5 text-[10px] text-black/40"
            >
              {f}
            </span>
          ))}
          <span className="mt-2 block rounded-md bg-[#1d2b2a] py-1.5 text-center text-[10px] font-medium text-white">
            Request a slot
          </span>
          <Dot k={3} />
        </div>
      </div>
    </div>
  );
}

function Gauge({
  v,
  label,
  good,
}: {
  v: number;
  label: string;
  good?: boolean;
}) {
  const c = 2 * Math.PI * 42;
  return (
    <div className="text-center">
      <svg viewBox="0 0 100 100" className="mx-auto size-32 -rotate-90">
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="white"
          strokeOpacity=".08"
          strokeWidth="8"
        />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={good ? "#d4ff3f" : "#ff6b4a"}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${(c * v) / 100} ${c}`}
        />
      </svg>
      <p className="-mt-[84px] text-[30px] font-medium tabular-nums">{v}</p>
      <p className="mt-12 text-[13px] text-white/50">{label}</p>
    </div>
  );
}

export default function Websites({ o }: { o: Offer }) {
  return (
    <>
      <Hero
        o={o}
        art={
          <div className="relative mx-auto max-w-[580px] pb-10 pr-4 sm:pr-6">
            <Browser url="brightsmile.ae">
              <Site />
            </Browser>
            <div className="absolute -bottom-4 right-0">
              <Phone className="!w-[118px] !rounded-[26px] !p-1.5 sm:!w-[150px] sm:!rounded-[30px]">
                <div className="bg-[#f7f5f1] px-2.5 pb-3 pt-8 text-[#1d2b2a]">
                  <p className="text-[12px] font-semibold leading-tight">
                    Family dental care in Al Nahda.
                  </p>
                  <span className="mt-2 block rounded-full bg-[#1d2b2a] py-1.5 text-center text-[9px] font-medium text-white">
                    Book a visit
                  </span>
                  <span className="mt-1.5 flex items-center justify-center gap-1 rounded-full bg-[#25d366] py-1.5 text-[9px] font-medium text-white">
                    <MessageCircle className="size-3" /> WhatsApp us
                  </span>
                </div>
              </Phone>
            </div>
          </div>
        }
      />

      {/* annotated */}
      <Section alt>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <div className="overflow-hidden rounded-[16px] ring-1 ring-white/10">
            <Browser url="brightsmile.ae">
              <Site n />
            </Browser>
          </div>
          <div>
            <Head label="Built to get enquiries">
              Every page asks for the next step.
            </Head>
            <ol className="mt-8 space-y-5">
              {[
                [
                  Calendar,
                  "A booking button on every page",
                  "Always in view, so nobody has to hunt for it.",
                ],
                [
                  Star,
                  "Your reviews up front",
                  "Trust first, before the visitor scrolls away.",
                ],
                [
                  PhoneIcon,
                  "A short enquiry form",
                  "Three fields, straight to your phone and email. Plus WhatsApp on mobile.",
                ],
              ].map(([I, t, d], i) => {
                const Ic = I as typeof Star;
                return (
                  <li key={t as string} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lime text-[13px] font-bold text-black">
                      {i + 1}
                    </span>
                    <span>
                      <span className="flex items-center gap-2 text-[18px] font-medium tracking-tight">
                        {t as string} <Ic className="size-4 text-white/35" />
                      </span>
                      <span className="mt-1 block text-[15px] leading-relaxed text-ink-2">
                        {d as string}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Section>

      {/* speed */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Head
            label="Fast on every phone"
            note="Most visitors come from a phone, often on the move. A slow site loses them before it loads."
          >
            Before and after, on mobile.
          </Head>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <div className="rounded-[24px] bg-card p-6 ring-1 ring-rule sm:p-8">
            <p className="text-[14px] text-white/50">Old site</p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6">
              <Gauge v={34} label="Speed score" />
              <div className="self-center text-center">
                <p className="text-[34px] font-medium tabular-nums">6.2s</p>
                <p className="mt-1 text-[13px] text-white/50">to load</p>
              </div>
            </div>
          </div>
          <div className="rounded-[24px] bg-lime/[0.06] p-6 ring-1 ring-lime/30 sm:p-8">
            <p className="text-[14px] text-lime">New site</p>
            <div className="mt-6 grid grid-cols-2 gap-6">
              <Gauge v={96} label="Speed score" good />
              <div className="self-center text-center">
                <p className="text-[34px] font-medium tabular-nums text-lime">
                  1.3s
                </p>
                <p className="mt-1 text-[13px] text-white/50">to load</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* from brief to live */}
      <Section alt>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Head
              label="How it gets built"
              note="AI drafts the pages and words from your business. You review, ask for changes, and approve before it goes live."
            >
              From first draft to live.
            </Head>
            <div className="mt-10 grid gap-2 sm:grid-cols-3">
              {[
                "AI drafts pages and words",
                "You review and change",
                "Live, and yours to keep",
              ].map((t, i) => (
                <div
                  key={t}
                  className={`rounded-[16px] p-4 ${i === 2 ? "bg-lime text-black" : "bg-card ring-1 ring-rule"}`}
                >
                  <span
                    className={`text-[12px] ${i === 2 ? "text-black/60" : "text-white/40"}`}
                  >
                    Step {i + 1}
                  </span>
                  <p className="mt-1 text-[15px] font-medium leading-snug sm:mt-6">
                    {t}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image
              src={o.img}
              alt="An owner reviewing his new website on a laptop"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover grayscale"
              style={{ objectPosition: "50% 35%" }}
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur">
              One payment, no monthly fee
            </span>
          </div>
        </div>
      </Section>

      <Included o={o} />
    </>
  );
}
