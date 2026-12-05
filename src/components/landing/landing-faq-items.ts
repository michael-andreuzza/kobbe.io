import {
  pricingFaqItems,
  type PricingFaqItem,
} from "@/components/sections/pricing/pricing-faq-items";

const shared = (id: (typeof pricingFaqItems)[number]["id"]): PricingFaqItem =>
  pricingFaqItems.find((item) => item.id === id)!;

/** Questions people ask before they sign up, then the billing basics. */
export const landingFaqItems: ReadonlyArray<PricingFaqItem> = [
  {
    id: "platforms",
    question: "Will it work with my site?",
    answer:
      "If your site can add a script tag, yes. There are step-by-step guides for 22 platforms, including WordPress, Shopify, Webflow, Framer, Next.js, Astro, and Google Tag Manager.",
  },
  {
    id: "import",
    question: "Can I bring my data from another tool?",
    answer:
      "Yes. Import your history from Google Analytics, Plausible, PostHog, Fathom, Umami, Matomo, Cloudflare Web Analytics, Vercel Web Analytics, Rybbit, Ahrefs Web Analytics, Pirsch, Simple Analytics, or DataFast. By default Kobbe only fills the days before your first Kobbe pageview, so nothing gets overwritten. Funnels, realtime, and revenue attribution start from live Kobbe data.",
  },
  shared("cookie-banner"),
  shared("trial"),
  shared("over-limit"),
];
