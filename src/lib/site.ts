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
  listings: "/listings",
  listing: (id: string) => `/listing?id=${encodeURIComponent(id)}`,
  sell: "/sell",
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
    line: "AI-powered ads, search, social, content and sales outreach automation that bring in customers, run from one dashboard.",
    bullets: ["AI Ad Engine, AI Search & SEO and Autopilot Social", "AI Content Studio, Brand Film Studio and Conversion Websites", "Sales Outreach Automation that books meetings"],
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
    line: "Business advice from people who have run SMEs: strategy, finance, growth, structure, and buying or selling a business.",
    bullets: ["Strategy, finance and growth plans", "Setup, structure and compliance guidance", "Buy or sell a business, with every listing checked"],
    href: "/advisory",
    cta: "Talk to an advisor",
    icon: "handshake",
    tone: "bg-[#8cf26e]/10",
    person: { who: "karim", mood: "explaining", body: "Paper", role: "Your advisor" },
  },
  {
    slug: "directory",
    num: "03",
    name: "Service Marketplace",
    short: "Marketplace",
    job: "Find a trusted provider",
    line: "Find trusted providers by category: PRO, accounting, legal, fit-out, finance, IT and more, anywhere in the UAE.",
    bullets: ["Browse categories or type what you need", "The top 10 providers, best first", "Contact them directly, free"],
    href: "/marketplace",
    cta: "Find a provider",
    icon: "search",
    tone: "bg-[#3fe0a5]/10",
    person: { who: "james", mood: "happy", body: "Device", role: "Your finder" },
  },
  {
    slug: "training",
    num: "04",
    name: "Training & Upskilling",
    short: "Training",
    job: "Learn to run your business with AI agents",
    line: "Grok Bot Academy: hands-on sessions in Dubai where owners learn to improve their business with AI agents. No tech skills needed.",
    bullets: ["Half-day, in-person sessions in Dubai", "Build AI agents on your own inbox, diary and pipeline", "For owners of 5 to 100-person firms"],
    href: "/training",
    cta: "See the next session",
    icon: "graduation",
    tone: "bg-[#b9f2c9]/10",
    person: { who: "faisal", mood: "excited", body: "Explaining", role: "Your host" },
  },
];

export const getPillar = (slug: string) => PILLARS.find((p) => p.slug === slug)!;

/** How a deal stays safe (from the current site, word for word in substance). */
export const TRUST = [
  { t: "Every listing is reviewed by us", d: "A listing is checked before it goes up. Sending us a form does not publish one." },
  { t: "Ask us about any listing", d: "No account and no paperwork to browse. Message us about a business and a person replies within one business day." },
  { t: "One team handles every enquiry", d: "Buyers ask us, not the seller. We answer their questions and only bring serious buyers forward." },
  { t: "Your business name kept private", d: "Listings show the industry, area and figures. We share the name only with buyers we have spoken to." },
];

export const FEES = [
  { k: "Listing", v: "Free", d: "Listing is free. If it doesn't sell, you don't pay anything." },
  { k: "Success fee", v: "5%", d: "5% of the final sale price, only when your business sells." },
  { k: "When", v: "At the SPA", d: "Payable on signing the Sale & Purchase Agreement. Once the SPA is signed, our work is done." },
];

export const INDUSTRIES = ["Food & beverage", "Retail", "Beauty & grooming", "Health & fitness", "Education", "Services", "E-commerce", "Manufacturing", "Logistics", "Technology", "Hospitality", "Other"];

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

export const FAQ = [
  { q: "What is SMEmarket?", a: "A one-stop shop for running an SME in the UAE: AI-powered marketing that brings in customers, business advisory, a marketplace of trusted service providers, and Grok Bot Academy for learning to work with AI agents." },
  { q: "Do I need an account?", a: "No. Browse every listing freely, ask us about any of them, and list your own business with a short form." },
  { q: "How much does it cost to list my business?", a: "Listing is free. We charge a 5% success fee on the final sale price, payable only when the Sale & Purchase Agreement is signed. If it doesn't sell, you pay nothing." },
  { q: "Who can see my listing's details?", a: "Everyone sees the industry, area and figures. Your business name and anything else you share stay with our team until we've spoken to a serious buyer." },
  { q: "Are the figures on listings checked?", a: "We review every listing before it goes up. Price, sales and profit stay claims until a bank statement, VAT return or the books back them up." },
  { q: "How do I start a marketing service?", a: "Open any service on our Marketing page and sign up on the Growth Studio dashboard. You pick services there and watch results live." },
  { q: "Is the Service Marketplace a recommendation?", a: "Results marked Suggested by SMEmarket are businesses we know. The rest come from public listings: a starting point, so always check a provider yourself." },
];

/** Our own sites (this one, the app, Growth Studio) open in the same tab; anything else opens a new one. */
export const isOwnSite = (href: string) => /^https:\/\/([a-z0-9-]+\.)?smemarket\.ae(\/|$)/.test(href);
export const linkProps = (href: string) =>
  href.startsWith("http") && !isOwnSite(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

/** Pages this site renders. Any other path on the same domain belongs to the app, so it gets a normal page load. */
export const SITE_ROUTES = ["/", "/marketing", ...MARKETING_SLUGS.map((s) => `/marketing/${s}`), "/advisory", "/marketplace", "/training", "/about", "/contact", "/privacy", "/listings", "/listing", "/sell", "/login", "/admin"];
