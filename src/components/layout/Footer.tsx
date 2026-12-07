import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import Logo from "./Logo";
import { ServiceTile, type ORDER } from "@/components/home/Floaters";
import SmartLink from "@/components/ui/SmartLink";
import { PILLARS, SITE, waLink, mailLink } from "@/lib/site";
import { MARKETING } from "@/lib/offers";

const COMPANY = [
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/privacy", "Privacy"],
];

/**
 * Black footer in the home page's language: the name and promise, the four services as the same glass tiles that
 * float down the home page, plain link columns, and the name set large and faint along the bottom.
 */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black text-white">
      <div className="container-x pt-[clamp(4rem,9vh,6rem)]">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-end">
          <div>
            <Logo tone="dark" className="h-7 w-auto" />
            <p className="mt-6 max-w-sm text-[clamp(1.6rem,2.4vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.04em]">One team for your whole business.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black transition-colors hover:bg-white/85">
                Talk to us <ArrowUpRight className="size-4" />
              </a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-[15px] font-medium transition hover:border-white/60">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
            </div>
          </div>

          {/* the four services, as the glass tiles from the home page */}
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PILLARS.map((p) => (
              <li key={p.slug}>
                <SmartLink href={p.href} className="group flex h-full flex-col gap-5 rounded-[22px] border border-white/10 bg-white/[0.03] p-4 transition duration-500 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06] sm:p-5">
                  <span className="block size-12 transition-transform duration-500 group-hover:scale-110 sm:size-14">
                    <ServiceTile slug={p.slug as (typeof ORDER)[number]} />
                  </span>
                  <span className="mt-auto flex items-end justify-between gap-2">
                    <span className="text-[15px] font-medium leading-tight">{p.name}</span>
                    <ArrowUpRight className="size-4 shrink-0 text-white/40 transition-colors group-hover:text-white" />
                  </span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>

        {/* links */}
        <nav aria-label="Footer" className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-10 lg:grid-cols-4">
          <Col title="What we do">
            {PILLARS.map((p) => (
              <li key={p.slug}>
                <SmartLink href={p.href} className="text-[15px] text-white/70 transition-colors hover:text-white">
                  {p.name}
                </SmartLink>
              </li>
            ))}
          </Col>
          <Col title="Marketing services">
            {MARKETING.map((o) => (
              <li key={o.slug}>
                <SmartLink href={`/marketing/${o.slug}`} className="text-[15px] text-white/70 transition-colors hover:text-white">
                  {[o.wrap[0], o.name, o.wrap[1]].filter(Boolean).join(" ")}
                </SmartLink>
              </li>
            ))}
          </Col>
          <Col title="Company">
            {COMPANY.map(([h, l]) => (
              <li key={h}>
                <Link href={h} className="text-[15px] text-white/70 transition-colors hover:text-white">
                  {l}
                </Link>
              </li>
            ))}
          </Col>
          <Col title="Talk to us">
            <li>
              <a href={SITE.phoneHref} className="text-[15px] text-white/70 transition-colors hover:text-white">
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={mailLink()} className="text-[15px] text-white/70 transition-colors hover:text-white">
                {SITE.email.split("@")[0]}@<wbr />
                {SITE.email.split("@")[1]}
              </a>
            </li>
            <li className="text-[15px] text-white/45">{SITE.address}</li>
          </Col>
        </nav>
      </div>

      {/* the name, set large and faint, catching the four colours */}
      <div className="container-x mt-12 select-none" aria-hidden>
        <p className="footer-name whitespace-nowrap pb-6 text-center text-[min(15.5vw,14rem)] font-medium leading-[0.9] tracking-[-0.06em]">SMEmarket</p>
      </div>
      <div className="relative border-t border-white/10 bg-black">
        <p className="container-x py-5 text-[13px] text-white/55">
          © {new Date().getFullYear()} {SITE.legal} · {SITE.address} · Licence {SITE.licence}
        </p>
      </div>
    </footer>
  );
}

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[14px] font-medium text-white/55">{title}</p>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}
