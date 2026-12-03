/*
  WEBSITE CONTENT, shared by the homepage packages section (/#packages) and
  the Custom Websites page (/custom-websites).

  Prices and inclusions follow Brian's Official Service List (updated
  2026-12-02). Packages, monthly plans, add-ons and care plans all show their
  prices (Brian, 2026-12-02). The list's "How We Work" terms (deposit and
  hourly rates) stay off the site.
*/

export const seo = {
  title: "Custom Website Design in Greene County, TN",
  description:
    "Custom website design for Greene County small businesses: designed from a blank page, written for you, with real local photos. Start with a free Google profile audit.",
};

export const header = {
  eyebrow: "Custom Websites",
  title: "Custom website design for Greene County businesses.",
  subtitle:
    "Our websites are custom coded to be responsive, accessible and to perform well. We don't use DIY platforms or WordPress; we use modern tools.",
  primary: { label: "Get a Free Google Profile Audit", href: "/audit" },
  secondary: { label: "See Website Packages", href: "/#packages" },
  /* Real screenshots of a client site, framed in the hero. Real work only: no AI or stock images. */
  showcase: {
    domain: "rebelforkkitchen.com",
    desktop: { src: "/rebel-fork-kitchen-desktop.jpg", alt: "The Rebel Fork Kitchen website on a desktop computer" },
    mobile: { src: "/rebel-fork-kitchen-mobile.jpg", alt: "The Rebel Fork Kitchen website on a phone" },
    caption: "Rebel Fork Kitchen · Chuckey",
  },
};

/* Packages section on the homepage. */
export const intro = {
  eyebrow: "Website Packages",
  title: "Four packages. Pay once or monthly.",
  body:
    "Every package includes website copy written for search, 30 days of post-launch support and a 1-year bug-free guarantee. Business and up add a local photo session, and Starter, Business and Growth include a Google Business Profile audit.",
  monthly:
    "Monthly plans are 12-month agreements that cover the build and ongoing website management. Setup is due at signing and monthly payments start at launch. Once every payment is made, the website is yours to keep or move.",
};

