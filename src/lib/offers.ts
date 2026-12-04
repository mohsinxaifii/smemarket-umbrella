import { GROWTH } from "./site";

/**
 * What sits inside each service.
 * Marketing: the six services already on growth.smemarket.ae link to their page there;
 * the new ones (videography, AI video & content) are handled here with a form.
 */

export type Offer = {
  slug: string;
  name: string;
  /** one line: what it gets you */
  line: string;
  bullets: string[];
  img: string;
  /** set when the service has its own page on the Growth Studio site */
  href?: string;
  price?: string;
  tag?: string;
};

const growth = (slug: string) => `${GROWTH.url}/services/${slug}`;

export const MARKETING: Offer[] = [
  {
    slug: "paid-ads",
    name: "Paid ads",
    line: "Google, Meta and TikTok ads that bring in enquiries, not just clicks.",
    bullets: ["Campaigns set up and managed for you", "Creative tested every week", "Cost per enquiry on your dashboard"],
    img: "/images/shop-counter.jpg",
    href: growth("paid-ads"),
    price: "AED 4,000 / month",
  },
  {
    slug: "seo-optimisation",
    name: "SEO",
    line: "Get found on Google, in AI answers like ChatGPT, and on Google Maps.",
    bullets: ["Keyword research and on-page fixes", "Google Business Profile kept up to date", "Content that answers what customers search"],
    img: "/images/whiteboard.jpg",
    href: growth("seo-optimisation"),
    price: "AED 2,500 / month",
  },
  {
    slug: "website-redesign",
    name: "Website",
    line: "A clear, fast website that turns visitors into enquiries. Built search-ready, yours to keep.",
    bullets: ["Designed and built for your business", "Mobile-first and fast", "Enquiry forms connected from day one"],
    img: "/images/desk-docs.jpg",
    href: growth("website-redesign"),
    price: "AED 5,000 one-time",
  },
  {
    slug: "videography",
    name: "Videography",
    line: "Real footage of your business: your space, your team, your product, shot and edited for social and ads.",
    bullets: ["Shoot days at your location", "Reels, ads and website videos from one shoot", "Edited, captioned and ready to post"],
    img: "/images/restaurant-plate.jpg",
  },
  {
    slug: "ai-content",
    name: "AI video & content",
    line: "AI-made videos, product shots and posts in your brand, so you always have something fresh to publish.",
    bullets: ["Short videos and product visuals made with AI", "Captions and posts in English and Arabic", "Checked by our team before anything goes out"],
    img: "/images/laptop-charts.jpg",
  },
  {
    slug: "social-media-management",
    name: "Social media management",
    line: "A profile that looks alive: planned, posted and answered for you every week.",
    bullets: ["Monthly content plan", "Posts, stories and reels", "Comments and DMs answered"],
    img: "/images/salon.jpg",
    href: growth("social-media-management"),
    price: "AED 3,000 / month",
  },
  {
    slug: "sdr-outreach",
    name: "Sales outreach",
    line: "We find the right companies and start conversations, so you get meetings, not lists.",
    bullets: ["Target list built for your market", "Email and LinkedIn outreach", "Meetings booked into your calendar"],
    img: "/images/team-meeting.jpg",
    href: growth("sdr-outreach"),
    price: "AED 3,000 / month",
  },
  {
    slug: "enquiry-desk",
    name: "Enquiry desk",
    line: "Every WhatsApp, email and form enquiry answered fast, in your name, day and night.",
    bullets: ["WhatsApp, email and web forms in one place", "Replies in your tone, with your prices", "Hot leads handed to you right away"],
    img: "/images/cafe-owners.jpg",
    href: growth("enquiry-desk"),
    price: "AED 2,500 / month",
  },
];

export type Package = { name: string; cat: string; line: string; includes: string[] };

/** Service Marketplace: fixed-price packages from vetted partners, coordinated by us. */
export const PACKAGE_CATS = ["Company setup & PRO", "Accounting & tax", "Legal", "HR & payroll", "IT & setup"] as const;

