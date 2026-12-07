import type { Body, Cast, Mood } from "@/components/ui/Character";

export const SITE = {
  name: "SME Market",
  /** Where this site lives. Override with NEXT_PUBLIC_SITE_URL for a staging copy. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.smemarket.ae").replace(/\/$/, ""),
  tagline: "Everything your SME needs, in one place.",
  description:
    "The one stop for UAE businesses: AI-powered marketing, business advisory, a marketplace of trusted providers and Grok Bot Academy. One place for the work of running an SME.",
  phone: "+971 52 452 9187",
  phoneHref: "tel:+971524529187",
  whatsapp: "971524529187",
  email: "admin@smemarket.ae",
  legal: "SME Market L.L.C-FZ",
  address: "Meydan Free Zone, Dubai, UAE",
  licence: "2654774.01",
};

/** Marketplace pages on this site (the API behind them lives in functions/ and server/). */
export const APP = {
  /** team only: not linked anywhere on the public site */
  login: "/login",
  admin: "/admin",
};

export const GROWTH = {
  url: "https://growth.smemarket.ae",
  assessment: "https://growth.smemarket.ae/assessment",
  pricing: "https://growth.smemarket.ae/pricing",
};
/** Grok Bot Academy bookings (still on the original booking site). */
export const TRAINING_URL = "https://operatorsroom.ai";

/** 1200×630 share card (public/og.png). */
export const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "SME Market: everything your SME needs, in one place" };

