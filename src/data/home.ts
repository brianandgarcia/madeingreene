/*
  HOMEPAGE CONTENT: small-business focus (redesign, Nov 2026).

  Every word on the homepage that isn't in a shared component lives here.
  The package cards come from src/data/websites.ts. The integrations story
  (systems map, three kinds of work, engagement) moved to src/data/integrations.ts.

  Anything wrapped in [PLACEHOLDER: ...] renders as a visible yellow tag and
  is waiting on Brian. Search this file for "PLACEHOLDER".
*/

export const bookingUrl = "https://cal.com/made-in-greene/phone-call?overlayCalendar=true";

/*
  The site's main offer: a free Google profile audit (/audit), replacing the
  free website demo and the discovery-call buttons (Brian, 2026-12-03).
*/
export const auditOffer = {
  label: "Get a Free Google Profile Audit",
  short: "Free Google Audit",
  href: "/audit",
};

export const seo = {
  title: "Web Design in Greeneville, TN | Custom Websites",
  description:
    "Custom web design in Greeneville, TN with real local photography. Start with a free Google profile audit. Serving Greene County and the Tri-Cities.",
};

/* "Why use us?" section: every service at a glance, each card linking to its page. */
export const why = {
  eyebrow: "Why Use Us?",
  title: "Websites, marketing and branding for Greene County small businesses",
  body:
    "One local team for the way customers find you, see you and reach you. We work with restaurants, farms, contractors, shops, practices and nonprofits across Greene County and the Tri-Cities.",
  image: { src: "/margarette-falls-hero.jpg", alt: "Margarette Falls in the woods of Greene County, Tennessee", caption: "Margarette Falls · Greene County, TN" },
  whoTitle: "Who we work with",
  /* Pictograms are drawn in src/components/art/Pictogram.astro. */
  who: [
    { icon: "dish", label: "Restaurants & Taprooms" },
    { icon: "farm", label: "Farms & Agritourism" },
    { icon: "hardhat", label: "Contractors & Trades" },
    { icon: "store", label: "Shops & Makers" },
    { icon: "practice", label: "Health & Professional Practices" },
    { icon: "heart", label: "Nonprofits" },
  ] as { icon: "dish" | "farm" | "hardhat" | "store" | "practice" | "heart"; label: string }[],
  cta: auditOffer,
  services: [
    { icon: "monitor", title: "A website that brings in customers", text: "Custom designed, mobile-friendly and written for search, so visitors can find what they need and get in touch.", link: { label: "Custom Websites", href: "/custom-websites" } },
    { icon: "search", title: "Found when people search nearby", text: "A stronger Google Business Profile, the right keywords and local Google Ads that bring in customers while your rankings grow.", link: { label: "Local SEO & Google Ads", href: "/digital-marketing" } },
    { icon: "pen", title: "A brand people remember", text: "Logos and a consistent look that carries across your website, social media and marketing.", link: { label: "Branding & Graphic Design", href: "/graphic-design" } },
    { icon: "share", title: "Every listing saying the same thing", text: "Your Google listing, Facebook page and website set up right and kept consistent, because customers check all three before they call.", link: { label: "Digital Marketing", href: "/digital-marketing" } },
    { icon: "plug", title: "Less busywork behind the scenes", text: "Websites connected to the CRM, scheduling and inventory tools you already use, with automations that take repetitive work off your plate.", link: { label: "Integrations", href: "/integrations" } },
    { icon: "pin", title: "One local team, start to finish", text: "We're in Greeneville, with in-person meetings and support that doesn't disappear after launch.", link: { label: "About Made in Greene", href: "/about" } },
  ] as { icon: "monitor" | "search" | "pen" | "share" | "plug" | "pin"; title: string; text: string; link: { label: string; href: string } }[],
};

