/*
  DIGITAL MARKETING CONTENT (/digital-marketing).

  Services, inclusions and prices follow Brian's Official Service List
  (updated 2026-12-02). Prices shown since 2026-12-02.
*/
import type { ServicePageContent } from "./types";

export const digitalMarketing: ServicePageContent = {
  seo: {
    title: "Local SEO & Digital Marketing in Greeneville, TN",
    description:
      "Google SEO, Google Business Profile audits, local Google Ads and social media setup for small businesses in Greeneville and Greene County, Tennessee.",
  },
  header: {
    eyebrow: "Digital Marketing",
    title: "Get more leads in Greeneville with local SEO and digital marketing.",
    subtitle:
      "Local-first marketing for Greene County businesses: a stronger Google Business Profile, the right keywords, targeted Google Ads, and the accounts and tools set up properly.",
    primary: { label: "Ask About Marketing", href: "/contact?interest=local-seo#contact-form" },
    secondary: { label: "See the Services", href: "#google-seo" },
  },
  photos: {
    images: [
      { src: "/echo-station-photo-shoot.jpg", alt: "The bar at Echo Station in Greeneville, under its neon Drinks sign", caption: "Echo Station · Greeneville" },
      { src: "/the-funny-farm-tile.jpg", alt: "A Scottish Highland calf at The Funny Farm in Chuckey", caption: "The Funny Farm · Chuckey" },
    ],
    caption: "Real photos of your business make your Google profile and social posts stand out. We shoot them ourselves.",
  },
  groups: [
    {
      id: "google-seo",
      eyebrow: "Google SEO & Advertising",
      title: "Show up when people search nearby.",
      body: "A stronger Google Business Profile, the right keywords, a website built to rank, and targeted local Google Ads to bring in customers while your rankings grow.",
      services: [
        {
          name: "Google Business Profile Audit",
          price: "$150",
          bestFor: "Businesses that already have a profile and want to know what is holding it back in local search.",
          items: [
            "Full review of your profile info, categories, services, hours and photos",
            "Reviews and ratings check, with response recommendations",
            "Comparison against top local competitors in your area",
            "Prioritized list of fixes to improve your local Google ranking",
          ],
          note: "Included with Starter, Business and Growth website packages.",
          interest: "gbp-audit",
        },
        {
          name: "Google Business Profile Optimization",
          price: "$250",
          bestFor: "Businesses with a Google profile that isn't working as hard as it could.",
          note: "No profile yet? Setup and optimization together is $350.",
          interest: "gbp-optimization",
        },
        {
          name: "Local SEO Audit & Strategy",
          price: "$350",
          bestFor: "Businesses that want the whole picture of where they stand in local search, and a plan for the months ahead.",
          items: [
            "A local visibility score, with six areas graded",
            "Every finding, explained in plain English",
            "How you stack up against the businesses in your map results",
            "A phased action plan: what to do first, second and third",
          ],
          note: "Want a quick look first? Our free local search audit covers your score and top three fixes.",
          interest: "seo-audit",
        },
        {
          name: "Local SEO Plan",
          sub: "Monthly, plus $250 setup",
          price: "$350/mo",
          bestFor: "Businesses that want to steadily climb local search results and track their progress.",
          items: [
            "Organic keyword research for your services and service area",
            "On-page website optimization: page titles, headings, content and meta descriptions",
            "Google Business Profile management and optimization",
            "Local directory, competitor and keyword ranking monitoring",
            "Review strategy and recommendations",
            "Monthly reporting on keyword rankings and website traffic",
          ],
          note: "Organic SEO builds over time. New pages and major development are quoted separately.",
          interest: "local-seo",
        },
        {
          name: "Google Ads Management",
          sub: "Monthly, plus $750 setup",
          price: "$500/mo",
          bestFor: "Businesses that want calls and leads from Google now, with campaigns run and reported on for them.",
          items: [
            "Google Search Ads and Local Services Ads management, where eligible",
            "Keyword and competitor research, campaign setup, ad copy and budget recommendations",
            "Conversion tracking, ongoing optimization and monthly lead reporting",
          ],
          note: "Ad spend is paid directly to Google. New landing pages are quoted separately.",
          interest: "google-ads",
        },
        {
          name: "Local Growth Plan",
          sub: "Monthly, plus $850 setup",
          price: "$750/mo",
          bestFor: "Businesses that want local SEO and Google Ads working together under one plan.",
          items: [
            "The Local SEO Plan and Google Ads Management together",
            "One coordinated strategy across search and ads",
            "Optimization of your existing landing pages",
            "Lead quality analysis",
            "A monthly consultation and combined reporting",
          ],
          note: "Ad spend is separate. We recommend starting with 90 days. Results are not guaranteed.",
          interest: "local-growth",
        },
      ],
    },
    {
      id: "visibility",
      eyebrow: "Marketing & Visibility",
      title: "Get the basics set up right.",
      body: "Customers check your Google listing, your Facebook page and your website before they call. We make sure all three are set up and say the same thing.",
      services: [
        {
          name: "Digital Presence Setup",
          price: "$199",
          bestFor: "New businesses that need the basic online accounts and tools set up correctly.",
          items: [
            "Google Business Profile setup, including Google Reviews",
            "Domain setup guidance",
            "Business email setup guidance",
            "Basic account setup support",
          ],
          note: "Domain fees, email subscriptions and third-party platform costs are not included.",
          interest: "digital-presence",
        },
        {
          name: "Social Media Starter Kit",
          price: "$299",
          bestFor: "Businesses that need a simple, branded foundation for social media.",
          items: [
            "Profile setup or cleanup recommendations",
            "Profile image and cover image design",
            "Short business bio and about copy",
            "A suggested first post",
            "Basic content direction",
            "Link and QR code guidance",
          ],
          note: "Ongoing posting, engagement, photography and paid ads are not included.",
          interest: "social-starter",
        },
        {
          name: "Email / SMS Capture Setup",
          price: "$350",
          bestFor: "Businesses that want a way to collect email addresses and phone numbers from interested customers.",
          interest: "email-sms",
        },
      ],
    },
    {
      id: "website-marketing",
      eyebrow: "Website + Marketing Plans",
      title: "Your website and marketing on one monthly plan.",
      body: "A 24-month monthly website plan paired with the marketing that fits. Ad spend is separate. Marketing follows its own agreement, and the website payments run for the full 24 months.",
      services: [
        {
          name: "Get Established",
          sub: "Plus $299 setup",
          price: "$179/mo",
          bestFor: "A Starter Website on a monthly plan, with website management.",
          interest: "website-marketing",
        },
        {
          name: "Get Discovered",
          sub: "Plus $749 setup",
          price: "$719/mo",
          bestFor: "A Business Website on a monthly plan, plus the Local SEO Plan.",
          interest: "website-marketing",
        },
        {
          name: "Get More Customers",
          sub: "Plus $1,600 setup",
          price: "$1,199/mo",
          bestFor: "A Growth Website on a monthly plan, plus the Local Growth Plan.",
          interest: "website-marketing",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How long does local SEO take?",
      answer:
        "Organic SEO builds over time, and rankings typically improve gradually over several months. Google Ads help bring in local traffic in the meantime. For the Local Growth Plan we recommend starting with 90 days.",
    },
    {
      question: "Is the ad budget included?",
      answer: "No. Ad spend is paid directly to Google, separate from the Google Ads Management or Local Growth Plan fee.",
    },
    {
      question: "Does the Social Media Starter Kit include posting for us?",
      answer: "No. It sets up the foundation. Ongoing posting, engagement, photography and paid ads are not included.",
    },
  ],
  closing: {
    title: "Let's help more neighbors find you.",
    body: "Tell us about your business and where you'd like to be found. We'll get back to you within one business day.",
    primary: { label: "Ask About Marketing", href: "/contact?interest=local-seo#contact-form" },
    secondary: { label: "See Custom Websites", href: "/custom-websites" },
  },
};