export function waLink(message = "Hi SMEmarket, I have a question.") {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailLink(subject = "Enquiry from smemarket.ae", body = "") {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
}

/** UAE Ministry of Economy and Tourism, Jan 2026 (as quoted on the current site). */
export const STATS = {
  source: "UAE Ministry of Economy and Tourism, Jan 2026",
  sourceUrl:
    "https://www.moet.gov.ae/en/-/%D8%A7%D9%84%D9%86%D8%B3%D8%AE%D8%A9-%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A%D8%A9-%D9%84%D9%84%D9%85%D9%84%D8%AA%D9%82%D9%89-%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A-%D9%84%D9%84%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%D8%B9-%D8%A7%D9%84%D8%B5%D8%BA%D9%8A%D8%B1%D8%A9-",
  items: [
    { value: "1.3M+", label: "SMEs in the UAE" },
    { value: "~95%", label: "of UAE companies" },
    { value: "63%", label: "of the UAE economy" },
    { value: "85%+", label: "of private-sector jobs" },
  ],
};

/** kept here (not imported from offers.ts) so the two files don't import each other */
const MARKETING_SLUGS = ["paid-ads", "seo-optimisation", "sdr-outreach", "social-media-management", "ai-content", "videography", "website-redesign"];

export type PillarIcon = "handshake" | "compass" | "search" | "trending" | "graduation" | "store";

export type Pillar = {
  slug: string;
  num: string;
  name: string;
  short: string;
  /** what the owner is trying to do, in their words */
  job: string;
  /** the outcome, in a few strong words: leads the service cards */
  promise: string;
  line: string;
  bullets: string[];
  href: string;
  external?: boolean;
  cta: string;
  partner?: string;
  icon: PillarIcon;
  tone: string;
  person: { who: Cast; mood: Mood; body: Body; role: string };
};

/** The five services, Marketing & Growth first: it leads everywhere (nav, cards, menus). */
export const PILLARS: Pillar[] = [
  {
    slug: "marketing",
    num: "01",
    name: "Marketing & Growth",
    short: "Marketing",
    job: "Bring in more customers",
    promise: "Automate your marketing with AI.",
    line: "Growth Studio is your own AI marketing platform: ads, Google search, sales outreach, social media and your website, run by AI agents from one dashboard. You approve what goes live.",
    bullets: ["Paid Ads, Search & SEO and Social Media", "AI Content, Video Production and Websites", "Sales Outreach to win B2B clients"],
    href: "/marketing",
    cta: "Grow my business",
    icon: "trending",
    tone: "bg-[#d4ff3f]/10",
    person: { who: "zara", mood: "excited", body: "PointingUp", role: "Your growth lead" },
  },
  {
    slug: "advisory",
    num: "02",
    name: "Advisory",
    short: "Advisory",
    job: "Make the big decisions with experts",
    promise: "Advice from people who have run SMEs.",
    line: "Strategy, cash flow, setup, expansion, and buying or selling a business. Tell us the decision you're facing; the first call is free.",
    bullets: ["Strategy, finance and growth plans", "Setup, structure and compliance guidance", "Buying or selling a business, through to the deal"],
    href: "/advisory",
    cta: "Talk to an advisor",
    icon: "handshake",
    tone: "bg-[#d4ff3f]/10",
    person: { who: "karim", mood: "explaining", body: "Paper", role: "Your advisor" },
  },
  {
    slug: "directory",
    num: "03",
    name: "Service Marketplace",
    short: "Marketplace",
    job: "Find a trusted provider",
    promise: "Find a trusted provider, fast.",
    line: "PRO, accounting, legal, fit-out, finance, IT and more. Pick a category, see the top 10 across the UAE, best rated first, and contact them directly for free.",
    bullets: ["Browse categories or type what you need", "The top 10 providers, best first", "Contact them directly, free"],
    href: "/marketplace",
    cta: "Find a provider",
    icon: "search",
    tone: "bg-[#d4ff3f]/10",
    person: { who: "james", mood: "happy", body: "Device", role: "Your finder" },
  },
  {
    slug: "training",
    num: "04",
    name: "Training & Upskilling",
    short: "Training",
    job: "Learn to run your business with AI agents",
    promise: "Integrate Grok into your business.",
    line: "Grok Bot Academy: hands-on sessions in Dubai on automating your business and generating more leads with AI agents, led by top industry experts. No tech skills needed.",
    bullets: ["Half-day, in-person sessions in Dubai", "Build AI agents on your own inbox, diary and pipeline", "For owners of 5 to 100-person firms"],
    href: "/training",
    cta: "See the next session",
    icon: "graduation",
    tone: "bg-[#d4ff3f]/10",
    person: { who: "faisal", mood: "excited", body: "Explaining", role: "Your host" },
  },
];

export const getPillar = (slug: string) => PILLARS.find((p) => p.slug === slug)!;


/**
 * The Service Marketplace, as horizontals (the kind of help) and their verticals (the exact job).
 * `q` is what a vertical searches for; it reads as plain English so both Google and OpenStreetMap match it.
 */
export type DirectoryGroup = { slug: string; name: string; hint: string; items: { label: string; q: string }[] };
export const DIRECTORY_GROUPS: DirectoryGroup[] = [
  {
    slug: "pro",
    name: "PRO & government",
    hint: "Visas, licences, Emirates ID",
    items: [
      { label: "Visa processing", q: "PRO services visa processing" },
      { label: "Company setup", q: "business setup consultants" },
      { label: "Licence renewal", q: "PRO services trade licence renewal" },
      { label: "Document attestation", q: "document attestation services" },
      { label: "Golden visa", q: "golden visa services" },
    ],
  },
  {
    slug: "accounting",
    name: "Accounting & tax",
    hint: "Books, VAT, corporate tax",
    items: [
      { label: "Bookkeeping", q: "bookkeeping services" },
      { label: "VAT registration & filing", q: "accountant VAT registration" },
      { label: "Corporate tax", q: "corporate tax consultants" },
      { label: "Audit", q: "audit firm" },
      { label: "Payroll", q: "payroll services" },
    ],
  },
  {
    slug: "marketing",
    name: "Marketing & creative",
    hint: "Branding, design, print",
    items: [
      { label: "Branding & design", q: "branding agency" },
      { label: "Photography & video", q: "video production company" },
      { label: "Printing & signage", q: "printing and signage" },
      { label: "Web design", q: "web design company" },
      { label: "Events", q: "event management company" },
    ],
  },
  {
    slug: "legal",
    name: "Legal",
    hint: "Contracts, disputes, trademarks",
    items: [
      { label: "Business lawyer", q: "corporate lawyer" },
      { label: "Contracts", q: "contract lawyer" },
      { label: "Trademarks", q: "trademark registration lawyer" },
      { label: "Employment law", q: "labour law lawyer" },
      { label: "Debt recovery", q: "debt collection agency" },
    ],
  },
  {
    slug: "fitout",
    name: "Fit-out & maintenance",
    hint: "Offices, shops, AC, repairs",
    items: [
      { label: "Office fit-out", q: "office fit out company" },
      { label: "Shop & restaurant fit-out", q: "restaurant fit out company" },
      { label: "AC maintenance", q: "AC maintenance company" },
      { label: "Cleaning", q: "commercial cleaning company" },
      { label: "Electrical & plumbing", q: "building maintenance company" },
    ],
  },
  {
    slug: "finance",
    name: "Financing & banking",
    hint: "Loans, accounts, insurance",
    items: [
      { label: "SME loans", q: "SME business loan" },
      { label: "Business bank account", q: "business bank account" },
      { label: "Trade finance", q: "trade finance" },
      { label: "Business insurance", q: "business insurance broker" },
      { label: "POS & payments", q: "POS system provider" },
    ],
  },
  {
    slug: "it",
    name: "IT & software",
    hint: "Support, networks, security",
    items: [
      { label: "IT support", q: "IT support company" },
      { label: "CCTV & networks", q: "CCTV installation company" },
      { label: "Cybersecurity", q: "cybersecurity company" },
      { label: "Software & apps", q: "software development company" },
      { label: "ERP & accounting software", q: "ERP software provider" },
    ],
  },
  {
    slug: "people",
    name: "HR & staffing",
    hint: "Hiring, staff, training",
    items: [
      { label: "Recruitment", q: "recruitment agency" },
      { label: "Manpower supply", q: "manpower supply company" },
      { label: "HR consulting", q: "HR consultancy" },
      { label: "Staff training", q: "corporate training company" },
    ],
  },
  {
    slug: "logistics",
    name: "Logistics",
    hint: "Shipping, couriers, storage",
    items: [
      { label: "Freight forwarding", q: "freight forwarding company" },
      { label: "Couriers", q: "courier company" },
      { label: "Warehousing", q: "warehouse storage" },
      { label: "Customs clearance", q: "customs clearance agent" },
    ],
  },
];
/** for the provider sign-up form */
export const DIRECTORY_CATEGORIES = DIRECTORY_GROUPS.map((g) => g.name);
export const EMIRATES = ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain"];

/** Our own sites (this one, the app, Growth Studio) open in the same tab; anything else opens a new one. */
export const isOwnSite = (href: string) => /^https:\/\/([a-z0-9-]+\.)?smemarket\.ae(\/|$)/.test(href);
export const linkProps = (href: string) =>
  href.startsWith("http") && !isOwnSite(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

/** Pages this site renders. Any other path on the same domain belongs to the app, so it gets a normal page load. */
export const SITE_ROUTES = ["/", "/marketing", ...MARKETING_SLUGS.map((s) => `/marketing/${s}`), "/advisory", "/marketplace", "/training", "/about", "/contact", "/privacy", "/login", "/admin"];
