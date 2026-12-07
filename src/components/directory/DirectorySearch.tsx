"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowUpRight, Clock, ExternalLink, Loader2, Mail, MapPin, Phone, Search, Star } from "lucide-react";
import { api } from "@/lib/api";
import Dropdown from "@/components/ui/Dropdown";
import { DIRECTORY_GROUPS, EMIRATES, waLink } from "@/lib/site";
import { GROUP_ICON } from "./CategoryGrid";

/** how many results we show: suggested providers first, then the best public listings */
const TOP = 10;

type Place = {
  id: string;
  name: string;
  category: string;
  address: string | null;
  phone: string | null;
  website: string | null;
  email: string | null;
  hours: string | null;
  rating: number | null;
  reviews: number | null;
  maps: string;
};
type Result = { q: string; area: string; source: "google" | "osm"; places: Place[] };
/** a provider on our own list, approved by the team */
type Provider = { id: string; company: string; category: string; area: string | null; website: string | null; phone: string | null; email: string | null; description: string | null };
const asPlace = (p: Provider): Place => ({
  id: `sm-${p.id}`,
  name: p.company,
  category: p.category,
  address: [p.description, p.area].filter(Boolean).join(" · ") || null,
  phone: p.phone,
  website: p.website,
  email: p.email,
  hours: null,
  rating: null,
  reviews: null,
  maps: `https://www.google.com/maps/search/${encodeURIComponent(`${p.company} ${p.area ?? "UAE"}`)}`,
});

