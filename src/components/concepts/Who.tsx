"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Briefcase, Building2, Check, GraduationCap, MessageCircle, ShoppingBag, Star, Stethoscope, Truck, UtensilsCrossed, Wrench } from "lucide-react";
import { SplitHeading } from "@/components/ui/Reveal";
import { Phone } from "@/components/services/kit";
import { prefill } from "@/lib/prefill";

/**
 * "Who it's for": pick your kind of business and see the site we'd build for it, on a phone,
 * with the three things it must do. Steps through on its own until someone picks.
 * The businesses in the phones are made up.
 */

const BIZ = [
  {
    k: "Clinics and wellness",
    img: "clinic",
    short: "clinic",
    icon: Stethoscope,
    win: "Booked appointments",
    brand: "Smile Studio",
    line: "Same-week dental appointments in JLT.",
    cta: "Book a visit",
    bg: "linear-gradient(140deg,#dff3ee,#7cc2b4)",
    ink: "#0f3b35",
    musts: ["Online booking that shows real free slots", "Treatments and clear prices, so people book with confidence", "Google reviews next to every Book button"],
  },
  {
    k: "Restaurants and cafés",
    img: "restaurant",
    short: "restaurant",
    icon: UtensilsCrossed,
    win: "Orders and table bookings",
    brand: "Mezze House",
    line: "Lebanese kitchen, delivered hot across Marina.",
    cta: "Order now",
    bg: "linear-gradient(140deg,#f6e3cf,#c8743f)",
    ink: "#3d1d0c",
    musts: ["A menu with photos and prices that loads fast on a phone", "Order direct or book a table, with no app commission", "Location, hours and WhatsApp in one tap"],
  },
  {
    k: "Shops and brands",
    img: "shop",
    short: "shop",
    icon: ShoppingBag,
    win: "Sales online",
    brand: "Noor Abayas",
    line: "New season abayas, delivered across the UAE.",
    cta: "Shop the collection",
    bg: "linear-gradient(140deg,#ece6f3,#8f7bb0)",
    ink: "#2a1f3d",
    musts: ["Checkout with Apple Pay, Tabby and Tamara", "Product pages that answer size, delivery and returns", "Reminders that win back abandoned carts"],
  },
  {
    k: "Real estate",
    img: "property",
    short: "property",
    icon: Building2,
    win: "Viewings and serious leads",
    brand: "Keystone Homes",
    line: "2-bed apartments for rent in Dubai Marina.",
    cta: "Book a viewing",
    bg: "linear-gradient(140deg,#e1e8f0,#5f7f9f)",
    ink: "#13263a",
    musts: ["Listings with filters people actually use", "Viewing requests sent straight to the right agent", "Arabic and English for buyers from everywhere"],
  },
  {
    k: "Home services and trades",
    img: "service",
    short: "service business",
    icon: Wrench,
    win: "Quote requests",
    brand: "CoolFix AC",
    line: "AC repair across Dubai, same day.",
    cta: "Get a quote in 1 minute",
    bg: "linear-gradient(140deg,#e2f0fb,#4b9ad6)",
    ink: "#0b2c47",
    musts: ["A three-field quote form built for phones", "Call and WhatsApp buttons on every page", "Area pages that show up on Google"],
  },
  {
    k: "Law, finance and consulting",
    img: "firm",
    short: "firm",
    icon: Briefcase,
    win: "Consultation calls",
    brand: "Haddad Legal",
    line: "Business setup lawyers in Dubai.",
    cta: "Book a free consultation",
    bg: "linear-gradient(140deg,#ecebe6,#8c8671)",
    ink: "#26241c",
    musts: ["Services explained in plain words", "Calendar booking for consultations", "Credentials and results where people decide"],
  },
  {
    k: "Schools and training",
    img: "school",
    short: "school",
    icon: GraduationCap,
    win: "Enrolments",
    brand: "Bright Minds",
    line: "Coding classes for kids, weekends in Al Barsha.",
    cta: "Book a free trial class",
    bg: "linear-gradient(140deg,#fdf0d5,#e2a83b)",
    ink: "#3b2a07",
    musts: ["Course pages with dates, prices and seats left", "Trial class booking and easy payment", "Parent reviews and teacher profiles"],
  },
  {
    k: "Trading and B2B",
    img: "trading",
    short: "trading business",
    icon: Truck,
    win: "Enquiries from buyers",
    brand: "Gulf Steel Trading",
    line: "Steel and building materials, supplied UAE-wide.",
    cta: "Request a price list",
    bg: "linear-gradient(140deg,#e6e9ec,#6d7884)",
    ink: "#1c232b",
    musts: ["A product catalogue buyers can search", "Request a quote from any product", "Built to be found by buyers on Google"],
  },
];

function Screen({ b }: { b: (typeof BIZ)[number] }) {
  return (
    <div key={b.k} className="flex h-full animate-[cxRise_.5s_cubic-bezier(.16,1,.3,1)_both] flex-col bg-white" style={{ color: b.ink }}>
      <div className="flex items-center justify-between px-[6cqw] py-[3.5cqw]">
        <b className="text-[5cqw] tracking-tight">{b.brand}</b>
        <span className="flex flex-col gap-[1cqw]">
          <span className="block h-[0.8cqw] w-[6cqw] rounded bg-current opacity-60" />
          <span className="block h-[0.8cqw] w-[6cqw] rounded bg-current opacity-60" />
        </span>
      </div>
      <div className="relative mx-[4cqw] aspect-[4/3] overflow-hidden rounded-[5cqw]" style={{ background: b.bg }}>
        <Image src={`/images/ai-webbiz-${b.img}.jpg`} alt="" fill quality={75} sizes="260px" className="object-cover" priority={b.img === "clinic"} />
      </div>
      <div className="flex flex-1 flex-col px-[6cqw] pt-[5cqw]">
        <p className="text-[7.4cqw] font-semibold leading-[1.08] tracking-[-0.03em]">{b.line}</p>
        <span className="mt-[3cqw] flex items-center gap-[1.5cqw] text-[3.4cqw] opacity-70">
          <Star className="size-[3.6cqw] fill-[#fbbc04] text-[#fbbc04]" /> 4.9 on Google
        </span>
        <span className="mt-[5cqw] block rounded-full py-[3.6cqw] text-center text-[4.4cqw] font-semibold text-black" style={{ background: "#d4ff3f" }}>
          {b.cta}
        </span>
      </div>
      <span className="absolute bottom-[9cqw] right-[5cqw] grid size-[13cqw] place-items-center rounded-full bg-[#25d366] text-white shadow-lg">
        <MessageCircle className="size-[6cqw]" />
      </span>
    </div>
  );
}

