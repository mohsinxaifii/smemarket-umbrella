import { ArrowUpRight } from "lucide-react";
import TiltLink from "@/components/ui/TiltLink";
import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PILLARS } from "@/lib/site";

/** The bottom of every service page: the other four, one tap away. */
export default function OtherServices({ current }: { current: string }) {
  const rest = PILLARS.filter((p) => p.slug !== current);
  return (
    <section className="section-y bg-ink text-paper">
      <div className="container-x">
        <p className="label !text-paper/60">More from SMEmarket</p>
        <h2 className="display mt-4 text-section">One team for the rest of your business, too.</h2>
        <Reveal className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-3 md:mt-12 md:gap-4 lg:grid-cols-3" stagger={0.08}>
          {rest.map((p, i) => (
            <div key={p.slug} data-reveal className={i === rest.length - 1 ? "col-span-2 lg:col-span-1" : undefined}>
              <TiltLink href={p.href} tip={`Open ${p.name}`} className={`group relative flex h-full min-h-[150px] flex-col rounded-[20px] p-4 text-ink sm:min-h-[210px] sm:rounded-[24px] sm:p-5 transition-[transform] duration-300 ease-out md:p-6 ${p.tone}`}>
                <span className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl bg-ink text-lime">
                    <Icon name={p.icon} className="size-5" />
                  </span>
                  <span className="text-[13px] font-semibold tabular-nums text-ink/40">{p.num}</span>
                </span>
                <span className="mt-4 block text-[17px] font-semibold leading-tight tracking-tight sm:mt-5 sm:text-[22px]">{p.name}</span>
                <span className="mt-1.5 hidden text-[15px] leading-relaxed text-ink-2 sm:block">{p.job}</span>
                <span className="relative z-10 mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-semibold">
                  <span className="hidden sm:inline">{p.cta}</span> <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </TiltLink>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
