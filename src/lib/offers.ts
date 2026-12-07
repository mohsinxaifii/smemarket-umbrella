import { GROWTH } from "./site";

/**
 * The marketing services. Each has its own page here (/marketing/<slug>).
 * The five that Growth Studio runs send people to sign up on the Studio dashboard;
 * videography and AI content are made to order, so they go to the quote form.
 */

export type Offer = {
  slug: string;
  /** the presented name */
  name: string;
  /** dim words around the name in the services list, e.g. ["AI-run", ""] */
  wrap: [string, string];
  /** the plain words for it, shown under the name so nobody has to guess */
  plain: string;
  /** one line: what it gets you */
  line: string;
  bullets: string[];
  img: string;
  /** the Growth Studio slug when the Studio dashboard runs this service */
  studio?: string;
  kpi: string;
  /** three short steps, shown as a flow: what the AI does, what you do, what you get */
  flow: [string, string, string];
  deliverables: { t: string; d: string }[];
  dashboard: string[];
  faq: { q: string; a: string }[];
  tag?: string;
};

/** Sign-up on the Growth Studio dashboard, with the service already ticked. */
export const studioSignup = (slug?: string) => `${GROWTH.url}/studio/signup/${slug ? `?services=${encodeURIComponent(slug)}` : ""}`;