/* "Get found" marketing section. Prices follow src/data/marketing.ts. */
export const getFound = {
  eyebrow: "Digital Marketing",
  title: "Get found by more customers in Greene County.",
  body: "A stronger Google Business Profile, the right keywords and targeted local Google Ads bring in calls while your rankings grow.",
  services: [
    { name: "Google Business Profile", price: "Audit $150 · Optimization $250", text: "Find and fix what's holding your listing back in local search." },
    { name: "Local SEO Plan", price: "$350/mo + $250 setup", text: "Keyword research, on-page optimization, profile management and a monthly ranking report." },
    { name: "Google Ads Management", price: "$500/mo + $750 setup", text: "Search and Local Services Ads, set up, run and reported on for you. Ad spend is paid to Google." },
  ],
  primary: { label: "Ask About Marketing", href: "/contact?interest=local-seo#contact-form" },
  secondary: { label: "Website + marketing plans", href: "/digital-marketing#website-marketing" },
  mapCaption: "Reach customers across Greene County, from Greeneville out to Chuckey, Mosheim and Afton.",
};

/* "More than a website": branding and integrations, each with real proof. */
export const moreThanWebsite = {
  eyebrow: "More than a website",
  title: "Branding and custom integrations, built in Greeneville.",
  body: "Your website works best when the brand behind it is clear and the busywork around it runs itself.",
  branding: {
    tag: "Branding & Graphic Design",
    title: "A logo that finally fits",
    text: "For The Funny Farm in Chuckey, a busy logo became a clean Highland cow mark that carries across their website and marketing.",
    before: { src: "/funny-farm-logo-before.jpg", alt: "The Funny Farm's old logo: busy leopard print with red lettering" },
    after: { src: "/funny-farm-logo-after.jpg", alt: "The Funny Farm's refreshed logo: a clean Highland cow wearing sunflowers" },
    links: [{ label: "See branding", href: "/graphic-design" }],
  },
  integrations: {
    tag: "Integrations",
    title: "A website that updates itself",
    text: "Echo Station's 40 taps sync live from Untappd and their events sync from Google Calendar. Nobody retypes anything.",
    image: { src: "/echo-station-tap-list.jpg", alt: "Echo Station's Pouring Now page, listing every beer on the wall, pulled live from Untappd" },
    links: [
      { label: "Read the case study", href: "/work/echo-station" },
      { label: "See integrations", href: "/integrations" },
    ],
  },
};

/* Full-width photo band. Real client photos. */
export const photoBand = {
  images: [
    { src: "/the-funny-farm-tile.jpg", alt: "A Scottish Highland calf at The Funny Farm in Chuckey", place: "The Funny Farm · Chuckey" },
    { src: "/echo-station-photo-shoot.jpg", alt: "The bar at Echo Station in Greeneville, under its neon Drinks sign", place: "Echo Station · Greeneville" },
  ],
  caption: "We come to you. Business, Growth and Ecommerce websites include real photos of your people, your place and your work.",
};

export const whyUs = {
  eyebrow: "Why Made in Greene",
  title: "Senior experience, without the agency layers.",
  points: [
    {
      name: "15+ years building for the web",
      text: "Our team brings more than fifteen years of experience designing and developing websites for businesses and organizations that need dependable, thoughtful work.",
    },
    {
      name: "The person you meet builds it",
      text: "No account managers or handoffs to an offshore team. You talk to the people designing and writing your site.",
    },
    {
      name: "Local, and in person",
      text: "We come to you: to learn how your business works, and to photograph it ourselves.",
    },
  ],
  quote: {
    text: "He is local and not some guy over the phone! He came out multiple times to make sure we were on the same page about our offers.",
    name: "Tammy M.",
    business: "The Funny Farm, Chuckey TN",
  },
};

/* Thin band under Why Us pointing to the integrations work. */
export const integrationsNudge = {
  text: "Need your website connected to your CRM, calendar, inventory or menu?",
  link: { label: "See website integrations", href: "/integrations" },
};

export const closing = {
  title: "See how your business shows up on Google.",
  body:
    "Get a free Google profile audit: a score, the top three things holding you back and what to fix first. No obligation, and we'll get back to you within one business day.",
  primary: auditOffer,
  secondary: { label: "Send Us a Note", href: "/contact" },
};