export const packages: {
  name: string;
  price: string;
  monthly: string;
  monthlyPrice: string;
  setup: string;
  timeline?: string;
  badge?: string;
  bestFor: string;
  bestForTags: { icon: "sprout" | "dish" | "farm" | "hardhat" | "store" | "practice" | "heart"; label: string }[];
  highlights: string[];
  items: string[];
  note: string;
}[] = [
  {
    name: "Starter Website",
    price: "$1,950",
    monthly: "$299 setup + $179/mo",
    monthlyPrice: "$179/mo",
    setup: "$299 setup",
    timeline: "About 4 weeks",
    bestFor: "Brand-new businesses, one-person operators, pop-ups, tiny farms and side businesses.",
    /* Order screen (homepage): who it suits and its top three points. */
    bestForTags: [{ icon: "sprout", label: "Getting started" }],
    highlights: ["Up to 3 pages: Home, Services and Contact", "Contact form or click-to-call button", "Basic local SEO setup"],
    items: [
      "Up to 3 custom pages: Home, Services and Contact",
      "Website copy written for SEO",
      "Business info and services or products sections",
      "Contact form or click-to-call button",
      "Mobile-friendly design",
      "Social media links, plus Google Maps and address if it applies",
      "Basic local SEO setup",
      "Google Business Profile audit",
      "30-minute handoff call",
    ],
    note: "Built with your own photos. Photography and a content management system are available as add-ons. Can be expanded into a full Business Website later.",
  },
  {
    name: "Business Website",
    price: "$4,000",
    monthly: "$499 setup + $369/mo",
    monthlyPrice: "$369/mo",
    setup: "$499 setup",
    timeline: "About 6 weeks",
    bestFor: "Small local businesses that need a clean, professional presence.",
    /* Order screen (homepage): who it suits and its top three points. */
    bestForTags: [{ icon: "dish", label: "Restaurants" }, { icon: "farm", label: "Farms" }, { icon: "hardhat", label: "Trades" }, { icon: "heart", label: "Nonprofits" }],
    highlights: ["Up to 8 pages, including 3 service pages and a service area page", "Local photo or video session, up to 60 minutes", "Content management system for what you'll edit"],
    items: [
      "Custom design and development",
      "Up to 8 pages, with website copy written for SEO",
      "Home, About, Services overview, 3 service pages, 1 service area page and Contact with a form",
      "One local photo or video session, up to 60 minutes",
      "In-person meetings and a 1-hour in-person training",
      "Content management system for the content you'll edit",
      "Accessibility-friendly, mobile-friendly build",
      "Basic SEO, local keyword research and local competitor analysis",
      "Google Analytics and basic lead conversion tracking",
      "Google Business Profile audit",
    ],
    note: "Additional pages $200 each.",
  },
  {
    name: "Growth Website",
    price: "$6,000",
    monthly: "$750 setup + $449/mo",
    monthlyPrice: "$449/mo",
    setup: "$750 setup",
    badge: "Most popular",
    bestFor: "Growing businesses that want more content and tools to attract and convert customers.",
    /* Order screen (homepage): who it suits and its top three points. */
    bestForTags: [{ icon: "practice", label: "Practices" }, { icon: "hardhat", label: "Growing trades" }],
    highlights: ["Everything in Business, plus up to 15 pages", "Lead generation landing page and a Blog, News or Projects section", "2-hour photo session with up to 20 edited images"],
    items: [
      "Everything in the Business Website",
      "Up to 15 pages, with website copy written for SEO",
      "Room for more service and location pages",
      "One dedicated lead generation landing page, within the 15 pages",
      "Blog, News or Projects section",
      "Enhanced on-page SEO built around your keyword research",
      "Google Business Profile optimization based on your audit",
      "Lead-focused calls to action, forms and inquiry pages",
      "Extended photo session, up to 2 hours, with up to 20 edited images (in place of the Business session)",
      "Priority project scheduling",
    ],
    note: "Additional pages $200 each.",
  },
  {
    name: "Ecommerce Website",
    price: "From $6,500",
    monthly: "From $1,000 setup + $499/mo",
    monthlyPrice: "From $499/mo",
    setup: "From $1,000 setup",
    bestFor: "Shops, farms, makers and service businesses selling online.",
    /* Order screen (homepage): who it suits and its top three points. */
    bestForTags: [{ icon: "store", label: "Shops & makers" }, { icon: "farm", label: "Farm stores" }],
    highlights: ["Custom Shopify storefront design", "Setup with up to 10 products and categories", "Store training for managing orders"],
    items: [
      "Custom Shopify storefront design",
      "Shopify setup with up to 10 products",
      "Product and category setup",
      "Payment, shipping and tax configuration guidance",
      "Basic ecommerce SEO and analytics",
      "One local photo session, up to 60 minutes",
      "Store training so you can manage orders confidently",
    ],
    note: "More products, subscriptions, bookings or advanced features add to the scope. Shopify subscription, payment fees and apps are billed by the provider. The monthly plan includes managed store support.",
  },
];

