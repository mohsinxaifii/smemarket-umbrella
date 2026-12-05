import { ArrowUpRight, Check } from "lucide-react";
import Character from "@/components/ui/Character";
import TiltLink from "@/components/ui/TiltLink";
import { Reveal } from "@/components/ui/Reveal";
import { PILLARS } from "@/lib/site";
import { MARKETING } from "@/lib/offers";

/**
 * Everything SMEmarket does, right under the hero: Marketing & Growth as the big card (our lead service,
 * with every marketing service on it), the other four beside it. Cards tilt toward the cursor, the people hop
 * up, and on hover each small card turns over to show what you get.
 */
export default function Services() {
  const [main, ...rest] = PILLARS;
  return (
    <section id="services" className="section-y relative scroll-mt-16 bg-paper-2">
      <div className="container-x">
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="label">What we do · {PILLARS.length} services</p>
            <h2 className="display mt-4 text-[clamp(2.4rem,min(5.2vw,9vh),5rem)]">
              Everything your SME needs. <span className="text-muted">One team.</span>
            </h2>
          </div>
          <p className="hidden text-[17px] leading-relaxed text-ink-2 sm:block md:text-[19px] lg:pb-3">Marketing that brings in customers, help buying or selling, providers we suggest, ready-made services and training. Pick what you need today.</p>
        </div>

        <Reveal className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-3 md:mt-14 md:gap-4 lg:grid-cols-4" stagger={0.09}>
          {/* Marketing & Growth: the big one */}
          <div data-reveal className="col-span-2 lg:row-span-2">
            <TiltLink href={main.href} tip={`Open ${main.name}`} className={`group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[28px] p-5 sm:min-h-[380px] sm:rounded-[32px] sm:p-6 text-ink transition-[transform] duration-300 ease-out md:p-9 lg:min-h-[600px] ${main.tone}`}>
              <span aria-hidden className="pointer-events-none absolute right-6 top-4 text-[clamp(4rem,8vw,7.5rem)] font-semibold leading-none tracking-tighter text-ink/10 md:right-9">
                {main.num}
              </span>
              <p className="text-[15px] font-semibold text-ink/60">{main.job}</p>
              <h3 className="mt-2 max-w-[20rem] text-[clamp(2.1rem,3.6vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">{main.name}</h3>
              <p className="mt-4 hidden max-w-[26rem] text-[17px] leading-relaxed text-ink-2 sm:block md:text-[19px]">{main.line}</p>
              {/* every marketing service, as chips that lift one after another on hover */}
              <ul className="relative z-10 mt-5 flex max-w-[30rem] flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                {MARKETING.map((m, i) => (
                  <li
                    key={m.slug}
                    className="flex items-center gap-1.5 rounded-full bg-paper/80 px-3 py-1.5 text-[13px] font-semibold sm:px-3.5 sm:py-2 sm:text-[14px] ring-1 ring-ink/10 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1"
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    {m.name}
                    {m.tag && <span className="rounded-full bg-ink px-1.5 py-px text-[10px] font-bold uppercase text-lime">{m.tag}</span>}
                  </li>
                ))}
              </ul>
              <span className="relative z-10 mt-6 inline-flex w-fit items-center gap-2 rounded-[12px] bg-ink px-5 py-3 sm:mt-8 sm:px-6 sm:py-3.5 text-[16px] font-semibold text-paper">
                {main.cta} <ArrowUpRight className="size-4 text-lime transition-transform duration-300 group-hover:rotate-45" />
              </span>
              <div className="pointer-events-none absolute -bottom-12 -right-6 hidden transition-transform duration-500 ease-out-expo group-hover:-translate-y-3 sm:block">
                <Character who={main.person.who} mood={main.person.mood} body={main.person.body} size={280} className="animate-idle" />
              </div>
            </TiltLink>
          </div>

          {rest.map((p, i) => (
            <div key={p.slug} data-reveal className={i === rest.length - 1 ? "col-span-2" : undefined}>
              <TiltLink href={p.href} tip={`Open ${p.name}`} className={`group relative flex h-full min-h-[190px] flex-col overflow-hidden rounded-[22px] p-4 text-ink sm:min-h-[230px] sm:rounded-[28px] sm:p-5 transition-[transform] duration-300 ease-out md:p-6 ${p.tone}`}>
                <div className="flex items-center justify-between">
                  <p className="hidden text-[13px] font-semibold text-ink/60 sm:block">{p.job}</p>
                  <span className="text-[13px] font-semibold tabular-nums text-ink/35">{p.num}</span>
                </div>
                <h3 className="mt-1 text-[clamp(1.15rem,1.9vw,1.7rem)] sm:mt-2 font-semibold leading-[1.08] tracking-tight">{p.name}</h3>
                {/* the line, and on hover what you get in its place */}
                <div className="relative mt-2 hidden sm:block">
                  <p className="text-[15px] leading-relaxed text-ink-2 transition duration-500 ease-out-expo [@media(hover:hover)]:group-hover:-translate-y-2 [@media(hover:hover)]:group-hover:opacity-0">{p.line}</p>
                  <ul className="pointer-events-none absolute inset-x-0 top-0 hidden space-y-1.5 [@media(hover:hover)]:block">
                    {p.bullets.map((b, j) => (
                      <li
                        key={b}
                        className="flex translate-y-3 items-start gap-2 text-[14px] font-semibold leading-snug opacity-0 transition duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100"
                        style={{ transitionDelay: `${60 + j * 60}ms` }}
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0" strokeWidth={3} /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* button and person share the bottom row, so the person never covers the words */}
                <div className="-mb-4 mt-auto flex items-end justify-between gap-2 pt-3 sm:-mb-5 md:-mb-6">
                  <span className="relative z-10 mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-ink/10 p-2 text-[14px] font-semibold sm:mb-5 sm:px-3.5 sm:py-2 transition-colors duration-300 group-hover:bg-ink group-hover:text-paper md:mb-6">
                    <span className="hidden sm:inline">{p.cta}</span> <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45 group-hover:text-lime" />
                  </span>
                  <div className="pointer-events-none -mr-2 shrink-0 transition-transform duration-500 ease-out-expo group-hover:-translate-y-2">
                    <Character who={p.person.who} mood={p.person.mood} body={p.person.body} size={88} className="translate-y-[8%] animate-idle max-sm:!size-[72px]" style={{ animationDelay: `${i * -1.3}s` }} />
                  </div>
                </div>
              </TiltLink>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