export const MARKETING: Offer[] = [
  {
    slug: "paid-ads",
    name: "Paid Ads",
    wrap: ["AI-run", ""],
    plain: "On Meta, TikTok, Google, LinkedIn, Reddit and X",
    line: "Ads that bring in enquiries, not just clicks. AI writes, designs and sizes the ads; you approve and they run from your own accounts.",
    bullets: ["Video, reels and statics made every month", "Campaigns set up and run on Meta, TikTok, Google, LinkedIn, Reddit and X", "Budget steered by cost per enquiry"],
    img: "/images/ad-engine.jpg",
    studio: "paid-ads",
    kpi: "Cost per enquiry",
    flow: ["AI writes and designs 20 ads from your business", "You pick the ones you like and set a budget", "They run on your accounts, steered toward enquiries"],
    deliverables: [
      { t: "Monthly creative drop", d: "Video, reels and statics built for each platform, refreshed every month." },
      { t: "Campaign setup", d: "Pixel, conversions and audiences set up properly on each platform you advertise on." },
      { t: "Daily optimisation", d: "Budget moves toward what brings enquiries. Weak ads are paused fast." },
      { t: "Cost-per-enquiry reporting", d: "One number that tells you what each lead costs, by channel." },
    ],
    dashboard: ["Cost per enquiry", "Enquiries by channel", "Spend vs budget", "Top creative"],
    faq: [
      { q: "How much do I need to spend on ads?", a: "It depends on your area and what you sell. Growth Studio suggests a starting budget when you sign up, and you pay the ad spend straight to Meta, TikTok or Google, never to us." },
      { q: "I don't have any good photos or videos. Is that a problem?", a: "No. Growth Studio makes the image and video ads from your brand and products, and you pick the ones you like before anything runs." },
      { q: "Where should my ads go: Instagram, TikTok or Google?", a: "Wherever your customers already are. For most UAE SMEs that's Instagram and Google; TikTok works well if you sell to younger shoppers." },
      { q: "Can I pause it if things get busy?", a: "Yes. It runs from your own ad accounts, so you can pause, change the budget or stop at any time." },
    ],
  },
  {
    slug: "seo-optimisation",
    name: "Search & SEO",
    wrap: ["", "Engine"],
    plain: "Google, Google Maps and AI answers",
    line: "Get found on Google, on Google Maps, and in AI answers like ChatGPT and Perplexity.",
    bullets: ["Keyword research and on-page fixes", "Google Business Profile kept alive", "Pages that AI answers can quote"],
    img: "/images/search-seo.jpg",
    studio: "seo-optimisation",
    kpi: "Search visits and AI mentions",
    flow: ["AI finds what your customers search for", "You approve the fixes and new pages", "You show up on Google, Maps and AI answers"],
    deliverables: [
      { t: "Keyword map", d: "The searches your customers actually type, ranked by intent." },
      { t: "On-page fixes", d: "Titles, headings, speed, schema and internal links fixed on the pages that matter." },
      { t: "Google Business Profile", d: "Completed, verified and posted to weekly. Reviews answered." },
      { t: "Citable pages", d: "Service and FAQ pages written so search engines and AI answers can quote you." },
    ],
    dashboard: ["Search visits", "Keywords in top 10", "AI answer mentions", "Google profile actions"],
    faq: [
      { q: "How soon will people find me on Google?", a: "Changes to your Google Business Profile often show within weeks. Ranking higher in search takes a few months, and you'll see it move on your dashboard each month." },
      { q: "What does 'AI mentions' mean?", a: "More people now ask ChatGPT or Perplexity things like 'best café in JLT'. We check whether your business comes up for the questions that matter to you, and track it month by month." },
      { q: "Do I need a new website first?", a: "No. It works on the site you already have. If the site itself is what's holding you back, we'll tell you straight." },
    ],
  },
  {
    slug: "sdr-outreach",
    name: "Sales Outreach",
    wrap: ["Automated", ""],
    plain: "AI-written B2B outreach",
    line: "AI finds the right companies and starts personal conversations, so you get meetings, not lists.",
    bullets: ["A named list of likely customers every month", "Personal outreach by email, LinkedIn and WhatsApp", "Interested replies booked into your calendar"],
    img: "/images/outreach-team.jpg",
    studio: "sdr-outreach",
    kpi: "Qualified replies per month",
    flow: ["AI finds businesses that fit your ideal client", "You approve the messages before they send", "Interested replies land in your inbox"],
    deliverables: [
      { t: "Named prospect list", d: "Businesses and decision-makers that match your ideal customer, refreshed monthly." },
      { t: "Personal sequences", d: "Messages written for each prospect across email, LinkedIn and WhatsApp." },
      { t: "Reply handling", d: "Interested replies qualified, then booked in or handed straight to you." },
      { t: "Pipeline view", d: "Every prospect, message and reply on your dashboard." },
    ],
    dashboard: ["Qualified replies", "Meetings booked", "Prospects contacted", "Reply rate"],
    faq: [
      { q: "Will my messages sound like a robot wrote them?", a: "No. Each one is written for the person receiving it, in your voice, and you approve the messages before any of them are sent." },
      { q: "Does this suit my business?", a: "It works best if you sell to other businesses or high-value clients: contractors, consultants, suppliers, or clinics working with companies." },
      { q: "What counts as a good reply?", a: "Someone who fits the customer you described and wants to talk. You set what that means before anything goes out." },
    ],
  },
  {
    slug: "social-media-management",
    name: "Social Media",
    wrap: ["", "Autopilot"],
    plain: "Instagram, TikTok, Facebook and LinkedIn",
    line: "A profile that looks alive: planned, posted and answered for you every week.",
    bullets: ["A monthly content calendar you approve", "Posts, reels and stories on schedule", "Comments and DMs answered"],
    img: "/images/social-ringlight.jpg",
    studio: "social-media-management",
    kpi: "Posts on schedule, and reach",
    flow: ["AI plans a month of posts in your tone", "You approve the calendar", "Posts go out on time and comments get answered"],
    deliverables: [
      { t: "Monthly calendar", d: "A full month of planned content, sent to you for approval." },
      { t: "Posts, reels and stories", d: "Designed, written and published on schedule." },
      { t: "Community replies", d: "Comments and messages answered in your tone." },
      { t: "Reach report", d: "What went out, who saw it, and what worked." },
    ],
    dashboard: ["Posts on schedule", "Reach", "Messages answered", "Top post"],
    faq: [
      { q: "Which accounts does it look after?", a: "Instagram, Facebook, TikTok and LinkedIn. It focuses on the ones your customers actually use." },
      { q: "Will it post things I haven't seen?", a: "No. You see the whole month's plan first and approve it before anything is published." },
      { q: "What if I want real photos of my shop?", a: "Book a Video Production shoot and those photos and videos go straight into your posts." },
    ],
  },
  {
    slug: "ai-content",
    name: "AI Content",
    wrap: ["", "Studio"],
    plain: "Videos, visuals and posts from your brand",
    line: "AI-made videos, product shots and posts in your brand, so there's always something fresh to publish.",
    bullets: ["Short videos and product visuals made with AI", "Captions and posts in English and Arabic", "You approve every piece before it goes out"],
    kpi: "Pieces published per month",
    img: "/images/attar-bottle.jpg",
    flow: ["AI reads your website and socials", "AI turns them into videos, visuals and posts", "You approve, and use them anywhere"],
    deliverables: [
      { t: "AI video", d: "Short product and promo videos, made from your photos, logo and script." },
      { t: "Product visuals", d: "Your products placed in clean, on-brand scenes for ads and posts." },
      { t: "Bilingual captions", d: "Posts and captions written in English and Arabic, in your tone." },
      { t: "On brand", d: "Made from your logo, colours, photos and tone, and approved by you." },
    ],
    dashboard: ["Pieces made", "Pieces published", "Top performer", "Languages"],
    faq: [
      { q: "Will people be able to tell it's AI?", a: "It's made from your own photos, logo and brand, so it looks like you. And you approve every piece, so nothing goes out that you're not happy with." },
      { q: "What do I need to send you?", a: "Nothing. AI takes your logo, colours, product photos and tone of voice straight from your website and social accounts. If there's something specific you want used, you can add it." },
      { q: "Can I use it in my ads and posts?", a: "Yes. The same content can go straight into your Paid Ads and Social Media." },
    ],
  },
  {
    slug: "videography",
    name: "Video Production",
    wrap: ["Brand", ""],
    plain: "Filmed at your business",
    line: "Real footage of your business: your space, your team, your product, shot and edited for social and ads.",
    bullets: ["Shoot days at your location", "Reels, ads and website videos from one shoot", "Edited, captioned and ready to post"],
    img: "/images/film-plating.jpg",
    kpi: "Videos delivered",
    flow: ["We plan the shot list with you", "Our crew films at your business", "You get reels, ads and a website film"],
    deliverables: [
      { t: "Shoot day", d: "A crew at your location to film your space, team, product and customers." },
      { t: "Many cuts from one shoot", d: "Reels, ad versions and a website film, each sized for where it goes." },
      { t: "Edit and captions", d: "Colour, sound, music and captions done, ready to post." },
      { t: "AI extras", d: "AI Content can stretch the footage into even more versions." },
    ],
    dashboard: ["Shoot date", "Videos in edit", "Videos delivered", "Where they're posted"],
    faq: [
      { q: "Do you come to us?", a: "Yes, anywhere in the UAE. If your product looks better in a studio, we'll suggest that instead." },
      { q: "How many videos will I get?", a: "It depends on the shoot. We agree the list of videos with you before the day, so there are no surprises." },
      { q: "Who owns the footage?", a: "You do. Ask and we'll hand over the raw footage too." },
    ],
  },
  {
    slug: "website-redesign",
    name: "Websites",
    wrap: ["Conversion", ""],
    plain: "Designed and built by our team",
    line: "A clear, fast website, planned, written, designed and built by our team to turn visitors into enquiries. Yours to keep.",
    bullets: ["Design and copy for the pages customers need", "Enquiry forms and WhatsApp buttons, tracked", "Built for search from day one"],
    img: "/images/web-build.jpg",
    kpi: "Enquiries from the site",
    flow: ["We learn your business on a call", "Our team writes, designs and builds it", "You approve, and it goes live"],
    deliverables: [
      { t: "Design and copy", d: "New design and words for the pages customers actually need." },
      { t: "Conversion built in", d: "Enquiry forms and WhatsApp buttons on every page, tracked." },
      { t: "Search-ready", d: "Fast, mobile-first, with clean structure and schema from day one." },
      { t: "Yours to keep", d: "One payment, no monthly fee. You own it." },
    ],
    dashboard: ["Enquiries from the site", "Visitors", "WhatsApp taps", "Page speed"],
    faq: [
      { q: "Who actually builds my site?", a: "Our own team: a project lead, a copywriter, a designer and a developer. You deal with one person the whole way through." },
      { q: "How long before my new site is live?", a: "Most SME sites take a few weeks. The quicker you get back to us with feedback, the sooner it's up." },
      { q: "Will I be paying every month?", a: "No. It's one payment, and the site is yours to keep." },
      { q: "I hate writing. Do I have to do the words?", a: "No. We write the copy as well as design the site. You just tell us what's right and what isn't." },
      { q: "Can I change things myself after launch?", a: "Yes. We show you how to update text and photos. For bigger changes, message your project lead." },
      { q: "What if I already have a website?", a: "We start from what works on it, keep your domain, and rebuild the rest. Your old pages are redirected so you don't lose your Google ranking." },
    ],
  },
];

