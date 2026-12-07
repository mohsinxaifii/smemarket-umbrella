import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Button from "@/components/ui/Button";
import { SplitHeading, Reveal } from "@/components/ui/Reveal";
import { Dock } from "@/components/home/Floaters";
import { MARKETING, studioSignup, type Offer } from "@/lib/offers";

/** Pieces every service page shares; each page arranges its own sections around them. */

export const startOf = (o: Offer) => (o.studio ? studioSignup(o.studio) : "#ask");
export const title = (o: Offer) => [o.wrap[0], o.name, o.wrap[1]].filter(Boolean).join(" ");

/** The first screen: words on the left, the page's own picture on the right. */
export function Hero({ o, art, flip }: { o: Offer; art: React.ReactNode; flip?: boolean }) {
  return (
    <section className="bg-paper pb-16 pt-[100px] md:pb-24 lg:flex lg:min-h-[min(100svh,880px)] lg:items-center lg:pb-14 lg:pt-[92px]">
      <div className={`container-x grid w-full items-center gap-12 lg:gap-16 ${flip ? "lg:grid-cols-[1.1fr_1fr]" : "lg:grid-cols-[1fr_1.1fr]"}`}>
        <div className={flip ? "lg:order-2" : ""}>
          <p className="label animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_both]">
            <Link href="/marketing" className="transition-colors hover:text-white">
              Marketing & Growth
            </Link>{" "}
            · {o.studio ? "On Growth Studio" : "Made to order"}
          </p>
          <SplitHeading as="h1" immediate className="display mt-4 pb-[0.08em] text-[clamp(2.6rem,min(5.4vw,10vh),5.2rem)]">
            {title(o)}
          </SplitHeading>
          <p className="mt-5 max-w-[40ch] animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.3s_both] text-[17px] leading-relaxed text-ink-2 md:text-[19px]">{o.line}</p>
          <div className="mt-8 flex animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_.45s_both] flex-wrap items-center gap-3">
            <Button href={startOf(o)} size="lg" arrow className="!rounded-full">
              {o.studio ? "Start on Growth Studio" : "Get a quote"}
            </Button>
            <span className="flex items-center gap-2 pl-1 text-[14px] text-white/50">
              <span className="relative block size-9">
                <Dock slug="page" pri={2} className="absolute inset-0 !aspect-auto" />
              </span>
              {o.studio ? "You approve everything" : "A person replies within a day"}
            </span>
          </div>
        </div>
        <div className={`relative animate-[pageIn_1s_cubic-bezier(.16,1,.3,1)_.2s_both] ${flip ? "lg:order-1" : ""}`}>{art}</div>
      </div>
    </section>
  );
}

/** On phones, a card grid becomes a row you swipe sideways (each card 80% wide); from md up it stays a grid. */
export const RAIL = "max-md:-mx-5 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:scroll-px-5 max-md:px-5 max-md:pb-2 max-md:[scrollbar-width:none] max-md:*:w-[80%] max-md:*:shrink-0 max-md:*:snap-start";

/** A section heading: small label, big line, optional short note. */
export function Head({ label, children, note, className = "" }: { label: string; children: React.ReactNode; note?: string; className?: string }) {
  return (
    <div className={className}>
      <p className="label">{label}</p>
      <h2 className="display mt-3 max-w-[18ch] text-section md:mt-4">{children}</h2>
      {note && <p className="mt-3 max-w-[46ch] text-[16px] leading-relaxed text-ink-2 md:mt-4 md:text-[17px]">{note}</p>}
    </div>
  );
}

