"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { ArrowUpRight, ChevronDown, Phone, X } from "lucide-react";
import Logo from "./Logo";
import SmartLink from "@/components/ui/SmartLink";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { Avatar } from "@/components/ui/Character";
import { PILLARS, SITE, waLink } from "@/lib/site";
import { MARKETING } from "@/lib/offers";
import { getLenis } from "./SmoothScroll";
import { LandingHeader, isLanding } from "@/components/concepts/LandingChrome";

/** About first, then the five services with Marketing & Growth leading, in the same order as everywhere else. */
type Sub = { href: string; label: string; hint: string; wrap?: [string, string] };
const NAV: { href: string; label: string; menu?: { items: Sub[]; all: string; wide?: boolean } }[] = [
  { href: "/about", label: "About" },
  {
    href: "/marketing",
    label: "Marketing & Growth",
    menu: { items: MARKETING.map((o) => ({ href: `/marketing/${o.slug}`, label: o.name, hint: o.plain, wrap: o.wrap })), all: "All marketing services", wide: true },
  },
  { href: "/advisory", label: "Advisory" },
  { href: "/marketplace", label: "Service Marketplace" },
  { href: "/training", label: "Training" },
];

/** A full-width bar that tightens on scroll, see-through over the home page photo. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const cta = { href: "/contact", label: "Talk to us" };

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 40);
      // over a dark section of the home page the bar goes see-through and light
      const home = pathname === "/" || pathname === "";
      const under = home ? document.elementsFromPoint(window.innerWidth / 2, 40).find((el) => el.closest("main section")) : undefined;
      setOverHero(!!under?.closest("[data-dark]"));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [pathname]);
  const light = overHero && !open;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("smem:navigate", close);
    return () => window.removeEventListener("smem:navigate", close);
  }, []);
  useEffect(() => {
    const l = getLenis();
    if (open) l?.stop();
    else l?.start();
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const here = (href: string) => href.startsWith("/") && (pathname === href || pathname === `${href}/`);

  // stand-alone landing pages get their own header that never leaves the page
  if (isLanding(pathname)) return <LandingHeader />;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* main row */}
      <div className={clsx("border-b transition-colors duration-500", scrolled || open ? "border-white/10 bg-black/80 backdrop-blur-md" : "border-transparent bg-transparent")}>
        <div className={clsx("container-x flex items-center justify-between gap-6 transition-[height] duration-500 ease-out-expo", scrolled ? "h-16" : "h-[76px]")}>
          <Logo onClick={() => setOpen(false)} tone="dark" className="h-6 w-auto md:h-7" />

          <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
            {NAV.map((n) => (
              <div key={n.label} className="group/dd relative">
                <SmartLink
                  href={n.href}
                  aria-haspopup={n.menu ? "true" : undefined}
                  className={clsx(
                    "group relative flex items-center gap-1 whitespace-nowrap px-3 py-2 text-[15px] font-medium transition-colors xl:px-3.5",
                    light ? "text-ink/85 hover:text-ink" : here(n.href) || (n.menu && pathname.startsWith(n.href)) ? "text-ink" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {n.label}
                  {n.menu && <ChevronDown className="size-3.5 opacity-50 transition-transform duration-300 group-hover/dd:rotate-180 group-focus-within/dd:rotate-180" />}
                  {/* underline grows from the left */}
                  <span className={clsx("absolute inset-x-3 bottom-1 xl:inset-x-3.5 h-[2px] origin-left rounded-full transition-transform duration-500 ease-out-expo", "bg-ink", here(n.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
                </SmartLink>
                {n.menu && (
                  /* opens on hover or keyboard focus; the padding bridges the gap so it doesn't close on the way down */
                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility,translate] duration-300 ease-out-expo group-focus-within/dd:visible group-focus-within/dd:opacity-100 group-hover/dd:visible group-hover/dd:opacity-100">
                    <div className={clsx("rounded-[22px] border border-white/10 bg-[#0c0c0c]/95 p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)] backdrop-blur-xl", n.menu.wide ? "w-[680px]" : "w-[340px]")}>
                      <ul className={clsx("grid gap-0.5", n.menu.wide && "grid-cols-2")}>
                        {n.menu.items.map((m) => (
                          <li key={m.href + m.label}>
                            <SmartLink href={m.href} className="group/i flex items-start justify-between gap-3 rounded-[14px] px-3.5 py-3 transition-colors hover:bg-white/[0.06]">
                              <span className="min-w-0">
                                <span className="block text-[15px] font-medium text-ink transition-colors group-hover/i:text-lime">
                                  {m.wrap?.[0] && <span className="text-white/40 transition-colors group-hover/i:text-lime/70">{m.wrap[0]} </span>}
                                  {m.label}
                                  {m.wrap?.[1] && <span className="text-white/40 transition-colors group-hover/i:text-lime/70"> {m.wrap[1]}</span>}
                                </span>
                                <span className="mt-0.5 block text-[13px] leading-snug text-muted">{m.hint}</span>
                              </span>
                              <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-white/25 transition group-hover/i:rotate-45 group-hover/i:text-lime" />
                            </SmartLink>
                          </li>
                        ))}
                      </ul>
                      <SmartLink href={n.href} className="mt-1 flex items-center justify-between rounded-[14px] border-t border-white/10 px-3.5 pb-2 pt-3 text-[14px] font-medium text-ink-2 transition-colors hover:text-lime">
                        {n.menu.all} <ArrowUpRight className="size-4" />
                      </SmartLink>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={cta.href} className={clsx("group hidden h-11 items-center gap-2 rounded-full pl-5 pr-4 text-[15px] font-medium transition sm:flex", "bg-white text-black hover:bg-white/85")}>
              {cta.label}
              <ArrowUpRight className={clsx("size-4 transition-transform duration-300 group-hover:rotate-45", "text-black")} />
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className={clsx("grid size-11 place-items-center rounded-[10px] border xl:hidden", light ? "border-ink/40" : "border-rule-strong")}
            >
              {open ? (
                <X className="size-5" />
              ) : (
                <span className="grid gap-[5px]">
                  <span className="block h-[2px] w-5 rounded-full bg-ink" />
                  <span className="block h-[2px] w-3.5 rounded-full bg-ink" />
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* mobile menu: drops down under the bar */}
      <div
        data-lenis-prevent
        className={clsx(
          "fixed inset-x-0 bottom-0 overflow-y-auto bg-paper transition-[clip-path] duration-700 ease-out-expo xl:hidden",
          scrolled ? "top-16" : "top-[76px]",
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div className="container-x py-6">
          <p className="label">What do you need?</p>
          <div className="mt-3 grid gap-1">
            {PILLARS.map((p, i) => (
              <SmartLink
                key={`${p.slug}-${open}`}
                href={p.href}
                onClick={() => setOpen(false)}
                style={open ? { animation: `pageIn .6s cubic-bezier(.16,1,.3,1) ${100 + i * 50}ms both` } : undefined}
                className="flex items-center gap-3 border-b border-rule py-2.5"
              >
                <Avatar who={p.person.who} mood={p.person.mood} body={p.person.body} size={48} tone={p.tone} />
                <span className="flex-1">
                  <span className="block text-[18px] font-medium leading-tight">{p.job}</span>
                  <span className="block text-[14px] text-muted">{p.name}</span>
                </span>
                <ArrowUpRight className="size-4 text-muted" />
              </SmartLink>
            ))}
          </div>
          <p className="label mt-6">Marketing services</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {MARKETING.map((o) => (
              <SmartLink key={o.slug} href={`/marketing/${o.slug}`} onClick={() => setOpen(false)} className="rounded-full border border-white/12 px-3.5 py-2 text-[14px] font-medium">
                {[o.wrap[0], o.name, o.wrap[1]].filter(Boolean).join(" ")}
              </SmartLink>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1">
            {[
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
            ].map((n) => (
              <SmartLink key={n.label} href={n.href} onClick={() => setOpen(false)} className="py-2 text-[17px] font-medium">
                {n.label}
              </SmartLink>
            ))}
          </div>
          <div className="mt-6 grid gap-3">
            <a href={cta.href} className="flex h-14 items-center justify-center gap-2 rounded-[10px] bg-ink text-[16px] font-medium text-black">
              {cta.label} <ArrowUpRight className="size-4 text-lime" />
            </a>
            <div className="grid grid-cols-2 gap-3">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[#25D366] text-[15px] font-medium text-white">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
              <a href={SITE.phoneHref} className="flex h-12 items-center justify-center gap-2 rounded-[10px] border border-rule-strong text-[15px] font-medium">
                <Phone className="size-4" /> Call
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