/*
  Homepage order screen (/#packages): pick a business type, get a suggested
  package and page plan, choose a package, add extras, see the total.
  `suggest` is an index into `packages`. Suggestions are Brian's call: edit freely.
*/
export const order = {
  eyebrow: "Website Packages",
  title: "Find the right website for your business.",
  body: "Tell us what kind of business you run and we'll suggest a package and how many pages you'll need. Every site is custom built, and you can move up as you grow.",
  businesses: [
    { icon: "sprout", label: "Just getting started", suggest: 0, pages: "Up to 3 pages: Home, Services and Contact. Easy to grow into a Business Website later." },
    { icon: "dish", label: "Restaurant or taproom", suggest: 1, pages: "About 6 to 8 pages: Home, Menu, About, Events, Private Events or Catering, and Contact." },
    { icon: "farm", label: "Farm or agritourism", suggest: 1, pages: "About 6 to 8 pages: Home, About, What We Grow, Visit, Events and Contact." },
    { icon: "hardhat", label: "Contractor or trade", suggest: 1, pages: "8 pages: Home, About, Services, 3 service pages, a service area page and Contact." },
    { icon: "store", label: "Shop selling online", suggest: 3, pages: "A Shopify storefront with up to 10 products to start, plus About and Contact." },
    { icon: "practice", label: "Health or professional practice", suggest: 2, pages: "Up to 15 pages: Home, About, Team, Services and service pages, Locations, a blog and Contact." },
    { icon: "heart", label: "Nonprofit", suggest: 1, pages: "About 6 to 8 pages: Home, About, Programs, Events, Get Involved, Donate and Contact." },
  ] as { icon: "sprout" | "dish" | "farm" | "hardhat" | "store" | "practice" | "heart"; label: string; suggest: number; pages: string }[],
  monthlyNote:
    "a 12-month agreement that covers the build and ongoing website management. Setup is due at signing and monthly payments start at launch. Once every payment is made, the website is yours to keep or move.",
  /* Add-on prices are kept here for reference but not shown on the site. */
  addons: [
    { name: "Photo session", sub: "30, 60 or 120 minutes", price: "From $199" },
    { name: "Content management system", sub: "Already included with Business and up", price: "From $500" },
    { name: "Extra pages", sub: "Beyond what your package includes", price: "$200 each" },
    { name: "Logo and brand design", sub: "Brand Starter Package", price: "From $750" },
  ],
  images: [
    { src: "/rebel-fork-pizza-2.jpg", alt: "Two kids in a booth at Rebel Fork Kitchen behind a pan of fresh-cut pizza" },
    { src: "/the-funny-farm-tile.jpg", alt: "A Scottish Highland calf at The Funny Farm" },
  ],
};

export const included = {
  eyebrow: "Included in Every Website",
  title: "It's a lot more than just a website you get:",
  items: [
    { name: "Custom design", text: "Designed for your business from a blank page. No templates." },
    { name: "Copy written for you", text: "We interview you and write the words. You review and approve." },
    { name: "Real local photos", text: "Photos of your people, place and work, shot on location by us. Starter sites use your photos, or add a session." },
    { name: "Built for phones", text: "Most of your visitors are on a phone, so that's where we design first." },
    { name: "Search foundations", text: "Page titles and descriptions, clean headings, structured data, a sitemap and Search Console." },
    { name: "Fast and accessible", text: "Lightweight builds that load fast and work with a keyboard and screen reader." },
    { name: "Training", text: "A handoff call or in-person training, depending on your package." },
    { name: "You own it", text: "Your domain and content stay in your name. Pay once and the site is yours at launch; on a monthly plan, once the payments are done." },
  ],
};

export const terms = {
  eyebrow: "How It Works",
  title: "From free demo to launch.",
  rows: [
    { label: "Free demo", value: "Tell us about your business and we build a demo of your new homepage. You see it before you pay anything, and there's no obligation." },
    { label: "Timeline", value: "Most Business Websites launch in about six weeks and a Starter Website in about four. Growth, Ecommerce and add-ons may take longer." },
    { label: "Pay once or monthly", value: "Pay once and own it, or choose a 12-month managed plan: setup at signing, monthly payments from launch, and the site is yours after the last payment." },
    { label: "After launch", value: "30 days of support. Then run it yourself or pick one of the care plans below. Monthly plans already include website management." },
    { label: "Basic SEO", value: "Page titles and descriptions, clean headings, image alt text, an XML sitemap and Google Search Console submission." },
    { label: "Not included", value: "Domain fees, hosting or platform subscriptions, business email, Shopify, payment processing and third-party apps, billed to you by the provider." },
  ],
};