export function Section({ children, alt, id, className = "" }: { children: React.ReactNode; alt?: boolean; id?: string; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-16 py-16 sm:py-20 md:py-28 ${alt ? "bg-paper-2" : "bg-paper"} ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

/** What's included, as a tight list of ticks. */
export function Included({ o, alt }: { o: Offer; alt?: boolean }) {
  return (
    <Section alt={alt}>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Head label="What's included">Everything in {o.name}.</Head>
        <Reveal as="ul" className="grid gap-x-8 gap-y-8 sm:grid-cols-2" stagger={0.06}>
          {o.deliverables.map((d) => (
            <li key={d.t} data-reveal className="border-t border-white/10 pt-5">
              <span className="flex items-center gap-3 text-[18px] font-medium tracking-tight">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-lime text-black">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {d.t}
              </span>
              <span className="mt-2 block text-[15px] leading-relaxed text-ink-2">{d.d}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}

/** For Growth Studio services: the way in. */
export function StartBar({ o }: { o: Offer }) {
  if (!o.studio) return null;
  return (
    <section className="bg-paper pb-4 pt-16 md:pt-20">
      <div className="container-x">
        <a
          href={startOf(o)}
          className="group relative flex flex-col gap-5 overflow-hidden rounded-[28px] border border-lime/30 bg-lime/[0.06] p-6 transition duration-500 hover:border-lime/60 hover:bg-lime/[0.1] md:flex-row md:items-center md:justify-between md:p-8"
        >
          <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-lime/20 blur-3xl" />
          <span className="relative">
            <span className="block text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.04em]">Start {o.name} on Growth Studio.</span>
            <span className="mt-1.5 block text-[15px] text-white/55">Sign up, tell it about your business, approve what it makes.</span>
          </span>
          <span className="relative inline-flex h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-lime px-6 text-[15px] font-medium text-black md:self-auto">
            Sign up free <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </a>
      </div>
    </section>
  );
}

export function More({ o }: { o: Offer }) {
  return (
    <section className="bg-paper pb-20 md:pb-28">
      <div className="container-x">
        <p className="label">More marketing services</p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {MARKETING.filter((m) => m.slug !== o.slug).map((m) => (
            <Link key={m.slug} href={`/marketing/${m.slug}`} className="group inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-3 text-[15px] font-medium transition hover:border-lime hover:text-lime">
              {m.name}
              <ArrowUpRight className="size-4 text-white/40 transition group-hover:rotate-45 group-hover:text-lime" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * A phone, for showing what customers see. Every part is sized from the phone's own width (container units),
 * so the corners, bezel, Dynamic Island and status bar stay in proportion at any size.
 */
export function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`@container ${/(^|\s)(\w+:)?w-\[/.test(className) ? "" : "w-[270px]"} ${className}`}>
      <div className="relative rounded-[16cqw] bg-[#1a1a1a] p-[2.6cqw] shadow-[0_40px_100px_-30px_rgba(0,0,0,.95)] ring-1 ring-white/20">
        {/* side buttons */}
        <span className="absolute -left-[0.9cqw] top-[19%] h-[5%] w-[1cqw] rounded-l-sm bg-[#2c2c2c]" />
        <span className="absolute -left-[0.9cqw] top-[27%] h-[9%] w-[1cqw] rounded-l-sm bg-[#2c2c2c]" />
        <span className="absolute -right-[0.9cqw] top-[24%] h-[12%] w-[1cqw] rounded-r-sm bg-[#2c2c2c]" />
        <div className="relative flex aspect-[9/19.5] flex-col overflow-hidden rounded-[13.4cqw] bg-white text-black">
          {/* status bar with the Dynamic Island */}
          <div className="relative flex h-[12.5cqw] shrink-0 items-center justify-between px-[7.5cqw] pt-[1cqw] text-[4.4cqw] font-semibold">
            <span>9:41</span>
            <span className="absolute left-1/2 top-[2.4cqw] h-[8.6cqw] w-[30cqw] -translate-x-1/2 rounded-full bg-black" />
            <span className="flex items-center gap-[1.2cqw]">
              <span className="flex items-end gap-[0.5cqw]">
                {[35, 55, 75, 100].map((h) => (
                  <span key={h} className="w-[0.9cqw] rounded-[0.3cqw] bg-black" style={{ height: `${h * 0.032}cqw` }} />
                ))}
              </span>
              <span className="relative h-[3.6cqw] w-[6.8cqw] rounded-[1cqw] border-[0.4cqw] border-black/40 p-[0.4cqw]">
                <span className="block h-full w-[80%] rounded-[0.5cqw] bg-black" />
              </span>
            </span>
          </div>
          <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
          {/* home indicator */}
          <span className="pointer-events-none absolute bottom-[1.8cqw] left-1/2 z-20 h-[1.3cqw] w-[34cqw] -translate-x-1/2 rounded-full bg-black/80" />
        </div>
      </div>
    </div>
  );
}

/** A browser window. */
export function Browser({ url, children, className = "" }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[16px] bg-white text-black shadow-[0_40px_100px_-30px_rgba(0,0,0,.95)] ring-1 ring-white/10 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-black/10 bg-[#f3f3f3] px-3.5 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-[11px] text-black/50">{url}</span>
      </div>
      {children}
    </div>
  );
}
