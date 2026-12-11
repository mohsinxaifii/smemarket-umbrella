/** Shared facts for the two Websites concept pages. Plain, true statements only: no invented clients or numbers. */

export type PlatformKey = "shopify" | "wordpress" | "custom" | "cms";

export const PLATFORMS: {
  k: PlatformKey;
  name: string;
  short: string;
  bestFor: string;
  line: string;
  get: string[];
  watch: string;
  stack: string[];
}[] = [
  {
    k: "shopify",
    name: "Shopify",
    short: "Online shops",
    bestFor: "Selling products online, from 20 items to 20,000.",
    line: "The fastest way to a shop that takes payment safely. We design the theme from scratch, set up the catalogue and connect the payments and delivery your shoppers expect.",
    get: [
      "Custom theme with sections you can rearrange yourself",
      "Products, collections, filters and search set up",
      "Apple Pay, cards and pay-later at checkout",
      "Local pricing, tax, delivery zones and courier rates",
      "Arabic and English storefront",
      "Abandoned-cart emails and product reviews",
    ],
    watch: "Shopify's monthly plan and any paid apps are billed to you by Shopify. We keep apps to the few you need.",
    stack: ["Shopify", "Liquid", "Online Store 2.0", "Shopify Markets"],
  },
  {
    k: "wordpress",
    name: "WordPress",
    short: "Service businesses",
    bestFor: "Clinics, firms, agencies and anyone who publishes often.",
    line: "Easy for your team to edit, strong for search. We build a lean custom theme, not a heavy page builder, so it stays fast and hard to break.",
    get: [
      "Custom theme built on the block editor",
      "Ready-made blocks your team reuses for new pages",
      "Blog, case studies and landing pages",
      "Enquiry and booking forms routed to the right person",
      "Arabic and English with right-to-left layout",
      "Light selling with WooCommerce when you need it",
    ],
    watch: "WordPress needs regular updates and security patches. We keep plugins to a minimum and can look after updates for you.",
    stack: ["WordPress", "Gutenberg blocks", "WooCommerce", "WPML"],
  },
  {
    k: "custom",
    name: "Custom-built",
    short: "Fast, unique sites",
    bestFor: "Brands that need speed, a unique feel or features no template has.",
    line: "Written in code by our engineers, so the site does exactly what the business needs: quote calculators, customer portals, booking logic, live stock and more.",
    get: [
      "Hand-built front end in Next.js and React",
      "Sub-second pages served from a global edge network",
      "Logins, portals, calculators and dashboards",
      "Two-way links with your CRM, ERP or booking system",
      "Content edited in a headless CMS",
      "Tested on every screen before launch",
    ],
    watch: "Costs more up front than a theme, and new features need a developer. Worth it when the site is central to how you sell.",
    stack: ["Next.js", "React", "TypeScript", "Edge hosting"],
  },
  {
    k: "cms",
    name: "Custom CMS",
    short: "Content-heavy operations",
    bestFor: "Listings, menus, branches, properties, courses: content with structure.",
    line: "An admin panel shaped around your content, not a generic editor. Your team fills in the fields; the site lays it out perfectly every time.",
    get: [
      "Content types built around your business",
      "Roles and approvals: who drafts, who publishes",
      "Bulk import from spreadsheets",
      "Arabic and English side by side for every entry",
      "The same content fed to your app, kiosk or partners",
      "Change history and one-click rollback",
    ],
    watch: "Takes longer to plan. It pays off when an off-the-shelf editor keeps getting in your way.",
    stack: ["Headless CMS", "REST & GraphQL API", "Role-based access", "Webhooks"],
  },
];

export const TEAMS = {
  design: [
    { r: "UX strategist", d: "Maps who visits, what they need and the shortest path to an enquiry." },
    { r: "UI designer", d: "Designs every page for phone and desktop, in your brand, not a template." },
    { r: "Copywriter", d: "Writes the words in plain English and Arabic, built for search." },
  ],
  eng: [
    { r: "Front-end engineer", d: "Turns the design into fast, accessible code, pixel for pixel." },
    { r: "Back-end & CMS engineer", d: "Builds the admin, the integrations and the data behind the site." },
    { r: "QA & performance", d: "Tests every form, every screen and every speed score before launch." },
  ],
};

export const FAQ = [
  { q: "Is the homepage design really free?", a: "Yes. Type your website and you see a new homepage for your business in under a minute, in your own logo, fonts and colours. No sign-up, no obligation. If you like it, a project lead walks you through building the full site." },
  { q: "Do you work with businesses like mine?", a: "Shops, restaurants and cafes, clinics and salons, trades and services, B2B and professional firms. Every site starts from how your customers decide to buy, so it fits your business rather than a template." },
  { q: "What results can I expect?", a: "Our clients have seen conversion rates rise up to 10x after moving to a site we built. Every site launches with tracking in place, so you see the enquiries and sales it brings in from day one, not guesses." },
  { q: "Shopify, WordPress or custom: which do I need?", a: "It depends on what the site has to do. Shops usually start on Shopify, service businesses on WordPress, and custom-built makes sense when you need speed or features no template has. We recommend one on the first call and tell you why." },
  { q: "Who actually builds my site?", a: "Our own design and engineering teams. A project lead is your one contact from the first call to launch." },
  { q: "Will I own the site?", a: "Yes. The domain, the code, the content and every account are in your name. One payment, no lock-in." },
  { q: "Do you write the words too?", a: "Yes. Our copywriters write every page, in English and Arabic if you need both. You just tell us what's right and what isn't." },
  { q: "Can you move my old site without losing Google rankings?", a: "Yes. We map every old address to its new page with permanent redirects, keep what ranks, and resubmit the site to Google on launch day." },
  { q: "Can it connect to my CRM, booking or accounting system?", a: "Usually, yes. Most systems have an API. We connect forms, orders and bookings so data lands where your team already works." },
  { q: "How long does it take?", a: "Most SME sites take a few weeks. Shops and custom builds take longer. You get a dated plan after the discovery call." },
  { q: "Can I edit it myself after launch?", a: "Yes. Every build comes with an editor your team can use, and we show you how. For bigger changes, message your project lead." },
];

