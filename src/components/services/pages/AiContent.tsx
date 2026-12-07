import Image from "next/image";
import { AtSign, Camera, Check, Globe, Image as ImageIcon, Palette, Play, Type } from "lucide-react";
import {
  Hero,
  Head,
  Section,
  Included,
} from "@/components/services/kit";
import type { Offer } from "@/lib/offers";

// one owner's product photo (an attar bottle shot on white), re-staged on new backgrounds the way
// AI background tools do it.
const SRC = "/images/attar-bottle.jpg";

/** A finished piece, made by Growth Studio's image model (GPT Image 2.6) from the owner's one photo. */
function Made({ img, alt, ratio, className = "" }: { img: string; alt: string; ratio: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[18px] bg-[#eadfce] ${ratio} ${className}`}>
      <Image src={`/images/ai-${img}.jpg`} alt={alt} fill quality={90} sizes="(min-width:1024px) 480px, 60vw" className="object-cover" />
    </div>
  );
}
const SH = "shadow-[0_30px_60px_-20px_rgba(0,0,0,.9)]";

export default function AiContent({ o }: { o: Offer }) {
  return (
    <>
      <Hero
        o={o}
        art={
          <div className="relative mx-auto aspect-[1/1.15] w-full max-w-[600px] sm:aspect-square">
            {/* the owner's own product photo, as it is on their website */}
            <figure className="absolute left-0 top-[5%] z-20 w-[42%] -rotate-6 sm:top-[16%] sm:w-[30%]">
              <div className="overflow-hidden rounded-[14px] bg-white p-1.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,.9)]">
                <Image
                  src={SRC}
                  alt="The shop's own product photo of an attar bottle"
                  width={1400}
                  height={1827}
                  sizes="200px"
                  priority
                  className="h-auto w-full rounded-[10px]"
                />
              </div>
              <figcaption className="mt-2 flex items-center gap-1.5 text-[11px] text-white/55 sm:text-[12px]">
                <Camera className="size-3.5" /> Your product photo
              </figcaption>
            </figure>
            {/* the AI at work */}
            <span className="absolute left-0 top-[58%] z-30 sm:top-[66%] inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1.5 text-[11px] sm:left-[8%] sm:px-3.5 sm:py-2 sm:text-[12px] font-medium text-black shadow-xl">
              <span className="size-1.5 animate-pulse rounded-full bg-black" />{" "}
              AI made 12 versions
            </span>
            {/* what comes back */}
            <div className="absolute left-[36%] top-0 w-[32%] max-sm:hidden">
              <Made img="attar-hero-story" alt="Story: Oud for the evenings" ratio="aspect-[9/16]" className={SH} />
            </div>
            <div className="absolute right-[2%] top-0 w-[44%] rotate-3 sm:right-0 sm:top-[5%] sm:w-[29%]">
              <Made img="attar-hero-post" alt="Post: Taif Rose, 12ml" ratio="aspect-[4/5]" className={SH} />
            </div>
            <div className="absolute bottom-0 right-0 w-[78%] sm:w-[62%]">
              <Made img="attar-hero-banner" alt="Banner: Delivered tomorrow" ratio="aspect-[16/9]" className={SH} />
            </div>
            <div
              dir="rtl"
              className="absolute bottom-[3%] left-0 w-[32%] -rotate-2 max-sm:hidden rounded-[16px] bg-white p-3.5 text-[13px] leading-snug text-black shadow-2xl"
            >
              <span className="mb-1 block text-[10px] text-black/45">
                تعليق بالعربية
              </span>
              عطر الورد والعود. زجاج منفوخ يدوياً.
            </div>
          </div>
        }
      />

      {/* every format */}
      <Section alt>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Head
            label="What you get back"
            note="From the product photos already on your website and socials, AI makes the sizes and versions each platform wants, in your colours. You choose what to use."
          >
            One photo. Every format you need.
          </Head>
        </div>
        <div className="mt-12 grid grid-cols-2 items-end gap-4 md:grid-cols-[1fr_1.25fr_1fr] lg:grid-cols-[0.8fr_1fr_0.8fr_1.6fr]">
          <figure>
            <Made img="attar-story" alt="Story: Rose Oud, hand-blown, hand-filled" ratio="aspect-[9/16]" />
            <figcaption className="mt-3 text-[13px] text-white/50">
              Story · 9:16
            </figcaption>
          </figure>
          <figure className="max-sm:hidden">
            <Made img="attar-post" alt="Feed post: Rose Oud, AED 145" ratio="aspect-[4/5]" />
            <figcaption className="mt-3 text-[13px] text-white/50">
              Feed post · 4:5
            </figcaption>
          </figure>
          <figure>
            <div className="relative">
              <Made img="attar-reel" alt="Reel cover: How we fill each bottle" ratio="aspect-[9/16]" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-11 place-items-center rounded-full bg-white/90">
                  <Play className="size-4 fill-black text-black" />
                </span>
              </span>
            </div>
            <figcaption className="mt-3 text-[13px] text-white/50">
              Reel · 15s
            </figcaption>
          </figure>
          <figure className="col-span-2 sm:col-span-1 md:col-span-3 lg:col-span-1">
            <Made img="attar-banner" alt="Website banner: Gifts for Eid, wrapped free" ratio="aspect-[16/9]" />
            <figcaption className="mt-3 text-[13px] text-white/50">
              Website banner · 16:9
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* two languages */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Head
            label="In both languages"
            note="Captions and on-image text in English and Arabic, written for your customers, not translated word for word."
          >
            Speaks to all your customers.
          </Head>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[20px] bg-card p-5 ring-1 ring-rule">
              <p className="text-[12px] text-white/40">English</p>
              <p className="mt-2 text-[16px] leading-relaxed">
                Rose and oud, in a bottle blown by hand. A small gift that
                lasts. In store in Deira, or delivered tomorrow.
              </p>
            </div>
            <div
              dir="rtl"
              className="rounded-[20px] bg-card p-5 ring-1 ring-rule"
            >
              <p className="text-[12px] text-white/40">العربية</p>
              <p className="mt-2 text-[16px] leading-relaxed">
                ورد وعود في زجاجة منفوخة يدوياً. هدية صغيرة تدوم طويلاً. في متجرنا
                بديرة، أو توصيل غداً.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* nothing to send: AI reads the website and socials */}
      <Section alt>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <Head label="Nothing to prepare" note="Give us your website and social accounts. AI reads everything it needs from them, so there's nothing to collect or send.">
              Just your link. AI does the rest.
            </Head>
            <ul className="mt-10 space-y-6">
              {[
                [Palette, "Your logo and colours", "Taken from your website."],
                [ImageIcon, "Your product photos", "Pulled from your website and Instagram."],
                [Type, "Your tone of voice", "Learned from the posts you've already published."],
              ].map(([I, t, d]) => {
                const Ic = I as typeof Palette;
                return (
                  <li key={t as string} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-lime text-black">
                      <Ic className="size-5" />
                    </span>
                    <span>
                      <span className="block text-[19px] font-medium tracking-tight">{t as string}</span>
                      <span className="mt-1 block text-[15px] text-ink-2">{d as string}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          {/* the AI reading the shop's site and Instagram */}
          <div className="rounded-[28px] bg-card p-5 ring-1 ring-rule md:p-7">
            <div className="flex flex-wrap gap-2">
              {[
                [Globe, "attarhouse.ae"],
                [AtSign, "attarhouse.dxb"],
              ].map(([I, t]) => {
                const Ic = I as typeof Globe;
                return (
                  <span key={t as string} className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-2 text-[14px]">
                    <Ic className="size-4 text-white/50" /> {t as string}
                  </span>
                );
              })}
            </div>
            <p className="mt-6 flex items-center gap-2 text-[13px] text-white/50">
              <span className="size-1.5 animate-pulse rounded-full bg-lime" /> Growth Studio is reading your brand
            </p>
            <ul className="mt-3 divide-y divide-white/10">
              <li className="flex items-center justify-between gap-4 py-4">
                <span className="text-[15px]">Logo</span>
                <span className="font-serif text-[17px] italic text-[#e9d7b5]">Attar House</span>
              </li>
              <li className="flex items-center justify-between gap-4 py-4">
                <span className="text-[15px]">Colours</span>
                <span className="flex gap-1.5">
                  {["#3a2a1c", "#c9a45c", "#eadfce", "#d6c4e6", "#d5e2d9"].map((c) => (
                    <span key={c} className="size-6 rounded-full ring-1 ring-white/15" style={{ background: c }} />
                  ))}
                </span>
              </li>
              <li className="flex items-center justify-between gap-4 py-4">
                <span className="text-[15px]">Product photos</span>
                <span className="text-[15px] text-white/60">24 found</span>
              </li>
              <li className="flex items-center justify-between gap-4 py-4">
                <span className="text-[15px]">Tone of voice</span>
                <span className="text-right text-[14px] text-white/60">Warm, simple, a little poetic</span>
              </li>
            </ul>
            <div className="mt-5 flex items-center justify-between rounded-[16px] bg-lime/[0.08] px-4 py-3 ring-1 ring-lime/30">
              <span className="text-[14px] font-medium">Ready to make your first posts</span>
              <Check className="size-5 text-lime" strokeWidth={3} />
            </div>
          </div>
        </div>
      </Section>

      <Included o={o} />
    </>
  );
}