export const getOffer = (slug: string) => MARKETING.find((m) => m.slug === slug);

/** The next live session of Grok Bot Academy (run by SME Market). After `ends` the Training page says a new date is coming. */
export const NEXT_EVENT = {
  name: "Grok Bot Academy",
  tag: "Learn to run your business with AI agents",
  line: "A half-day, hands-on session in Dubai where you set up AI agents on your own business. No tech skills needed.",
  who: "For owners of 5 to 100-person firms.",
  date: "Saturday 19 December 2026",
  starts: "2026-12-19T09:00:00+04:00",
  ends: "2026-12-19T18:00:00+04:00",
  venue: "Dubai Founders HQ, Mezzanine floor, 25hours Hotel One Central, next to Dubai World Trade Centre",
  map: "https://www.google.com/maps/search/?api=1&query=Dubai%20Founders%20HQ%20Campus",
  refund: "Full refund if it isn't worth it",
  url: "https://operatorsroom.ai/",
  sessions: [
    {
      t: "Grok Bot session",
      time: "9am – 1pm",
      best: "An owner who wants AI agents doing real work, with no tech skills",
      bring: "Laptop and a SuperGrok subscription",
      agenda: [
        ["9:00", "Get set up, safely"],
        ["9:30", "Put Grok Bot to work on your own work"],
        ["12:00", "Open hour: ask anything, fix anything"],
      ],
    },
  ],
  builds: ["A chief of staff: your ranked priorities and risks each day", "An inbox assistant: drafts replies, you send", "A sales scout: finds customers and partners"],
  speakers: [
    { n: "Ahmed Bin Amir", r: "Program lead · SME owner and consulting partner" },
    { n: "Amin Kateb", r: "Guest speaker · Head of AI, CrayonLabs" },
    { n: "Romain Assunção", r: "Guest speaker · Managing Partner, Antler MENAP" },
    { n: "Mo Ghahroudi", r: "CEO, CrayonLabs" },
  ],
};