export default function Who() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setI((v) => (v + 1) % BIZ.length), 4000);
    return () => clearInterval(t);
  }, [auto]);
  const b = BIZ[i];

  return (
    <section className="relative overflow-hidden bg-paper py-16 sm:py-24 md:py-36">
      <div aria-hidden className="pointer-events-none absolute -left-40 bottom-0 size-[620px] rounded-full bg-lime/[.06] blur-[120px]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-[880px] text-center">
          <p className="text-[15px] text-lime">Who it&apos;s for</p>
          <SplitHeading className="display mx-auto mt-4 text-[clamp(2.5rem,5.4vw,5.4rem)] leading-[0.93]">Built around how your customers <em className="accent">buy.</em></SplitHeading>
          <p className="mx-auto mt-6 hidden max-w-[46ch] text-[18px] leading-relaxed text-ink-2 sm:block">A clinic needs bookings. A shop needs sales. We build for the result your business runs on. Pick yours.</p>
        </div>

        {/* the picker */}
        <div className="-mx-5 mt-7 flex snap-x gap-2 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mt-12 [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0">
          {BIZ.map((x, j) => (
            <button
              key={x.k}
              onClick={() => {
                setAuto(false);
                setI(j);
              }}
              aria-pressed={i === j}
              className={`relative inline-flex h-11 shrink-0 snap-start items-center gap-2 overflow-hidden rounded-full px-4 text-[14.5px] font-medium sm:h-12 sm:px-5 sm:text-[15px] transition duration-300 ${i === j ? "bg-white text-black" : "bg-white/[.06] text-white/70 hover:bg-white/10 hover:text-white"}`}
            >
              <x.icon className="size-4" />
              {x.k}
              {i === j && auto && <span key={i} className="absolute inset-x-0 bottom-0 h-[3px] origin-left animate-[cxBar_4s_linear_both] bg-lime" />}
            </button>
          ))}
        </div>

        {/* what we'd build */}
        <div className="mt-5 grid items-center gap-12 rounded-[28px] bg-paper-2 p-5 ring-1 ring-white/10 sm:mt-12 sm:rounded-[32px] sm:p-6 md:mt-14 md:p-12 lg:grid-cols-12 lg:gap-10">
          <div className="relative hidden justify-center sm:flex lg:col-span-5">
            <div aria-hidden className="absolute top-1/2 size-[320px] -translate-y-1/2 rounded-full bg-lime/15 blur-[80px]" />
            <Phone className="relative w-[250px] sm:w-[270px]">
              <Screen b={b} />
            </Phone>
          </div>

          <div key={b.k} className="animate-[cxRise_.5s_cubic-bezier(.16,1,.3,1)_both] lg:col-span-7 lg:min-h-[440px] lg:content-center">
            {/* phones: the job and a small phone side by side */}
            <div className="flex items-center gap-4 sm:block">
              <div className="min-w-0 flex-1">
                <p className="text-[14px] text-white/50 sm:text-[15px]">For {b.k.toLowerCase()}, your website&apos;s job is</p>
                <p className="mt-2 text-[clamp(2rem,4.4vw,4rem)] font-medium leading-[1] tracking-[-0.05em] text-lime">{b.win}.</p>
              </div>
              <div className="relative shrink-0 sm:hidden">
                <div aria-hidden className="absolute inset-0 rounded-full bg-lime/20 blur-2xl" />
                <Phone className="relative w-[112px]">
                  <Screen b={b} />
                </Phone>
              </div>
            </div>
            <p className="mt-6 text-[14px] text-white/50 sm:mt-8 sm:text-[15px]">So we build it with</p>
            <ul className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">
              {b.musts.map((m) => (
                <li key={m} className="flex items-start gap-3 text-[15.5px] leading-snug sm:text-[18px]">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-lime text-black">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {m}
                </li>
              ))}
              <li className="hidden items-start gap-3 text-[18px] leading-snug text-white/60 sm:flex">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/10 text-white/70">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                Plus speed, search, tracking and WhatsApp, as on every site we build
              </li>
            </ul>
            <button
              onClick={() => prefill("marketing", `Free audit for my ${b.short} website. `, "Free conversion audit")}
              className="group mt-6 flex h-12 w-full items-center justify-between gap-3 rounded-full bg-lime pl-5 pr-1.5 text-[15px] font-semibold text-black transition hover:bg-white sm:mt-10 sm:inline-flex sm:h-14 sm:w-auto sm:pl-6 sm:pr-2 sm:text-[16px] sm:font-medium"
            >
              <span>
                Free audit<span className="hidden min-[360px]:inline sm:hidden"> for my {b.short.split(" ")[0]} site</span><span className="hidden sm:inline"> for my {b.short} website</span>
              </span>
              <span className="grid size-10 place-items-center rounded-full bg-black text-lime transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="size-4" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