/** Real sites from our portfolio. What's listed under `moves` is what you can see on the live site, not claimed results. */
export const WORK = [
  {
    k: "bikaneri", name: "The Bikaneri Kitchen", url: "https://thebikanerikitchen.com/", host: "thebikanerikitchen.com", tags: ["Shopify", "Heritage D2C"], img: "work-tile-bikaneri", video: true,
    industry: "Heritage snacks, sold direct",
    brief: "A story-led store where every chapter ends in a cart.",
    challenge: "A snack brand with generations of Bikaner tradition behind it, selling online against mass-market brands at half the price.",
    built: ["A story-led homepage where every chapter ends in a product", "Film-style video and hand-drawn art in the brand's own look", "Product pages with weights, prices and quick add to cart", "Hindi storytelling alongside English"],
    result: "A premium brand online that earns its price, with buying always one tap away.",
    scope: ["Strategy", "Copy", "Design", "Shopify build"],
  },
  {
    k: "solethreads", name: "Solethreads", url: "https://solethreads.com/", host: "solethreads.com", tags: ["Shopify", "Footwear"], img: "work-tile-solethreads", video: true,
    industry: "Sneakers and slides",
    brief: "A full revamp, mobile-first, built for drops and collabs.",
    challenge: "A fast-growing footwear brand whose old store couldn't keep up with new drops, collabs and launch-day traffic.",
    built: ["A full revamp, designed phone-first", "Collections for core, retro, everyday and gym", "Colours and sizes right on every product card", "Live launch counters and sale badges that create urgency"],
    result: "A store built for launch days, that feels like walking into a sneaker shop.",
    scope: ["UX", "Design", "Shopify build", "Speed"],
  },
  {
    k: "kachori", name: "The Kachori Story", url: "https://kachoristory.com/", host: "kachoristory.com", tags: ["Custom build", "Franchise leads"], img: "work-tile-kachori", video: true,
    industry: "Restaurant chain and franchise",
    brief: "A menu and a franchise lead channel in one site.",
    challenge: "A street-food brand that needed one site to sell its food to customers and its franchise to investors.",
    built: ["An illustrated brand world with the food as the hero", "The full menu by category, with photos and prices", "Order online and find the nearest outlet in one tap", "A franchise page that turns interest into investor leads"],
    result: "Hungry visitors order and investors enquire, from the same site.",
    scope: ["Brand world", "Copy", "Design", "Custom build"],
  },
  {
    k: "trost", name: "The Trost", url: "https://thetrost.com/", host: "thetrost.com", tags: ["Shopify", "Wellness"], img: "work-tile-trost", video: true,
    industry: "Hemp-based wellness",
    brief: "A new category made to feel safe to buy into.",
    challenge: "A wellness brand in a category many shoppers have never bought from, and don't yet trust.",
    built: ["A calm, premium look that makes a new category feel safe", "Plain answers on what's inside and why it helps", "A short path from curious to checkout", "Partner and store-locator pages for retail growth"],
    result: "A brand people feel comfortable buying from on their first visit.",
    scope: ["Positioning", "Copy", "Design", "Shopify build"],
  },
  {
    k: "rasayanam", name: "Rasayanam", url: "https://rasayanam.in/", host: "rasayanam.in", tags: ["Shopify", "Health D2C"], img: "work-tile-zinara", video: true,
    industry: "Health supplements",
    brief: "A supplement store built on clarity, so people buy with confidence.",
    challenge: "A supplements brand in a crowded market full of big promises, where shoppers don't know who to trust.",
    built: ["Shop by concern: energy, stress and sleep, focus, recovery", "Bundle offers and a build-your-own-bundle flow", "Verified Google reviews and real customer stories up front", "Order verification, fast-dispatch and delivery promises on every page"],
    result: "A store where people find what's right for them, trust it, and add more to the cart.",
    scope: ["Strategy", "Copy", "Design", "Shopify build"],
  },
];

/** Long home-page screenshots behind the hero device set. */
export const WALL = [
  { k: "bikaneri", name: "The Bikaneri Kitchen", host: "thebikanerikitchen.com", kind: "Shopify store" },
  { k: "kachori", name: "The Kachori Story", host: "kachoristory.com", kind: "Custom build" },
  { k: "nicheme", name: "Niche Marketing Management", host: "nicheme.com", kind: "Custom build" },
] as const;

/** What every site leaves with, whatever it's built on. */
export const KIT = [
  { t: "Conversion tracking", d: "GA4, Google Ads and Meta Conversions API, so ad spend learns what works." },
  { t: "WhatsApp and click-to-call", d: "One tap on mobile, for customers who would rather message." },
  { t: "Forms into your CRM", d: "Leads land in HubSpot, Zoho or your inbox in seconds, not days." },
  { t: "Tuned for phones", d: "Compressed images, lean code, tested on a mid-range phone on 4G." },
  { t: "Search structure", d: "Schema, sitemaps, clean URLs and every old page redirected." },
  { t: "Arabic and English", d: "Both languages laid out properly, right-to-left included." },
  { t: "An editor you can use", d: "Change prices, photos and offers yourself, without calling us." },
  { t: "Everything in your name", d: "Domain, code, accounts and content. One payment, no lock-in." },
];