export const care = {
  eyebrow: "Care Plans",
  title: "Keep your website secure and current.",
  body: "Optional with a pay-once website. Standalone plans can be cancelled with 30 days' notice. On a monthly website plan, management is already bundled in.",
  plans: [
    {
      name: "Hosting",
      price: "$25/mo",
      sub: "or $300 a year",
      items: [
        "Hosting and technical monitoring, so the site stays up",
        "Platform, plugin and security updates as they apply",
      ],
      note: "Content updates and changes are billed hourly.",
    },
    {
      name: "Website Management",
      price: "$99/mo",
      items: [
        "Everything in Hosting",
        "Up to 30 minutes of routine content edits each month",
        "Seasonal updates and photo or portfolio refreshes using your available images",
        "A quarterly website review, plus contact form and broken link checks",
        "A 30-minute local photo session after every 12 months of paid service",
      ],
    },
    {
      name: "Website Management Plus",
      price: "$199/mo",
      items: [
        "Everything in Website Management, with up to 60 minutes of edits each month",
        "Two 60-minute local photo sessions a year, at months 6 and 12 (in place of the annual session)",
        "A monthly performance review, basic on-page SEO and Google Business Profile health checks",
        "Conversion recommendations and priority support",
      ],
    },
  ] as { name: string; price: string; sub?: string; items: string[]; note?: string }[],
  note: "Routine edits and proactive work share the monthly allowance. Unused time and photo sessions don't roll over. New pages, redesigns, advanced development and travel outside our local area are separate.",
};

export const addons = {
  eyebrow: "Add-ons",
  title: "Add what your business needs.",
  body: "Any of these can be added to a package.",
  list: [
    { label: "Additional pages", price: "$200/page" },
    { label: "Blog, news or projects section, with 2 starter posts", price: "$500" },
    { label: "Lead generation landing page", price: "From $500" },
    { label: "Content management system, so you can edit your own content", price: "From $500" },
    { label: "Online store (Shopify), up to 10 products", price: "$1,500" },
    { label: "Integrations: MLS, Google Calendar, booking tools and more", href: "/integrations", price: "From $750" },
    { label: "Photography session: 30, 60 or 120 minutes", price: "$199 / $350 / $600" },
    { label: "Conversion tracking setup", price: "From $250" },
    { label: "Google SEO, social media, email and text sign-ups", href: "/digital-marketing" },
    { label: "Logo and brand design", href: "/graphic-design", price: "From $750" },
  ],
};

export const faqs = [
  {
    question: "How does the free demo work?",
    answer:
      "Tell us about your business and we design a demo of your new homepage using your real name, details and photos. If you like it, we build the rest. If not, you owe nothing.",
  },
  {
    question: "Why not use Wix, Squarespace or GoDaddy?",
    answer:
      "You can, and for some businesses that's fine. With us you get a site designed and written for your business, real photos instead of stock, and a local person to call when something needs changing.",
  },
  {
    question: "Can I update the website myself?",
    answer:
      "Yes. Business, Growth and Ecommerce sites come with a content management system for the content you'll edit, and we train you at launch. Starter sites can add one. If you'd rather not, a care plan covers routine edits, or send us a note and we'll make the change at our hourly rate.",
  },
  {
    question: "Will my website show up on Google?",
    answer:
      "Every site is built on solid search foundations: titles, descriptions, headings, structured data, a sitemap and Search Console. Ranking also depends on your Google Business Profile and reviews, and we'll point you in the right direction on both.",
  },
  {
    question: "Who owns the website?",
    answer: "You do. Pay once and the site is yours at launch. On a monthly plan, it's yours once all 12 payments are made. Your domain and content stay in your name either way.",
  },
  {
    question: "Can we meet in person?",
    answer:
      "Yes. We're based in Greeneville and we come to you, both to learn about your business and to photograph it.",
  },
];

export const closing = {
  title: "See how your business shows up on Google.",
  body: "Get a free Google profile audit: a score, the top three things holding you back and what to fix first. No obligation, and we'll get back to you within one business day.",
  primary: { label: "Get a Free Google Profile Audit", href: "/audit" },
  secondary: { label: "Send Us a Note", href: "/contact" },
};