const host = (u: string) => {
  try {
    return new URL(/^https?:\/\//.test(u) ? u : `https://${u}`).hostname.replace(/^www\./, "");
  } catch {
    return u;
  }
};
const mapsSearch = (q: string, area: string) => `https://www.google.com/maps/search/${encodeURIComponent(`${q} ${area === "UAE" ? "UAE" : `${area} UAE`}`)}`;

/** Plain-English search: businesses we suggest first, then public business listings, right under the box. */
export default function DirectorySearch() {
  const [q, setQ] = useState("");
  const [area, setArea] = useState("Dubai");
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<Result | null>(null);
  const [ours, setOurs] = useState<Place[]>([]);
  const [err, setErr] = useState("");
  const [group, setGroup] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const areaRef = useRef(area);
  areaRef.current = area;

  const search = async (term: string, where = areaRef.current) => {
    if (term.trim().length < 2) return input.current?.focus();
    setBusy(true);
    setErr("");
    // businesses we suggest come first; public listings fill in the rest
    api<{ providers: Provider[] }>(`providers?q=${encodeURIComponent(`${term} ${where === "UAE" ? "" : where}`.trim())}`)
      .then((d) => setOurs(d.providers.map(asPlace)))
      .catch(() => setOurs([]));
    try {
      setRes(await api<Result>(`directory/search?q=${encodeURIComponent(term)}&area=${encodeURIComponent(where)}`));
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  // a category tile elsewhere on the page can start a search
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ label: string; q: string }>).detail;
      setQ(d.label);
      search(d.q);
    };
    window.addEventListener("smem:dir-search", on);
    return () => window.removeEventListener("smem:dir-search", on);
  }, []);

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          search(q);
        }}
        className="flex flex-col gap-2 rounded-[22px] bg-card p-2 shadow-[0_30px_60px_-40px_rgba(21,19,15,.6)] ring-1 ring-rule transition-shadow focus-within:ring-2 focus-within:ring-ink sm:flex-row sm:items-center"
      >
        <label htmlFor="dir-q" className="sr-only">
          What do you need help with?
        </label>
        <span className="flex flex-1 items-center gap-3 pl-3">
          <Search className="size-5 shrink-0 text-muted" />
          <input
            ref={input}
            id="dir-q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            maxLength={120}
            autoComplete="off"
            enterKeyHint="search"
            placeholder="Accountant for VAT registration"
            className="h-12 w-full min-w-0 bg-transparent text-[17px] outline-none placeholder:text-faint focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
        </span>
        <span className="flex gap-2">
          <Dropdown
            label="Area"
            value={area}
            icon={<MapPin className="size-4" />}
            options={[...EMIRATES.map((e) => ({ value: e, label: e })), { value: "UAE", label: "All of the UAE" }]}
            onChange={(v) => {
              setArea(v);
              if (res) search(res.q, v);
            }}
            className="flex-1 sm:w-[190px] sm:flex-none"
          />
          <button type="submit" disabled={busy} className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-[16px] bg-ink px-5 text-[16px] font-medium text-black transition hover:bg-ink-2 disabled:opacity-70 sm:px-6">
            {busy ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4 sm:hidden" />}
            <span className="hidden sm:inline">{busy ? "Searching" : "Search"}</span>
          </button>
        </span>
      </form>

      {!res && !busy && (
        <div className="mt-6">
          <p className="text-[14px] font-medium text-muted">Or browse by category</p>
          {/* horizontals: tap one to open its verticals underneath */}
          <div className="mt-3 flex flex-wrap gap-2">
            {DIRECTORY_GROUPS.map((g) => {
              const Icon = GROUP_ICON[g.slug];
              const on = group === g.slug;
              return (
                <button
                  key={g.slug}
                  type="button"
                  aria-expanded={on}
                  onClick={() => setGroup(on ? null : g.slug)}
                  className={clsx(
                    "flex items-center gap-2 rounded-full border px-3.5 py-2 text-[14px] font-medium transition",
                    on ? "border-lime bg-lime text-black" : "border-rule-strong hover:border-lime/60 hover:text-lime",
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.75} /> {g.name}
                </button>
              );
            })}
          </div>
          {group && (
            <div key={group} className="mt-3 animate-[pageIn_.45s_cubic-bezier(.16,1,.3,1)_both] rounded-[18px] border border-lime/20 bg-lime/[0.04] p-3">
              <div className="flex flex-wrap gap-2">
                {DIRECTORY_GROUPS.find((g) => g.slug === group)!.items.map((v) => (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => {
                      setQ(v.label);
                      search(v.q);
                    }}
                    className="group flex items-center gap-1.5 rounded-full bg-card px-3.5 py-2 text-[14px] ring-1 ring-rule transition hover:ring-lime"
                  >
                    {v.label} <ArrowUpRight className="size-3.5 text-lime transition-transform group-hover:rotate-45" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {err && (
        <p className="mt-4 text-[15px] text-stamp" role="alert">
          {err}
        </p>
      )}

      {busy && !res && (
        <div data-dir-results>
          <Skeletons />
        </div>
      )}

      {res && (() => {
        const pub = res.places.slice(0, Math.max(0, TOP - ours.length));
        const shown = Math.min(TOP, ours.length + pub.length);
        return (
        <div data-dir-results className={clsx("mt-6 transition-opacity", busy && "opacity-50")} aria-live="polite">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="text-[15px] text-muted">
              {shown ? (
                <>
                  Top <span className="font-medium text-ink">{shown}</span> for “{q || res.q}” in {res.area === "UAE" ? "the UAE" : res.area}, best first
                </>
              ) : (
                <>Nothing in public listings for “{res.q}” in {res.area === "UAE" ? "the UAE" : res.area} yet.</>
              )}
            </p>
            <button onClick={() => (setRes(null), setOurs([]), setQ(""), input.current?.focus())} className="text-[14px] font-medium underline underline-offset-4">
              New search
            </button>
          </div>

          {ours.length > 0 && (
            <div className="mt-4 rounded-[24px] bg-[#d4ff3f]/10 p-3 md:p-4">
              <p className="flex items-center gap-2 px-1 pb-3 text-[14px] font-medium">
                <span className="rounded-full bg-ink px-2.5 py-0.5 text-[12px] text-lime">Suggested by SMEmarket</span>
                Businesses we know and recommend
              </p>
              <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {ours.slice(0, TOP).map((p, i) => (
                  <PlaceCard key={p.id} p={p} i={i} />
                ))}
              </ul>
            </div>
          )}

          {pub.length > 0 && (
            <ul className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {pub.map((p, i) => (
                <PlaceCard key={p.id} p={p} i={ours.length + i} />
              ))}
            </ul>
          )}

          <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-paper-2 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[15px] text-ink-2">{shown ? "Want more options?" : "Try fewer words or another area, or look wider:"}</p>
            <div className="flex flex-wrap gap-2 text-[14px] font-medium">
              <a href={mapsSearch(res.q, res.area)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full bg-card px-3.5 py-2 ring-1 ring-rule-strong transition hover:ring-ink">
                <MapPin className="size-3.5" /> Search Google Maps
              </a>
              <a href={waLink(`Hi SMEmarket, I'm looking for: ${res.q} (${res.area})`)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-black transition hover:bg-ink-2">
                Ask us to find one <ArrowUpRight className="size-3.5 text-lime" />
              </a>
            </div>
          </div>
          <p className="mt-3 text-[12px] text-faint">
            Public business data {res.source === "google" ? "from Google" : "© OpenStreetMap contributors"}. Not a recommendation: check a provider yourself before you hire them.
          </p>
        </div>
        );
      })()}
    </div>
  );
}

function PlaceCard({ p, i }: { p: Place; i: number }) {
  const btn = "flex items-center gap-1.5 rounded-full border border-rule-strong px-3 py-1.5 transition hover:border-ink hover:bg-ink hover:text-paper";
  return (
    <li style={{ animation: `pageIn .55s cubic-bezier(.16,1,.3,1) ${Math.min(i, 10) * 45}ms both` }} className="group flex gap-4 rounded-[20px] bg-card p-4 ring-1 ring-rule transition hover:shadow-[0_20px_40px_-30px_rgba(21,19,15,.5)] hover:ring-ink/25 md:p-5">
      <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-2xl bg-lime/10 text-[17px] font-medium tabular-nums text-lime ring-1 ring-lime/25 transition-transform duration-300 group-hover:-rotate-6">
        {i + 1}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[17px] font-medium leading-snug">{p.name}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted">
          <span className="rounded-full bg-paper-2 px-2 py-0.5 font-medium text-ink-2">{p.category}</span>
          {p.rating != null && (
            <span className="flex items-center gap-1">
              <Star className="size-3.5 fill-lime text-lime" /> {p.rating.toFixed(1)}
              {p.reviews != null && <span>({p.reviews.toLocaleString()})</span>}
            </span>
          )}
          {p.website && <span className="truncate">{host(p.website)}</span>}
        </p>
        {p.address && (
          <p className="mt-2 flex gap-1.5 text-[14px] text-ink-2">
            <MapPin className="mt-0.5 size-3.5 shrink-0 text-muted" /> <span className="min-w-0">{p.address}</span>
          </p>
        )}
        {p.hours && (
          <p className="mt-1 flex gap-1.5 text-[13px] text-muted">
            <Clock className="mt-0.5 size-3.5 shrink-0" /> <span className="min-w-0 truncate">{p.hours}</span>
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-2 text-[13px] font-medium">
          {p.phone && (
            <a href={`tel:${p.phone.replace(/[^\d+]/g, "")}`} className={btn}>
              <Phone className="size-3.5" /> {p.phone}
            </a>
          )}
          {p.website && (
            <a href={/^https?:\/\//.test(p.website) ? p.website : `https://${p.website}`} target="_blank" rel="noopener noreferrer nofollow" className={btn}>
              <ExternalLink className="size-3.5" /> Website
            </a>
          )}
          {p.email && (
            <a href={`mailto:${p.email}`} className={btn}>
              <Mail className="size-3.5" /> Email
            </a>
          )}
          <a href={p.maps} target="_blank" rel="noopener noreferrer" className={btn}>
            <MapPin className="size-3.5" /> Map
          </a>
        </div>
      </div>
    </li>
  );
}

function Skeletons() {
  return (
    <div className="mt-6" aria-hidden>
      <p className="flex items-center gap-2 text-[15px] text-muted">
        <Loader2 className="size-4 animate-spin" /> Looking through public listings…
      </p>
      <ul className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <li key={i} className="flex gap-4 rounded-[20px] bg-card p-5 ring-1 ring-rule">
            <span className="size-12 shrink-0 animate-pulse rounded-2xl bg-paper-2" />
            <span className="flex-1">
              <span className="block h-5 w-2/3 animate-pulse rounded bg-paper-2" />
              <span className="mt-2 block h-4 w-1/3 animate-pulse rounded bg-paper-2" />
              <span className="mt-4 block h-7 w-1/2 animate-pulse rounded-full bg-paper-2" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
