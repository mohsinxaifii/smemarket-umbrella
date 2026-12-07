import Image from "next/image";
import { Camera, Palette, Play, Type } from "lucide-react";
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
            {/* what the owner sends: a plain phone photo */}
            <figure className="absolute left-0 top-[5%] z-20 w-[42%] -rotate-6 sm:top-[16%] sm:w-[30%]">
              <div className="overflow-hidden rounded-[14px] bg-white p-1.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,.9)]">
                <Image
                  src={SRC}
                  alt="An owner's phone photo of an attar bottle"
                  width={1400}
                  height={1827}
                  sizes="200px"
                  priority
                  className="h-auto w-full rounded-[10px]"
                />
              </div>
              <figcaption className="mt-2 flex items-center gap-1.5 text-[11px] text-white/55 sm:text-[12px]">
                <Camera className="size-3.5" /> Your phone photo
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
            note="From a few product photos, AI makes the sizes and versions each platform wants, in your colours. You choose what to use."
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

      {/* what you send */}
      <Section alt>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <Head label="What we need from you">
              Three things, and you&rsquo;re done.
            </Head>
            <ul className="mt-10 space-y-6">
              {[
                [
                  Palette,
                  "Your logo and colours",
                  "So everything looks like you.",
                ],
                [
                  Camera,
                  "A few product photos",
                  "Phone photos are fine. Five to ten is plenty.",
                ],
                [
                  Type,
                  "Some past posts",
                  "If you have them, so the tone sounds like you.",
                ],
              ].map(([I, t, d]) => {
                const Ic = I as typeof Camera;
                return (
                  <li key={t as string} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-lime text-black">
                      <Ic className="size-5" />
                    </span>
                    <span>
                      <span className="block text-[19px] font-medium tracking-tight">
                        {t as string}
                      </span>
                      <span className="mt-1 block text-[15px] text-ink-2">
                        {d as string}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image
              src={o.img}
              alt="An owner photographing her products at home"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover grayscale"
              style={{ objectPosition: "25% 60%" }}
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur">
              A phone and good light is enough
            </span>
          </div>
        </div>
      </Section>

      <Included o={o} />
    </>
  );
}
