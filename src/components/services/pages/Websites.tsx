import Image from "next/image";
import { Calendar, Code2, Globe, Languages, MessageCircle, PenLine, Phone as PhoneIcon, Search, Star, UserRound, Zap, Palette } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Hero, Head, Section, Included, Browser, Phone, RAIL } from "@/components/services/kit";
import type { Offer } from "@/lib/offers";

/** A clinic's homepage, drawn. `n` shows numbered callouts. */
function Site({ n }: { n?: boolean }) {
  const Dot = ({ k }: { k: number }) =>
    n ? <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-lime text-[10px] font-bold text-black ring-2 ring-white">{k}</span> : null;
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
          <p className="text-[clamp(1rem,2vw,1.45rem)] font-semibold leading-[1.1] tracking-tight">Family dental care in Al Nahda.</p>
          <p className="mt-2 text-[11px] leading-snug text-black/60">Open 7 days. Same-week appointments, clear prices.</p>
          <span className="relative mt-3 inline-flex items-center gap-1 text-[10px] text-black/60">
            <Star className="size-3 fill-[#fbbc04] text-[#fbbc04]" /> 4.9 from 380 Google reviews
            <Dot k={2} />
          </span>
        </div>
        <div className="relative rounded-[12px] bg-white p-3 shadow-sm">
          <p className="text-[11px] font-semibold">Book in 30 seconds</p>
          {["Name", "Phone", "Preferred day"].map((f) => (
            <span key={f} className="mt-1.5 block rounded-md border border-black/10 px-2 py-1.5 text-[10px] text-black/40">
              {f}
            </span>
          ))}
          <span className="mt-2 block rounded-md bg-[#1d2b2a] py-1.5 text-center text-[10px] font-medium text-white">Request a slot</span>
          <Dot k={3} />
        </div>
      </div>
      {/* treatments row */}
      <div className="grid grid-cols-4 gap-2 border-t border-black/[.06] px-5 py-4">
        {["Check-ups", "Whitening", "Braces", "Implants"].map((t, i) => (
          <span key={t} className="rounded-[10px] bg-white p-2.5 text-[10px] font-medium shadow-sm">
            <span className="mb-2 block h-8 rounded-[6px]" style={{ background: ["#dfe8e2", "#e9e4d8", "#dde4ea", "#e8dfe4"][i] }} />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Gauge({ v, label, good }: { v: number; label: string; good?: boolean }) {
  const c = 2 * Math.PI * 42;
  return (
    <div className="text-center">
      <svg viewBox="0 0 100 100" className="mx-auto size-28 -rotate-90 sm:size-32">
        <circle cx="50" cy="50" r="42" fill="none" stroke="white" strokeOpacity=".08" strokeWidth="8" />
        <circle cx="50" cy="50" r="42" fill="none" stroke={good ? "#d4ff3f" : "#ff6b4a"} strokeWidth="8" strokeLinecap="round" strokeDasharray={`${(c * v) / 100} ${c}`} />
      </svg>
      <p className="-mt-[76px] text-[28px] font-medium tabular-nums sm:-mt-[84px] sm:text-[30px]">{v}</p>
      <p className="mt-11 text-[13px] text-white/50 sm:mt-12">{label}</p>
    </div>
  );
}

/** A full-page design, gliding slowly from top to bottom inside a fixed frame. */
function Scroll({ img, alt, ratio, end, dur = 16, sizes, w = 1024, h = 1824 }: { img: string; alt: string; ratio: string; end: string; dur?: number; sizes: string; w?: number; h?: number }) {
  return (
    <div className={`overflow-hidden bg-white ${ratio.includes("absolute") ? ratio : `relative ${ratio}`}`}>
      <div className="site-scroll absolute inset-x-0 top-0" style={{ animation: `siteScroll ${dur}s ease-in-out infinite alternate`, ["--end" as string]: end }}>
        <Image src={`/images/ai-${img}.jpg`} alt={alt} width={w} height={h} quality={90} sizes={sizes} className="h-auto w-full" />
      </div>
    </div>
  );
}

const TEAM = [
  { icon: UserRound, r: "Project lead", d: "Your one point of contact, from the first call to launch day." },
  { icon: PenLine, r: "Copywriter", d: "Writes every page in plain words your customers understand." },
  { icon: Palette, r: "Designer", d: "Designs a site that looks like your business, not a template." },
  { icon: Code2, r: "Developer", d: "Builds it fast, secure and easy for you to update." },
];

const STAGES = [
  { t: "Discovery call", d: "We learn your business, your customers and what a good enquiry looks like.", out: "A clear brief" },
  { t: "Plan and words", d: "We map the pages and write the copy, so the site says the right things.", out: "Sitemap and copy" },
  { t: "Design", d: "You see the real design for desktop and phone, and tell us what to change.", out: "Designs to approve" },
  { t: "Build", d: "We build it, connect forms, WhatsApp and tracking, and test it on every screen.", out: "A working site" },
  { t: "Launch and handover", d: "We put it live on your domain and show you how to update it.", out: "Your new site, live" },
];

export default function Websites({ o }: { o: Offer }) {
  return (
    <>
      <Hero
        o={o}
        art={
          <div className="relative mx-auto max-w-[600px] pb-12 pr-4 sm:pr-6">
            <Browser url="brightsmile.ae">
              <Scroll img="web-clinic" alt="A clinic homepage designed by our team" ratio="aspect-[16/10]" end="-64.8%" sizes="(min-width:1024px) 600px, 92vw" />
            </Browser>
            <div className="absolute -bottom-4 right-0">
              <Phone className="w-[124px] sm:w-[156px]">
                <Scroll img="web-clinic-mobile" alt="The same clinic site on a phone" ratio="absolute inset-0" dur={12} end="-6%" sizes="160px" w={592} h={1280} />
              </Phone>
            </div>
            <div className="absolute -left-4 bottom-2 z-10 hidden rounded-[16px] bg-white p-3 text-black shadow-2xl sm:block">
              <p className="text-[10px] text-black/50">New enquiry · brightsmile.ae</p>
              <p className="mt-0.5 text-[13px] font-medium">Sara M. · Whitening · Saturday</p>
            </div>
          </div>
        }
      />

      {/* the people who build it */}
      <Section alt>
        <Head label="Built by our team" note="Every site is planned, written, designed and built by people on our team. You talk to one person the whole way through.">
          Real people, start to finish.
        </Head>
        <Reveal className={`mt-10 grid gap-4 md:mt-12 md:grid-cols-4 ${RAIL} max-md:*:w-[70%]`} stagger={0.08}>
          {TEAM.map((m) => (
            <div key={m.r} data-reveal className="rounded-[24px] bg-card p-6 ring-1 ring-rule">
              <span className="grid size-12 place-items-center rounded-2xl bg-lime text-black">
                <m.icon className="size-5" />
              </span>
              <p className="mt-8 text-[20px] font-medium tracking-tight">{m.r}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{m.d}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* designs */}
      <Section>
        <Head label="Sites we design" note="Every business gets its own design: its colours, its photos, its words. Hover to scroll the whole page.">
          Made for your business, not a template.
        </Head>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {[
            { img: "web-restaurant", url: "zaatarlane.ae", t: "Restaurant · JLT", alt: "A restaurant homepage designed by our team" },
            { img: "web-fitout", url: "northline.ae", t: "Fit-out company · Dubai", alt: "A fit-out company homepage designed by our team" },
          ].map((w) => (
            <figure key={w.img} className="group">
              <Browser url={w.url}>
                <div className="relative aspect-[16/11] overflow-hidden bg-white">
                  <Image src={`/images/ai-${w.img}.jpg`} alt={w.alt} width={1024} height={1824} quality={90} sizes="(min-width:1024px) 50vw, 100vw" className="absolute inset-x-0 top-0 h-auto w-full transition-transform duration-[7s] ease-in-out group-hover:-translate-y-[61.4%] max-lg:animate-[siteScroll_18s_ease-in-out_infinite_alternate] max-lg:[--end:-61.4%] motion-reduce:animate-none" />
                </div>
              </Browser>
              <figcaption className="mt-3 text-[14px] text-white/50">{w.t}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* how it gets built */}
      <Section alt>
        <Head label="How it gets built" note="Five clear stages. You approve each one before we move to the next, so there are no surprises at the end.">
          From first call to live site.
        </Head>
        <ol className="relative mt-12 grid gap-3 lg:grid-cols-5 lg:gap-4">
          <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-lime/60 via-lime/25 to-lime/60 lg:block" />
          {STAGES.map((s, i) => (
            <li key={s.t} className="relative flex gap-4 rounded-[20px] bg-paper-2 p-4 lg:block lg:bg-transparent lg:p-0">
              <span className={`relative z-10 grid size-11 shrink-0 place-items-center rounded-full text-[15px] font-medium ${i === STAGES.length - 1 ? "bg-lime text-black" : "bg-paper text-lime ring-1 ring-lime/40"}`}>{i + 1}</span>
              <span className="block lg:mt-6">
                <span className="block text-[19px] font-medium tracking-tight">{s.t}</span>
                <span className="mt-1.5 block text-[15px] leading-relaxed text-ink-2">{s.d}</span>
                <span className="mt-3 inline-block rounded-full bg-white/[0.06] px-3 py-1 text-[12px] text-white/70">{s.out}</span>
              </span>
            </li>
          ))}
        </ol>
      </Section>

      {/* annotated */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <div className="overflow-hidden rounded-[16px] ring-1 ring-white/10">
            <Browser url="brightsmile.ae">
              <Site n />
            </Browser>
          </div>
          <div>
            <Head label="Built to get enquiries">Every page asks for the next step.</Head>
            <ol className="mt-8 space-y-5">
              {[
                [Calendar, "A booking button on every page", "Always in view, so nobody has to hunt for it."],
                [Star, "Your reviews up front", "Trust first, before the visitor scrolls away."],
                [PhoneIcon, "A short enquiry form", "Three fields, straight to your phone and email. Plus WhatsApp on mobile."],
              ].map(([I, t, d], i) => {
                const Ic = I as typeof Star;
                return (
                  <li key={t as string} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lime text-[13px] font-bold text-black">{i + 1}</span>
                    <span>
                      <span className="flex items-center gap-2 text-[18px] font-medium tracking-tight">
                        {t as string} <Ic className="size-4 text-white/35" />
                      </span>
                      <span className="mt-1 block text-[15px] leading-relaxed text-ink-2">{d as string}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Section>

      {/* what every site has */}
      <Section alt>
        <Head label="In every site">The things that turn visitors into customers.</Head>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-[24px] bg-card p-6 ring-1 ring-rule">
            <div className="flex h-28 items-center justify-center rounded-[16px] bg-white/[0.03]">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-2.5 text-[14px] font-medium text-white shadow-lg">
                <MessageCircle className="size-4" /> Chat on WhatsApp
              </span>
            </div>
            <p className="mt-5 text-[18px] font-medium tracking-tight">WhatsApp, one tap away</p>
            <p className="mt-1 text-[15px] text-ink-2">How most UAE customers prefer to ask.</p>
          </div>
          <div className="rounded-[24px] bg-card p-6 ring-1 ring-rule">
            <div className="flex h-28 items-center justify-center gap-2 rounded-[16px] bg-white/[0.03]">
              <span className="rounded-[10px] bg-white px-4 py-2 text-[15px] font-medium text-black">English</span>
              <span className="rounded-[10px] bg-white/10 px-4 py-2 text-[15px] font-medium" dir="rtl">العربية</span>
            </div>
            <p className="mt-5 flex items-center gap-2 text-[18px] font-medium tracking-tight">
              English and Arabic <Languages className="size-4 text-white/35" />
            </p>
            <p className="mt-1 text-[15px] text-ink-2">Both written properly, not machine-translated.</p>
          </div>
          <div className="rounded-[24px] bg-card p-6 ring-1 ring-rule">
            <div className="flex h-28 flex-col justify-center rounded-[16px] bg-white p-4 text-black">
              <p className="text-[10px] text-black/50">brightsmile.ae › treatments</p>
              <p className="text-[14px] leading-snug text-[#1a0dab]">Teeth Whitening in Al Nahda | Bright Smile</p>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-black/55">
                <Star className="size-3 fill-[#fbbc04] text-[#fbbc04]" /> 4.9 · 380 reviews
              </p>
            </div>
            <p className="mt-5 flex items-center gap-2 text-[18px] font-medium tracking-tight">
              Ready for Google <Search className="size-4 text-white/35" />
            </p>
            <p className="mt-1 text-[15px] text-ink-2">Clean structure, page titles and schema from day one.</p>
          </div>
          <div className="rounded-[24px] bg-card p-6 ring-1 ring-rule">
            <div className="flex h-28 items-center justify-center gap-3 rounded-[16px] bg-white/[0.03]">
              {[96, 100, 98].map((v, i) => (
                <span key={i} className="grid size-14 place-items-center rounded-full text-[17px] font-medium tabular-nums text-lime ring-[5px] ring-lime/70">
                  {v}
                </span>
              ))}
            </div>
            <p className="mt-5 flex items-center gap-2 text-[18px] font-medium tracking-tight">
              Fast on every phone <Zap className="size-4 text-white/35" />
            </p>
            <p className="mt-1 text-[15px] text-ink-2">Built light, so it opens before people give up.</p>
          </div>
          <div className="rounded-[24px] bg-card p-6 ring-1 ring-rule">
            <div className="flex h-28 flex-col justify-center gap-1.5 rounded-[16px] bg-white/[0.03] px-5">
              {[
                ["Enquiries this month", "48"],
                ["WhatsApp taps", "131"],
              ].map(([k, v]) => (
                <p key={k} className="flex justify-between text-[14px]">
                  <span className="text-white/60">{k}</span>
                  <span className="font-medium tabular-nums text-lime">{v}</span>
                </p>
              ))}
            </div>
            <p className="mt-5 text-[18px] font-medium tracking-tight">Every enquiry tracked</p>
            <p className="mt-1 text-[15px] text-ink-2">See what the site brings in, month by month.</p>
          </div>
          <div className="rounded-[24px] bg-card p-6 ring-1 ring-rule">
            <div className="flex h-28 items-center justify-center rounded-[16px] bg-white/[0.03]">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-4 py-2 text-[14px]">
                <Globe className="size-4 text-lime" /> yourbusiness.ae
              </span>
            </div>
            <p className="mt-5 text-[18px] font-medium tracking-tight">Yours to keep</p>
            <p className="mt-1 text-[15px] text-ink-2">On your own domain. One payment, no monthly fee.</p>
          </div>
        </div>
      </Section>

      {/* speed */}
      <Section>
        <Head label="Fast on every phone" note="Most visitors come from a phone, often on the move. A slow site loses them before it loads.">
          Before and after, on mobile.
        </Head>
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
            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6">
              <Gauge v={96} label="Speed score" good />
              <div className="self-center text-center">
                <p className="text-[34px] font-medium tabular-nums text-lime">1.3s</p>
                <p className="mt-1 text-[13px] text-white/50">to load</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* one point of contact */}
      <Section alt>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image src={o.img} alt="Our team reviewing a client's new website" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover grayscale" style={{ objectPosition: "50% 35%" }} />
            <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur">One payment, no monthly fee</span>
          </div>
          <Head label="Working with us" note="You get one project lead who knows your business, answers your messages and keeps everything on track. After launch, we're still a WhatsApp away.">
            One person to call, the whole way through.
          </Head>
        </div>
      </Section>

      <Included o={o} />
    </>
  );
}
