import Image from "next/image";
import { Check, Clapperboard, Grid3x3, Home, Play, Search, SquarePlay, SquarePlus, UserSquare } from "lucide-react";
import KpiChart from "@/components/services/KpiChart";
import { Hero, Head, Section, Included, Phone } from "@/components/services/kit";
import type { Offer } from "@/lib/offers";

// the bakery's grid: posts made by Growth Studio's image model (GPT Image 2.6)
const TILES = [
  { n: 1, alt: "Post: Fresh out at 7am", reel: true },
  { n: 2, alt: "Post: Eid boxes, order now" },
  { n: 3, alt: "Post: Best croissant in JLT" },
  { n: 4, alt: "Post: Friday brunch, 9 to 1" },
  { n: 5, alt: "Post: New date and tahini cookies" },
  { n: 6, alt: "Reel: Meet the bakers", reel: true },
];

const TYPE: Record<string, string> = { Reel: "bg-lime text-black", Post: "bg-white text-black", Story: "bg-white/15 text-white", Offer: "bg-[#c66b3d] text-white" };
const MONTH = ["Post", "", "Reel", "Story", "Post", "Offer", "", "Reel", "", "Post", "Story", "Reel", "Post", "", "Post", "Story", "", "Reel", "Post", "", "Story", "Reel", "", "Post", "Story", "Offer", "Reel", "", "Post", "Story"];

