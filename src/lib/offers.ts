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
  /** the plain words for it, shown under the name so nobody has to guess */
  plain: string;
  /** one line: what it gets you */
  line: string;
  bullets: string[];
  img: string;
  /** the Growth Studio slug when the Studio dashboard runs this service */
  studio?: string;
  kpi: string;
  pain: { t: string; d: string }[];
  deliverables: { t: string; d: string }[];
  /** how the AI agents and our team split the work */
  rhythm: { when: string; agents: string; team: string }[];
  dashboard: string[];
  faq: { q: string; a: string }[];
  tag?: string;
};

/** Sign-up on the Growth Studio dashboard, with the service already ticked. */
export const studioSignup = (slug?: string) => `${GROWTH.url}/studio/signup/${slug ? `?services=${encodeURIComponent(slug)}` : ""}`;

export const MARKETING: Offer[] = [
  {
    slug: "paid-ads",
    name: "AI Ad Engine",
    plain: "Paid ads on Meta, TikTok and Google",
    line: "Ads that bring in enquiries, not just clicks. Our AI builds and tests the creative; our team runs the budget.",
    bullets: ["Video, reels and statics made every month", "Campaigns set up and run on Meta, TikTok and Google", "Budget steered by cost per enquiry"],
    img: "/images/shop-counter.jpg",
    studio: "paid-ads",
    kpi: "Cost per enquiry",
    pain: [
      { t: "You boosted a post. Nothing happened.", d: "Boosting isn't a strategy. Without the right audience, creative and tracking, ad money disappears into likes." },
      { t: "Agencies report clicks, not customers.", d: "Clicks are cheap. Enquiries aren't. If no one tells you what an enquiry costs, you can't tell if ads are working." },
      { t: "Creative goes stale fast.", d: "The same three images for six months and people stop seeing them. Fresh creative is what keeps costs down." },
    ],
    deliverables: [
      { t: "Monthly creative drop", d: "Video, reels and statics built for each platform, refreshed every month." },
      { t: "Campaign setup", d: "Pixel, conversions and audiences set up properly on Meta, TikTok and Google." },
      { t: "Daily optimisation", d: "Budget moves toward what brings enquiries. Weak ads are paused fast." },
      { t: "Cost-per-enquiry reporting", d: "One number that tells you what each lead costs, by channel." },
    ],
    rhythm: [
      { when: "Week 1", agents: "Audit past ads, competitors and audiences", team: "Agrees offer, budget and targets with you" },
      { when: "Daily", agents: "Watch spend, test variants, flag winners", team: "Signs off every creative and budget shift" },
      { when: "Monthly", agents: "Produce the next creative batch", team: "Reviews cost per enquiry with you" },
    ],
    dashboard: ["Cost per enquiry", "Enquiries by channel", "Spend vs budget", "Top creative"],
    faq: [
      { q: "How much ad spend do I need?", a: "It depends on your market and goal. We recommend a starting budget when you sign up. Ad spend is paid by you, straight to the platforms." },
      { q: "Do you make the videos?", a: "Yes. Creative is made in-house every month, and you approve it before anything runs." },
      { q: "Which platform is best for me?", a: "Wherever your customers are. Many UAE SMEs do well on Meta and Google; TikTok suits consumer brands." },
    ],
  },
  {
    slug: "seo-optimisation",
    name: "AI Search & SEO",
    plain: "SEO, Google Maps and AI answers",
    line: "Get found on Google, on Google Maps, and in AI answers like ChatGPT and Perplexity.",
    bullets: ["Keyword research and on-page fixes", "Google Business Profile kept alive", "Pages that AI answers can quote"],
    img: "/images/whiteboard.jpg",
    studio: "seo-optimisation",
    kpi: "Search visits and AI mentions",
    pain: [
      { t: "Customers search. They find your competitor.", d: "People across the UAE type what you sell into Google every day. If you're not on page one or in the Maps pack, that enquiry goes next door." },
      { t: "AI answers are the new front page.", d: "More buyers now ask ChatGPT, Gemini and Perplexity who to call. Those tools quote pages that are clear, structured and trusted." },
      { t: "Your Google profile is half-finished.", d: "Missing hours, old photos, unanswered reviews. It's the first thing people see, and it's quietly costing you calls." },
    ],
    deliverables: [
      { t: "Keyword map", d: "The searches your customers actually type, ranked by intent." },
      { t: "On-page fixes", d: "Titles, headings, speed, schema and internal links fixed on the pages that matter." },
      { t: "Google Business Profile", d: "Completed, verified and posted to weekly. Reviews answered." },
      { t: "Citable pages", d: "Service and FAQ pages written so search engines and AI answers can quote you." },
    ],
    rhythm: [
      { when: "Week 1", agents: "Crawl your site, map competitors, pull keyword data", team: "Reviews the plan with you and sets priorities" },
      { when: "Weekly", agents: "Draft fixes, Google posts and review replies", team: "Approves every change before it goes live" },
      { when: "Monthly", agents: "Track rankings, visits and AI mentions", team: "Sends the report and next month's plan" },
    ],
    dashboard: ["Search visits", "Keywords in top 10", "AI answer mentions", "Google profile actions"],
    faq: [
      { q: "How long until I see results?", a: "Google Business Profile changes usually show within weeks. Rankings build over a few months. Your dashboard shows the movement every month." },
      { q: "What are AI mentions?", a: "We check whether tools like ChatGPT and Perplexity mention your business for the searches you care about, and track it month to month." },
      { q: "Do I need a new website for SEO?", a: "No. We work on the site you have. If it's holding you back, we'll tell you." },
    ],
  },
  {
    slug: "sdr-outreach",
    name: "Sales Outreach Automation",
    plain: "AI SDR and outreach",
    line: "AI finds the right companies and starts personal conversations, so you get meetings, not lists.",
    bullets: ["A named list of likely customers every month", "Personal outreach by email, LinkedIn and WhatsApp", "Interested replies booked into your calendar"],
    img: "/images/team-meeting.jpg",
    studio: "sdr-outreach",
    kpi: "Qualified replies per month",
    pain: [
      { t: "You're too busy running the business to sell it.", d: "Prospecting takes hours every week. Owners rarely have them, so the pipeline dries up between referrals." },
      { t: "Hiring a sales rep is a big bet.", d: "Salary, visa, training, and months before you know if they'll work out." },
      { t: "Cold messages get ignored.", d: "Copy-paste outreach burns your name. Personal, relevant messages get replies." },
    ],
    deliverables: [
      { t: "Named prospect list", d: "Businesses and decision-makers that match your ideal customer, refreshed monthly." },
      { t: "Personal sequences", d: "Messages written for each prospect across email, LinkedIn and WhatsApp." },
      { t: "Reply handling", d: "Interested replies qualified, then booked in or handed straight to you." },
      { t: "Pipeline view", d: "Every prospect, message and reply on your dashboard." },
    ],
    rhythm: [
      { when: "Week 1", agents: "Build your ideal-customer profile and first list", team: "Agrees targets, offer and tone with you" },
      { when: "Daily", agents: "Research prospects and draft personal messages", team: "Approves sequences and handles every live conversation" },
      { when: "Monthly", agents: "Refresh the list from what converted", team: "Reviews qualified replies with you" },
    ],
    dashboard: ["Qualified replies", "Meetings booked", "Prospects contacted", "Reply rate"],
    faq: [
      { q: "Will messages sound like a robot?", a: "No. Every sequence is approved by our team and written in your voice. Live conversations are handled by people." },
      { q: "Is it B2B only?", a: "It works best when you sell to businesses or high-value customers: contractors, consultants, suppliers, clinics selling to corporates." },
      { q: "What counts as a qualified reply?", a: "A reply from a prospect who fits your criteria and wants to talk, agreed with you up front." },
    ],
  },
  {
    slug: "social-media-management",
    name: "Autopilot Social",
    plain: "Social media management",
    line: "A profile that looks alive: planned, posted and answered for you every week.",
    bullets: ["A monthly content calendar you approve", "Posts, reels and stories on schedule", "Comments and DMs answered"],
    img: "/images/salon.jpg",
    studio: "social-media-management",
    kpi: "Posts on schedule, and reach",
    pain: [
      { t: "Your last post was months ago.", d: "Customers check your Instagram before they call. A dead account makes a live business look closed." },
      { t: "Content takes forever.", d: "Ideas, shoots, captions, scheduling. It's a job in itself, and it's never the priority." },
      { t: "DMs go unanswered.", d: "Messages sitting for days are enquiries walking away." },
    ],
    deliverables: [
      { t: "Monthly calendar", d: "A full month of planned content, sent to you for approval." },
      { t: "Posts, reels and stories", d: "Designed, written and published on schedule." },
      { t: "Community replies", d: "Comments and messages answered in your tone." },
      { t: "Reach report", d: "What went out, who saw it, and what worked." },
    ],
    rhythm: [
      { when: "Monthly", agents: "Draft next month's calendar and captions", team: "Sends it to you to approve" },
      { when: "Daily", agents: "Publish on schedule and sort comments", team: "Replies to anything that needs a personal touch" },
      { when: "Monthly", agents: "Pull reach and engagement", team: "Reviews what to do more of" },
    ],
    dashboard: ["Posts on schedule", "Reach", "Messages answered", "Top post"],
    faq: [
      { q: "Which platforms?", a: "Instagram, Facebook, TikTok and LinkedIn. We focus on the ones your customers use." },
      { q: "Do I approve everything?", a: "Yes. You approve the monthly calendar before anything is published." },
      { q: "Can you shoot photos and video?", a: "Yes, through Brand Film Studio, our videography service." },
    ],
  },
  {
    slug: "ai-content",
    name: "AI Content Studio",
    plain: "AI video, visuals and posts",
    line: "AI-made videos, product shots and posts in your brand, so there's always something fresh to publish.",
    bullets: ["Short videos and product visuals made with AI", "Captions and posts in English and Arabic", "Checked by our team before anything goes out"],
    img: "/images/laptop-charts.jpg",
    kpi: "Pieces published per month",
    pain: [
      { t: "You never have enough content.", d: "Ads, posts and stories all need new visuals every week. A photoshoot every month isn't realistic." },
      { t: "Stock photos look like stock photos.", d: "Customers scroll past anything that isn't clearly your product, your place or your brand." },
      { t: "Arabic is an afterthought.", d: "Half your audience reads Arabic first, and most SME content is English only." },
    ],
    deliverables: [
      { t: "AI video", d: "Short product and promo videos, made from your photos, logo and script." },
      { t: "Product visuals", d: "Your products placed in clean, on-brand scenes for ads and posts." },
      { t: "Bilingual captions", d: "Posts and captions written in English and Arabic, in your tone." },
      { t: "Brand check", d: "A person on our team checks every piece before you see it." },
    ],
    rhythm: [
      { when: "Week 1", agents: "Learn your brand from your logo, photos and past posts", team: "Agrees the look, tone and topics with you" },
      { when: "Weekly", agents: "Generate videos, visuals and captions", team: "Picks the best and fixes anything off-brand" },
      { when: "Monthly", agents: "Report what was made and what performed", team: "Plans next month's content with you" },
    ],
    dashboard: ["Pieces made", "Pieces published", "Top performer", "Languages"],
    faq: [
      { q: "Will it look like AI?", a: "No. We use AI to make more, faster; our team throws away anything that looks fake and approves the rest." },
      { q: "Do I need to send anything?", a: "Your logo, a few product photos and any past posts. That's enough to start." },
      { q: "Can it go into my ads?", a: "Yes. The same content can feed AI Ad Engine and Autopilot Social." },
    ],
  },
  {
    slug: "videography",
    name: "Brand Film Studio",
    plain: "Videography",
    line: "Real footage of your business: your space, your team, your product, shot and edited for social and ads.",
    bullets: ["Shoot days at your location", "Reels, ads and website videos from one shoot", "Edited, captioned and ready to post"],
    img: "/images/restaurant-plate.jpg",
    kpi: "Videos delivered",
    pain: [
      { t: "Phone videos only go so far.", d: "Shaky clips and bad sound make a good business look small. People trust what looks professional." },
      { t: "One shoot, one video.", d: "Most shoots end with a single brand film. You need dozens of cuts for reels, ads and your website." },
      { t: "Editing never gets done.", d: "Footage sits on a drive for months because nobody has time to cut it." },
    ],
    deliverables: [
      { t: "Shoot day", d: "A crew at your location to film your space, team, product and customers." },
      { t: "Many cuts from one shoot", d: "Reels, ad versions and a website film, each sized for where it goes." },
      { t: "Edit and captions", d: "Colour, sound, music and captions done, ready to post." },
      { t: "AI extras", d: "AI Content Studio can stretch the footage into even more versions." },
    ],
    rhythm: [
      { when: "Before", agents: "Draft a shot list from your goals and best sellers", team: "Plans the day with you" },
      { when: "Shoot day", agents: "Log the footage as it's shot", team: "Films on location" },
      { when: "Within 2 weeks", agents: "Make first cuts and captions", team: "Edits, reviews with you and delivers" },
    ],
    dashboard: ["Shoot date", "Videos in edit", "Videos delivered", "Where they're posted"],
    faq: [
      { q: "Where do you shoot?", a: "At your location anywhere in the UAE, or a studio if that suits the product better." },
      { q: "How many videos do I get?", a: "It depends on the shoot. We plan the list of cuts with you before the day." },
      { q: "Who owns the footage?", a: "You do. Raw footage can be handed over on request." },
    ],
  },
  {
    slug: "website-redesign",
    name: "Conversion Websites",
    plain: "Website design and build",
    line: "A clear, fast website built to turn visitors into enquiries. Search-ready, yours to keep.",
    bullets: ["Design and copy for the pages customers need", "Enquiry forms and WhatsApp buttons, tracked", "Built for search from day one"],
    img: "/images/desk-docs.jpg",
    studio: "website-redesign",
    kpi: "Enquiries from the site",
    pain: [
      { t: "Your site looks older than your business.", d: "People judge in seconds. A dated site makes a great business look risky." },
      { t: "Visitors can't tell what to do next.", d: "No clear offer, no obvious button, no WhatsApp. They leave." },
      { t: "It's slow on a phone.", d: "Most UAE visitors are on mobile. If it doesn't load fast, it doesn't get read." },
    ],
    deliverables: [
      { t: "Design and copy", d: "New design and words for the pages customers actually need." },
      { t: "Conversion built in", d: "Enquiry forms and WhatsApp buttons on every page, tracked." },
      { t: "Search-ready", d: "Fast, mobile-first, with clean structure and schema from day one." },
      { t: "Yours to keep", d: "One payment, no monthly fee. You own it." },
    ],
    rhythm: [
      { when: "Week 1", agents: "Audit your current site and competitors", team: "Agrees pages, offer and look with you" },
      { when: "Weeks 2 to 3", agents: "Draft copy, layouts and build", team: "Reviews every page with you before launch" },
      { when: "Launch", agents: "Set up tracking and speed checks", team: "Hands over and shows you the numbers" },
    ],
    dashboard: ["Enquiries from the site", "Visitors", "WhatsApp taps", "Page speed"],
    faq: [
      { q: "How long does it take?", a: "Most SME sites are ready within a few weeks, depending on pages and how fast feedback comes back." },
      { q: "Is there a monthly fee?", a: "No. It's one payment and the site is yours to keep." },
      { q: "Can you write the copy?", a: "Yes. Design and copy are both included." },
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
  date: "Saturday 5 December 2026",
  starts: "2026-12-05T09:00:00+04:00",
  ends: "2026-12-05T18:00:00+04:00",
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