export const PACKAGES: Package[] = [
  { cat: "Company setup & PRO", name: "Trade licence setup", line: "Mainland or free zone, from choosing the activity to the licence in your hand.", includes: ["Activity and jurisdiction advice", "Name reservation and approvals", "Licence issued"] },
  { cat: "Company setup & PRO", name: "Visa processing", line: "Investor, partner and employee visas, handled end to end.", includes: ["Entry permit and status change", "Medical and Emirates ID booking", "Visa stamping"] },
  { cat: "Company setup & PRO", name: "Licence renewal", line: "Renewed on time, every year, without the paperwork chase.", includes: ["Reminder before it's due", "Documents prepared", "Renewal filed"] },
  { cat: "Accounting & tax", name: "Monthly bookkeeping", line: "Your books kept up to date every month, ready for VAT and year-end.", includes: ["Bank and sales reconciled", "Monthly profit and loss", "A named accountant"] },
  { cat: "Accounting & tax", name: "VAT registration & filing", line: "Registered with the FTA and every return filed on time.", includes: ["FTA registration", "Quarterly VAT returns", "Reminders before deadlines"] },
  { cat: "Accounting & tax", name: "Corporate tax", line: "Registration and your annual corporate tax return, done right.", includes: ["Corporate tax registration", "Annual return prepared and filed", "Small business relief checked"] },
  { cat: "Legal", name: "Contracts & agreements", line: "Partner, supplier and customer agreements drafted or reviewed.", includes: ["Drafting or review", "Plain-English summary", "One round of changes"] },
  { cat: "Legal", name: "Trademark registration", line: "Protect your name and logo in the UAE.", includes: ["Availability search", "Application filed", "Follow-up to registration"] },
  { cat: "HR & payroll", name: "WPS payroll", line: "Salaries paid through WPS every month, on time.", includes: ["WPS setup", "Monthly payroll run", "Payslips for your team"] },
  { cat: "HR & payroll", name: "Contracts & HR policies", line: "Employment contracts and a simple handbook that follow UAE labour law.", includes: ["Offer letter and contract templates", "Leave and conduct policies", "Gratuity calculator"] },
  { cat: "IT & setup", name: "Business email & domain", line: "Your own domain and professional email, set up and secured.", includes: ["Domain registered", "Google Workspace or Microsoft 365", "Devices connected"] },
  { cat: "IT & setup", name: "POS & payments", line: "A point-of-sale and card payments set up for your shop or café.", includes: ["POS chosen for your business", "Card terminal and payment links", "Staff shown how to use it"] },
];

/** The next live session (from operatorsroom.ai, run by SME Market). After `ends` the Training page says a new date is coming. */
export const NEXT_EVENT = {
  name: "Operators Room",
  tag: "AI bootcamp for operators",
  line: "Two half-day sessions in Dubai. No tech skills needed.",
  who: "For owners of 5 to 100-person firms.",
  date: "Saturday 5 December 2026",
  starts: "2026-12-05T09:00:00+04:00",
  ends: "2026-12-05T18:00:00+04:00",
  venue: "Dubai Founders HQ, Mezzanine floor, 25hours Hotel One Central, next to Dubai World Trade Centre",
  map: "https://www.google.com/maps/search/?api=1&query=Dubai%20Founders%20HQ%20Campus",
  price: "AED 1,995 per seat, per session",
  refund: "Full refund if it isn't worth it",
  url: "https://operatorsroom.ai/",
  sessions: [
    {
      t: "Grok session",
      time: "9am – 1pm",
      best: "New to AI, or want a quick, simple setup",
      bring: "Laptop and a SuperGrok subscription",
      agenda: [
        ["9:00", "Get set up, safely"],
        ["9:30", "Put Grok Bot to work on your own work"],
        ["12:00", "Open hour: ask anything, fix anything"],
      ],
    },
    {
      t: "Claude session",
      time: "1:30pm – 5:30pm",
      best: "Already comfortable with AI and want to go deeper",
      bring: "Laptop and a Claude Pro subscription",
      agenda: [
        ["1:30", "Get set up, safely"],
        ["2:00", "Put Claude to work on your own work"],
        ["4:30", "Open hour: ask anything, fix anything"],
      ],
    },
  ],
  builds: ["A chief of staff: your ranked priorities and risks each day", "An enquiry desk: drafts replies, you send", "A sales scout: finds customers and partners"],
  speakers: [
    { n: "Ahmed Bin Amir", r: "Program lead · SME owner and consulting partner" },
    { n: "Amin Kateb", r: "Guest speaker · Head of AI, CrayonLabs" },
    { n: "Romain Assunção", r: "Guest speaker · Managing Partner, Antler MENAP" },
    { n: "Mo Ghahroudi", r: "CEO, CrayonLabs" },
  ],
};
