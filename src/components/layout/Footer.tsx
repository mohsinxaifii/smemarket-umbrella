import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import Character from "@/components/ui/Character";
import SmartLink from "@/components/ui/SmartLink";
import { APP, PILLARS, SITE, waLink, mailLink } from "@/lib/site";

const COMPANY = [
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/privacy", "Privacy"],
];

/** Ink footer: the close with the whole team standing together, links, and the name set large along the bottom. */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="container-x pt-[clamp(4.5rem,10vh,7rem)]">
        {/* the close */}
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div className="pb-2">
            <h2 className="display max-w-xl text-[clamp(2.4rem,min(4.6vw,8vh),4.2rem)]">What does your business need next?</h2>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed text-paper/60">More customers, a business to buy or sell, a provider or a package. Message us and a person replies within one business day.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2.5 rounded-[10px] bg-[#25D366] px-6 text-[16px] font-semibold text-white transition hover:brightness-95">
                <WhatsAppIcon className="size-5" /> Chat on WhatsApp
              </a>
              <a href="/marketing" className="group flex h-14 items-center justify-center gap-2 rounded-[10px] bg-lime px-6 text-[16px] font-semibold text-ink transition hover:brightness-95">
                Grow my business <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </div>
          </div>

          {/* the team: one tile each, in their service's colour, standing fully in frame */}
          <ul className="grid grid-cols-5 gap-1.5 sm:gap-3">
            {PILLARS.map((p, i) => (
              <li key={p.slug}>
                <SmartLink
                  href={p.href}
                  aria-label={p.name}
                  data-tip={`Open ${p.name}`}
                  className={`group relative flex h-[150px] flex-col overflow-hidden rounded-[16px] transition-transform duration-500 ease-out-expo hover:-translate-y-2 sm:h-[250px] sm:rounded-[24px] ${p.tone}`}
                >
                  <span className="relative z-10 p-2 sm:p-4">
                    <span className="block text-[10px] font-semibold tabular-nums text-ink/45 sm:text-[12px]">{p.num}</span>
                    <span className="mt-0.5 hidden truncate text-[15px] font-semibold leading-tight text-ink sm:block">{p.short}</span>
                  </span>
                  <span className="mt-auto flex justify-center transition-transform duration-500 ease-out-expo group-hover:-translate-y-1.5">
                    <Character who={p.person.who} mood={p.person.mood} body={p.person.body} size={150} className="!h-auto !w-[105%] max-w-none translate-y-[6%] animate-idle" style={{ animationDelay: `${i * -1.1}s` }} />
                  </span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>

        {/* links */}
        <nav aria-label="Footer" className="mt-16 grid grid-cols-2 gap-8 border-t border-rule-dark pt-10 sm:grid-cols-4">
          <Col title="What we do">
            {PILLARS.map((p) => (
              <li key={p.slug}>
                <SmartLink href={p.href} className="text-[15px] text-paper/75 transition-colors hover:text-paper">
                  {p.name}
                </SmartLink>
              </li>
            ))}
          </Col>
          <Col title="Buy & sell">
            {[
              [APP.listings, "Businesses for sale"],
              [APP.sell, "Sell your business"],
            ].map(([h, l]) => (
              <li key={l}>
                <a href={h} className="text-[15px] text-paper/75 transition-colors hover:text-paper">
                  {l}
                </a>
              </li>
            ))}
          </Col>
          <Col title="Company">
            {COMPANY.map(([h, l]) => (
              <li key={h}>
                <Link href={h} className="text-[15px] text-paper/75 transition-colors hover:text-paper">
                  {l}
                </Link>
              </li>
            ))}
          </Col>
          <Col title="Talk to us">
            <li>
              <a href={SITE.phoneHref} className="text-[15px] text-paper/75 transition-colors hover:text-paper">
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={mailLink()} className="text-[15px] text-paper/75 transition-colors hover:text-paper">
                {SITE.email.split("@")[0]}@<wbr />
                {SITE.email.split("@")[1]}
              </a>
            </li>
            <li className="text-[15px] text-paper/50">{SITE.address}</li>
          </Col>
        </nav>
      </div>

      {/* the name, set large */}
      <div className="container-x mt-12 select-none" aria-hidden>
        <p className="translate-y-[18%] whitespace-nowrap text-center text-[clamp(4rem,17.5vw,17rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-paper/[0.06]">
          SMEmarket
        </p>
      </div>
      <div className="relative border-t border-rule-dark bg-ink">
        <p className="container-x py-5 text-[13px] text-paper/45">
          © {new Date().getFullYear()} {SITE.legal} · {SITE.address} · Licence {SITE.licence}
        </p>
      </div>
    </footer>
  );
}

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[14px] font-semibold text-paper/40">{title}</p>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}
