import { Bot, Camera, Compass, Handshake, LineChart, Search, Sparkles, Users, Workflow } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

/** The people behind SMEmarket, as roles (no names): what each one is for and what they are good at. */
const TEAM = [
  { icon: LineChart, role: "Growth lead", does: "Turns ad budgets into enquiries and owns the one number that matters.", skills: ["Performance ads", "Funnels", "Analytics"] },
  { icon: Search, role: "Search specialist", does: "Gets you found on Google, on Maps and in AI answers.", skills: ["SEO", "Google Business", "AI search"] },
  { icon: Camera, role: "Creative director", does: "Makes the brand, the films and the content people stop for.", skills: ["Brand", "Video", "Design"] },
  { icon: Workflow, role: "AI & automation engineer", does: "Builds the agents that do the repetitive work, safely.", skills: ["AI agents", "Automation", "Integrations"] },
  { icon: Compass, role: "Business advisor", does: "Sits with owners on strategy, money and the next big step.", skills: ["Strategy", "Finance", "Planning"] },
  { icon: Handshake, role: "Deal advisor", does: "Values businesses and steers buyers and sellers to a signed SPA.", skills: ["Valuation", "Due diligence", "Negotiation"] },
  { icon: Users, role: "Partnerships lead", does: "Finds and checks the providers in our marketplace.", skills: ["PRO & legal", "Fit-out", "Finance partners"] },
  { icon: Sparkles, role: "Academy trainer", does: "Teaches owners to run their business with AI agents.", skills: ["Workshops", "Grok Bot", "AI adoption"] },
];

export default function Team() {
  return (
    <div className="mt-12 md:mt-20">
      <Reveal className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4" stagger={0.06}>
        {TEAM.map((t, i) => (
          <article
            key={t.role}
            data-reveal
            className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0b0b] p-6 transition duration-500 hover:-translate-y-1.5 hover:border-lime/40 md:p-7"
          >
            {/* a green glow that rises from below on hover */}
            <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 translate-y-1/3 bg-[radial-gradient(80%_70%_at_50%_100%,rgba(212,255,63,.16),transparent_70%)] opacity-40 transition duration-700 group-hover:translate-y-0 group-hover:opacity-100" />
            <span className="relative flex items-start justify-between">
              {/* a persona mark in place of a photo: the role's icon on frosted glass */}
              <span className="grid size-16 place-items-center rounded-[30%] border border-white/15 bg-[linear-gradient(150deg,rgba(255,255,255,.14),rgba(255,255,255,.02)_60%)] shadow-[inset_0_1px_0_rgba(255,255,255,.2),inset_0_-14px_30px_-18px_rgba(212,255,63,.5)] transition-transform duration-700 ease-out-expo group-hover:-rotate-6 group-hover:scale-105">
                <t.icon className="size-7 text-lime" strokeWidth={1.5} style={{ filter: "drop-shadow(0 0 6px rgba(212,255,63,.45))" }} />
              </span>
              <span className="text-[13px] tabular-nums text-white/35">{String(i + 1).padStart(2, "0")}</span>
            </span>
            <span className="relative mt-auto pt-8">
              <h3 className="text-[clamp(1.4rem,1.9vw,1.75rem)] font-medium leading-[1.08] tracking-[-0.035em]">{t.role}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/60">{t.does}</p>
              <span className="mt-5 flex flex-wrap gap-1.5">
                {t.skills.map((s) => (
                  <span key={s} className="rounded-full border border-white/12 px-2.5 py-1 text-[12.5px] text-white/75 transition-colors duration-500 group-hover:border-lime/35 group-hover:text-lime">
                    {s}
                  </span>
                ))}
              </span>
            </span>
          </article>
        ))}
      </Reveal>

      {/* and the agents that work alongside them */}
      <div className="mt-3 flex flex-col gap-5 overflow-hidden rounded-[28px] border border-lime/25 bg-lime/[0.05] p-6 md:mt-4 md:flex-row md:items-center md:gap-8 md:p-8">
        <span className="relative grid size-16 shrink-0 place-items-center rounded-[30%] bg-lime text-black">
          <span aria-hidden className="absolute inset-0 animate-ping rounded-[30%] bg-lime/30 [animation-duration:2.4s]" />
          <Bot className="relative size-7" strokeWidth={1.6} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[clamp(1.4rem,2.2vw,2rem)] font-medium leading-tight tracking-[-0.035em]">Plus a team of AI agents, working around the clock.</span>
          <span className="mt-1.5 block text-[15px] text-white/60 md:text-[16px]">They research, draft and monitor. Every piece of their work is checked by one of the people above before it reaches you.</span>
        </span>
      </div>
    </div>
  );
}