export default function SocialMedia({ o }: { o: Offer }) {
  return (
    <>
      <Hero
        o={o}
        art={
          <div className="relative mx-auto flex max-w-[520px] justify-center pb-6">
            <Phone>
              <div className="px-3 pt-1">
                <div className="flex items-center gap-3">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[conic-gradient(#d4ff3f,#c66b3d,#d4ff3f)] p-[2px]">
                    <span className="grid size-full place-items-center rounded-full bg-[#3b2a20] text-[13px] font-bold text-[#e9d8c4]">CB</span>
                  </span>
                  <div className="grid flex-1 grid-cols-3 text-center text-[11px] leading-tight">
                    {[["214", "posts"], ["8.9k", "followers"], ["312", "following"]].map(([n, l]) => (
                      <span key={l}>
                        <b className="block text-[13px]">{n}</b>
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-[11px] font-semibold">Crumb Bakery · JLT</p>
                <p className="text-[10.5px] leading-snug text-black/60">Baked fresh from 7am · Order on WhatsApp</p>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-center text-[11px] font-semibold">
                  <span className="rounded-lg bg-[#0095f6] py-1.5 text-white">Follow</span>
                  <span className="rounded-lg bg-black/[0.06] py-1.5">Message</span>
                </div>
                <div className="mt-3 flex gap-3.5">
                  {["Menu", "Eid", "Brunch", "Team"].map((h, i) => (
                    <span key={h} className="flex flex-col items-center gap-1 text-[9.5px]">
                      <span className="grid size-11 place-items-center rounded-full p-[2px] ring-1 ring-black/15">
                        <span className={`size-full rounded-full ${["bg-[#e9d8c4]", "bg-[#c66b3d]", "bg-[#d4ff3f]", "bg-[#3b2a20]"][i]}`} />
                      </span>
                      {h}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-3 flex shrink-0 justify-around border-t border-black/10 text-black/35">
                <Grid3x3 className="-mb-px box-content size-[6cqw] border-b border-black px-[6cqw] py-[2.4cqw] text-black" />
                <SquarePlay className="box-content size-[6cqw] py-[2.4cqw]" />
                <UserSquare className="box-content size-[6cqw] py-[2.4cqw]" />
              </div>
              <div className="min-h-0 overflow-hidden">
                <div className="grid grid-cols-3 gap-0.5">
                  {TILES.map((t) => (
                    <span key={t.n} className="relative aspect-square overflow-hidden bg-black/5">
                      <Image src={`/images/ai-social-${t.n}.jpg`} alt={t.alt} fill quality={90} sizes="96px" className="object-cover" />
                      {t.reel && <Play className="absolute right-1 top-1 size-3.5 fill-white text-white drop-shadow" />}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-auto flex shrink-0 items-center justify-around border-t border-black/10 bg-white px-2 pb-[9cqw] pt-[3cqw]">
                <Home className="size-[7cqw]" /> <Search className="size-[7cqw]" /> <SquarePlus className="size-[7cqw]" /> <Clapperboard className="size-[7cqw]" />
                <span className="size-[7cqw] rounded-full bg-[#3b2a20] ring-1 ring-black" />
              </div>
            </Phone>
            <div className="absolute -left-4 bottom-10 z-10 hidden w-[200px] rounded-[16px] bg-white p-3 text-black shadow-2xl sm:block">
              <p className="text-[11px] text-black/50">Scheduled · Thu 8:00</p>
              <p className="mt-0.5 text-[13px] font-medium">Reel: &ldquo;Fresh out at 7am&rdquo;</p>
            </div>
            <div className="absolute -right-4 top-16 z-10 hidden w-[200px] rounded-[16px] bg-lime p-3 text-black shadow-2xl sm:block">
              <p className="text-[11px] text-black/55">Replied in 2 min</p>
              <p className="mt-0.5 text-[13px] font-medium">&ldquo;Yes, we deliver to Marina!&rdquo;</p>
            </div>
          </div>
        }
      />

      {/* the month */}
      <Section alt>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Head label="Step 1 · The plan" note="At the start of each month you get the whole calendar: what goes out, when, and where. Approve it in one go, or change any post.">
            A month of posts, planned in one go.
          </Head>
        </div>
        <div className="mt-12 rounded-[24px] bg-card p-4 ring-1 ring-rule md:p-6">
          <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] text-white/40 md:gap-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <span key={d} className="pb-1">
                {d}
              </span>
            ))}
            {MONTH.map((t, i) => (
              <span key={i} className="flex aspect-[1/0.8] flex-col md:aspect-[1/0.5] justify-between rounded-[10px] bg-white/[0.03] p-1.5 text-left ring-1 ring-white/5 md:p-2">
                <span className="text-[10px] text-white/30">{i + 1}</span>
                {t && <span className={`w-fit rounded-full px-1.5 py-0.5 text-[9px] font-medium md:px-2 md:text-[10px] ${TYPE[t]}`}>{t}</span>}
              </span>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <span className="text-[14px] text-white/60">10 posts · 7 reels · 6 stories · 2 offers</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-[13px] font-medium text-black">
              <Check className="size-4" strokeWidth={3} /> Approve month
            </span>
          </div>
        </div>
      </Section>

      {/* comments and DMs */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Head label="Step 2 · The conversations" note="Comments and DMs get a reply in your tone, in English or Arabic. Anything unusual comes to you instead.">
            Nobody waits two days for an answer.
          </Head>
          <div className="mx-auto w-full max-w-[420px] space-y-2.5 rounded-[24px] bg-card p-5 text-[14px] ring-1 ring-rule">
            <p className="w-fit max-w-[80%] rounded-[16px] rounded-bl-[4px] bg-white/10 px-3.5 py-2.5">Do you deliver to Dubai Marina?</p>
            <p className="ml-auto w-fit max-w-[80%] rounded-[16px] rounded-br-[4px] bg-lime px-3.5 py-2.5 text-black">Yes! Free over AED 80, usually within 45 minutes 🥐</p>
            <p dir="rtl" className="w-fit max-w-[80%] rounded-[16px] rounded-br-[4px] bg-white/10 px-3.5 py-2.5">هل عندكم كيك للعيد؟</p>
            <p dir="rtl" className="ml-auto w-fit max-w-[80%] rounded-[16px] rounded-bl-[4px] bg-lime px-3.5 py-2.5 text-black">نعم، علب العيد متوفرة الآن. اطلبها عبر واتساب</p>
          </div>
        </div>
      </Section>

      <Section alt>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image src={o.img} alt="An owner filming a quick video with a ring light" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover grayscale" style={{ objectPosition: "50% 30%" }} />
            <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur">Your own clips go into the plan too</span>
          </div>
          <KpiChart label={o.kpi} />
        </div>
      </Section>

      <Included o={o} />
    </>
  );
}
