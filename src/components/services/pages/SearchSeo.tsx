import Image from "next/image";
import { ArrowUp, Check, MapPin, Search, Sparkles, Star, X } from "lucide-react";
import KpiChart from "@/components/services/KpiChart";
import { Hero, Head, Section, Included, Browser, RAIL } from "@/components/services/kit";
import type { Offer } from "@/lib/offers";

const Stars = ({ r }: { r: string }) => (
  <span className="inline-flex items-center gap-1 text-[11px] text-black/60">
    {r} <Star className="size-3 fill-[#fbbc04] text-[#fbbc04]" /> <span className="text-black/40">(212)</span>
  </span>
);

function Map({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-[#e8eef0] ${className}`}>
      {/* roads and a park, drawn */}
      <span className="absolute inset-y-0 left-[30%] w-3 bg-white" />
      <span className="absolute inset-x-0 top-[55%] h-3 bg-white" />
      <span className="absolute inset-y-0 left-[72%] w-2 rotate-12 bg-white" />
      <span className="absolute left-[40%] top-[8%] h-[30%] w-[25%] rounded-[10px] bg-[#cfe6c8]" />
      <span className="absolute left-[18%] top-[66%] h-[22%] w-[20%] rounded-[8px] bg-[#d8dde0]" />
      <MapPin className="absolute left-[22%] top-[28%] size-5 fill-[#ea4335] text-white" />
      <MapPin className="absolute left-[78%] top-[62%] size-5 fill-[#ea4335] text-white" />
      <span className="absolute left-[52%] top-[42%] flex -translate-x-1/2 -translate-y-full flex-col items-center">
        <span className="whitespace-nowrap rounded-full bg-black px-2 py-0.5 text-[10px] font-medium text-lime">Al Safadi Grill</span>
        <MapPin className="size-7 fill-black text-lime" />
      </span>
    </div>
  );
}

export default function SearchSeo({ o }: { o: Offer }) {
  return (
    <>
      <Hero
        o={o}
        art={
          <div className="relative mx-auto max-w-[560px] pb-16">
            <Browser url="google.com/search?q=shawarma+business+bay">
              <div className="p-4">
                <div className="flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-[13px] shadow-sm">
                  <Search className="size-4 text-black/40" /> shawarma near business bay
                </div>
                <Map className="mt-3 h-[130px] rounded-[12px]" />
                {[
                  ["Al Safadi Grill", "4.8", "Open · Closes 2am", true],
                  ["Shawarma Corner", "4.4", "Open · Closes 12am", false],
                ].map(([n, r, h, me]) => (
                  <div key={n as string} className={`mt-2 flex items-center justify-between rounded-[10px] px-3 py-2 ${me ? "bg-lime/30 ring-1 ring-black/10" : ""}`}>
                    <span className="leading-tight">
                      <span className="block text-[13px] font-medium">{n}</span>
                      <Stars r={r as string} /> <span className="text-[11px] text-[#188038]">{h}</span>
                    </span>
                    {me && <span className="rounded-full bg-black px-2 py-0.5 text-[10px] font-medium text-lime">You</span>}
                  </div>
                ))}
                <div className="mt-3 border-t border-black/10 pt-3">
                  <p className="text-[11px] text-black/50">alsafadigrill.ae › menu</p>
                  <p className="text-[14px] leading-snug text-[#1a0dab]">Shawarma & Grills in Business Bay | Al Safadi</p>
                </div>
              </div>
            </Browser>
            <div className="absolute -bottom-2 right-0 w-[290px] rounded-[18px] bg-[#1e1e1e] p-4 text-[12.5px] leading-relaxed text-white/80 shadow-2xl ring-1 ring-white/15 sm:-right-6">
              <span className="mb-1.5 flex items-center gap-1.5 text-[11px] text-white/45">
                <Sparkles className="size-3.5 text-lime" /> AI answer
              </span>
              For shawarma near Business Bay, locals often recommend <b className="text-lime">Al Safadi Grill</b>: open late, well reviewed, and quick on delivery.
            </div>
          </div>
        }
      />

      {/* three places people look */}
      <Section alt>
        <Head label="Where customers look" note="People find a business in three places now. This service works on all three, every month.">
          Search, Maps, and AI answers.
        </Head>
        <div className={`mt-10 grid gap-4 md:mt-12 md:grid-cols-3 ${RAIL}`}>
          <div className="rounded-[24px] bg-card p-6 ring-1 ring-rule">
            <span className="text-[13px] text-lime">01</span>
            <p className="mt-3 text-[20px] font-medium tracking-tight">Google Search</p>
            <p className="mt-1 text-[15px] text-ink-2">Your pages show up for what customers actually type.</p>
            <div className="mt-6 space-y-2 rounded-[14px] bg-white p-3 text-black">
              {["dentist al nahda", "emergency dentist sharjah", "teeth whitening price"].map((k, i) => (
                <div key={k} className="flex items-center justify-between text-[12px]">
                  {k} <span className={`rounded px-1.5 font-medium ${i === 0 ? "bg-lime" : "bg-black/[.06]"}`}>#{[2, 5, 8][i]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[24px] bg-card p-6 ring-1 ring-rule">
            <span className="text-[13px] text-lime">02</span>
            <p className="mt-3 text-[20px] font-medium tracking-tight">Google Maps</p>
            <p className="mt-1 text-[15px] text-ink-2">A complete profile that turns up in &ldquo;near me&rdquo; searches.</p>
            <Map className="mt-6 h-[104px] rounded-[14px]" />
          </div>
          <div className="rounded-[24px] bg-card p-6 ring-1 ring-rule">
            <span className="text-[13px] text-lime">03</span>
            <p className="mt-3 text-[20px] font-medium tracking-tight">AI answers</p>
            <p className="mt-1 text-[15px] text-ink-2">ChatGPT and Perplexity can find you and name you.</p>
            <div className="mt-6 space-y-2 text-[12px]">
              <p className="ml-auto w-fit rounded-[12px] rounded-br-[4px] bg-white/10 px-3 py-2">Best family dentist in Sharjah?</p>
              <p className="w-fit rounded-[12px] rounded-bl-[4px] bg-white px-3 py-2 text-black">
                Many families in Al Nahda use <b>Bright Smile Clinic</b>&hellip;
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* the Google profile, fixed */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Head label="Your Google profile">The first thing customers see. Fixed and kept fresh.</Head>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {[
            { t: "Before", rows: [["Photos", "2 old photos", false], ["Opening hours", "Missing", false], ["Reviews answered", "0 of 31", false], ["Posts", "None this year", false]] },
            { t: "After", rows: [["Photos", "24, updated monthly", true], ["Opening hours", "Set, with holidays", true], ["Reviews answered", "31 of 31", true], ["Posts", "Every week", true]] },
          ].map((c) => (
            <div key={c.t} className={`rounded-[24px] p-6 ring-1 md:p-7 ${c.t === "After" ? "bg-lime/[0.06] ring-lime/30" : "bg-card ring-rule"}`}>
              <p className={`text-[14px] font-medium ${c.t === "After" ? "text-lime" : "text-white/50"}`}>{c.t}</p>
              <ul className="mt-4 divide-y divide-white/10">
                {c.rows.map(([k, v, good]) => (
                  <li key={k as string} className="flex items-center justify-between gap-4 py-3.5 text-[15px]">
                    <span className="text-white/60">{k}</span>
                    <span className="flex items-center gap-2 font-medium">
                      {v}
                      {good ? <Check className="size-4 text-lime" strokeWidth={3} /> : <X className="size-4 text-white/30" />}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* the searches that matter, climbing */}
      <Section alt>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Head label="The searches that matter" note="It finds the searches your customers type, then works your pages up them. Each month you see where you moved.">
              Climbing, one search at a time.
            </Head>
            <div className="mt-10 overflow-hidden rounded-[20px] ring-1 ring-rule">
              {[
                ["shawarma business bay", "11", "3"],
                ["late night food downtown", "24", "7"],
                ["arabic grill delivery", "38", "12"],
                ["best shawarma dubai", "—", "19"],
              ].map(([k, a, b]) => (
                <div key={k} className="flex items-center justify-between gap-3 border-b border-white/10 bg-card px-5 py-3.5 text-[14px] last:border-0">
                  <span className="truncate">{k}</span>
                  <span className="flex shrink-0 items-center gap-2 tabular-nums">
                    <span className="text-white/35">#{a}</span>
                    <ArrowUp className="size-3.5 text-lime" />
                    <span className="font-medium text-lime">#{b}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <KpiChart label={o.kpi} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <Head label="You stay in charge" note="It works on the website you already have. You approve new pages and profile changes before they go up.">
            No new website needed.
          </Head>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image src={o.img} alt="An owner reviewing changes on his laptop" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover grayscale" style={{ objectPosition: "40% 30%" }} />
            <div className="absolute bottom-4 right-4 w-[270px] rounded-[16px] bg-white/95 p-3.5 text-black">
              <p className="text-[11px] text-black/50">Ready for your OK</p>
              <p className="mt-0.5 text-[13px] font-medium">New page: &ldquo;Catering for offices in Business Bay&rdquo;</p>
              <span className="mt-2.5 inline-flex rounded-full bg-black px-3 py-1 text-[11px] font-medium text-lime">Approve</span>
            </div>
          </div>
        </div>
      </Section>

      <Included o={o} alt />
    </>
  );
}
