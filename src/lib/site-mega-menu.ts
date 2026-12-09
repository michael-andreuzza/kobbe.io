import astroLogo from "@/images/brands/astro.svg";
import chargebeeLogo from "@/images/brands/chargebee.svg";
import cloudflareLogo from "@/images/brands/cloudflare.svg";
import creemLogo from "@/images/brands/creem.svg";
import datafastLogo from "@/images/brands/datafast.svg";
import fathomLogo from "@/images/brands/fathom.svg";
import googleAnalyticsLogo from "@/images/brands/googleanalytics.svg";
import gumroadLogo from "@/images/brands/gumroad.svg";
import framerLogo from "@/images/brands/framer.svg";
import lovableLogo from "@/images/brands/lovable.svg";
import matomoLogo from "@/images/brands/matomo.svg";
import mollieLogo from "@/images/brands/mollie.svg";
import nextjsLogo from "@/images/brands/nextjs.svg";
import paddleLogo from "@/images/brands/paddle.svg";
import pirschLogo from "@/images/brands/pirsch.svg";
import ahrefsLogo from "@/images/brands/ahrefs.svg";
import razorpayLogo from "@/images/brands/razorpay.svg";
import rybbitLogo from "@/images/brands/rybbit.svg";
import vercelLogo from "@/images/brands/vercel.svg";
import plausibleLogo from "@/images/brands/plausible.svg";
import polarLogo from "@/images/brands/polar.svg";
import posthogLogo from "@/images/brands/posthog.svg";
import revenuecatLogo from "@/images/brands/revenuecat.svg";
import shopifyLogo from "@/images/brands/shopify.svg";
import simpleAnalyticsLogo from "@/images/brands/simpleanalytics.svg";
import stripeLogo from "@/images/brands/stripe.svg";
import umamiLogo from "@/images/brands/umami.svg";
import v0Logo from "@/images/brands/v0.svg";
import vueLogo from "@/images/brands/vue.svg";
import webflowLogo from "@/images/brands/webflow.svg";
import whopLogo from "@/images/brands/whop.svg";
import wooLogo from "@/images/brands/woo.svg";
import wordpressLogo from "@/images/brands/wordpress.svg";

export type MegaMenuLink = {
  id: string;
  href: string;
  label: string;
  description?: string;
  target?: string;
  rel?: string;
};

export type MegaMenuGuideLink = {
  id: string;
  href: string;
  label: string;
  logo: { src: string; alt: string };
};

export type MegaMenuGuideGroup = {
  id: string;
  title: string;
  seeAllHref: string;
  links: MegaMenuGuideLink[];
};

function byLabel(links: MegaMenuGuideLink[]) {
  return [...links].sort((a, b) => a.label.localeCompare(b.label));
}

/**
 * Compact logo grids in the desktop mega menu: the most-used platforms per
 * guide family, capped at 8 so the panel stays scannable. The full lists live
 * on each "See all" index page.
 */
export const siteMegaMenuGuideGroups: MegaMenuGuideGroup[] = [
  {
    id: "install",
    title: "Installation guides",
    seeAllHref: "/docs/installation-guides",
    links: byLabel([
      { id: "install-astro", href: "/docs/install-astro", label: "Astro", logo: { src: astroLogo.src, alt: "Astro logo" } },
      { id: "install-framer", href: "/docs/install-framer", label: "Framer", logo: { src: framerLogo.src, alt: "Framer logo" } },
      { id: "install-lovable", href: "/docs/install-lovable", label: "Lovable", logo: { src: lovableLogo.src, alt: "Lovable logo" } },
      { id: "install-nextjs", href: "/docs/install-nextjs", label: "Next.js", logo: { src: nextjsLogo.src, alt: "Next.js logo" } },
      { id: "install-shopify", href: "/docs/install-shopify", label: "Shopify", logo: { src: shopifyLogo.src, alt: "Shopify logo" } },
      { id: "install-vercel-v0", href: "/docs/install-vercel-v0", label: "Vercel v0", logo: { src: v0Logo.src, alt: "Vercel v0 logo" } },
      { id: "install-vue", href: "/docs/install-vue", label: "Vue.js", logo: { src: vueLogo.src, alt: "Vue.js logo" } },
      { id: "install-webflow", href: "/docs/install-webflow", label: "Webflow", logo: { src: webflowLogo.src, alt: "Webflow logo" } },
      { id: "install-wordpress", href: "/docs/install-wordpress", label: "WordPress", logo: { src: wordpressLogo.src, alt: "WordPress logo" } },
    ]).slice(0, 8),
  },
  {
    id: "revenue",
    title: "Revenue attribution",
    seeAllHref: "/docs/revenue-attribution",
    links: byLabel([
      { id: "revenue-creem", href: "/docs/revenue-attribution-creem", label: "Creem", logo: { src: creemLogo.src, alt: "Creem logo" } },
      { id: "revenue-mollie", href: "/docs/revenue-attribution-mollie", label: "Mollie", logo: { src: mollieLogo.src, alt: "Mollie logo" } },
      { id: "revenue-paddle", href: "/docs/revenue-attribution-paddle", label: "Paddle", logo: { src: paddleLogo.src, alt: "Paddle logo" } },
      { id: "revenue-polar", href: "/docs/revenue-attribution-polar", label: "Polar", logo: { src: polarLogo.src, alt: "Polar logo" } },
      { id: "revenue-revenuecat", href: "/docs/revenue-attribution-revenuecat", label: "RevenueCat", logo: { src: revenuecatLogo.src, alt: "RevenueCat logo" } },
      { id: "revenue-shopify", href: "/docs/revenue-attribution-shopify", label: "Shopify", logo: { src: shopifyLogo.src, alt: "Shopify logo" } },
      { id: "revenue-stripe", href: "/docs/revenue-attribution-stripe", label: "Stripe", logo: { src: stripeLogo.src, alt: "Stripe logo" } },
      { id: "revenue-whop", href: "/docs/revenue-attribution-whop", label: "Whop", logo: { src: whopLogo.src, alt: "Whop logo" } },
      { id: "revenue-woocommerce", href: "/docs/revenue-attribution-woocommerce", label: "WooCommerce", logo: { src: wooLogo.src, alt: "WooCommerce logo" } },
      { id: "revenue-gumroad", href: "/docs/revenue-attribution-gumroad", label: "Gumroad", logo: { src: gumroadLogo.src, alt: "Gumroad logo" } },
      { id: "revenue-chargebee", href: "/docs/revenue-attribution-chargebee", label: "Chargebee", logo: { src: chargebeeLogo.src, alt: "Chargebee logo" } },
      { id: "revenue-razorpay", href: "/docs/revenue-attribution-razorpay", label: "Razorpay", logo: { src: razorpayLogo.src, alt: "Razorpay logo" } },
    ]),
  },
  {
    id: "import",
    title: "Import your data",
    seeAllHref: "/docs/import-analytics-data",
    links: byLabel([
      { id: "import-datafast", href: "/docs/import-from-datafast", label: "DataFast", logo: { src: datafastLogo.src, alt: "DataFast logo" } },
      { id: "import-fathom", href: "/docs/import-from-fathom", label: "Fathom", logo: { src: fathomLogo.src, alt: "Fathom logo" } },
      { id: "import-plausible", href: "/docs/import-from-plausible", label: "Plausible", logo: { src: plausibleLogo.src, alt: "Plausible logo" } },
      { id: "import-umami", href: "/docs/import-from-umami", label: "Umami", logo: { src: umamiLogo.src, alt: "Umami logo" } },
      { id: "import-google-analytics", href: "/docs/import-from-google-analytics", label: "Google Analytics", logo: { src: googleAnalyticsLogo.src, alt: "Google Analytics logo" } },
      { id: "import-matomo", href: "/docs/import-from-matomo", label: "Matomo", logo: { src: matomoLogo.src, alt: "Matomo logo" } },
      { id: "import-simple-analytics", href: "/docs/import-from-simple-analytics", label: "Simple Analytics", logo: { src: simpleAnalyticsLogo.src, alt: "Simple Analytics logo" } },
      { id: "import-posthog", href: "/docs/import-from-posthog", label: "PostHog", logo: { src: posthogLogo.src, alt: "PostHog logo" } },
      { id: "import-cloudflare", href: "/docs/import-from-cloudflare-web-analytics", label: "Cloudflare", logo: { src: cloudflareLogo.src, alt: "Cloudflare logo" } },
      { id: "import-pirsch", href: "/docs/import-from-pirsch", label: "Pirsch", logo: { src: pirschLogo.src, alt: "Pirsch logo" } },
      { id: "import-rybbit", href: "/docs/import-from-rybbit", label: "Rybbit", logo: { src: rybbitLogo.src, alt: "Rybbit logo" } },
      { id: "import-vercel", href: "/docs/import-from-vercel", label: "Vercel", logo: { src: vercelLogo.src, alt: "Vercel logo" } },
      { id: "import-ahrefs", href: "/docs/import-from-ahrefs", label: "Ahrefs", logo: { src: ahrefsLogo.src, alt: "Ahrefs logo" } },
    ]),
  },
];

export const APP_DEMO_URL = "https://app.kobbe.io/demo/kobbe-studio";
export const APP_SIGNIN_URL = "https://app.kobbe.io";
export const APP_SIGNUP_URL = "https://app.kobbe.io/signup";

/**
 * The curated nav picks, shared by the desktop mega menu and the mobile
 * panel. Pricing and the live demo live in the nav pills; the long
 * per-platform guide lists stay on their index pages (and in docs search).
 */
export const siteNavLinks: MegaMenuLink[] = [
  {
    id: "features",
    href: "/features",
    label: "All features",
    description: "Everything Kobbe does, in one place.",
  },
  {
    id: "add-tracker",
    href: "/docs/add-the-tracker",
    label: "Add the tracker",
    description: "Copy the snippet and verify pageviews.",
  },
  {
    id: "install-guides",
    href: "/docs/installation-guides",
    label: "Installation guides",
    description: "Astro, Next.js, Framer, Shopify, Webflow, and more.",
  },
  {
    id: "revenue-attribution",
    href: "/docs/revenue-attribution",
    label: "Revenue attribution",
    description: "Connect Stripe, Polar, Paddle, Shopify, and more.",
  },
  {
    id: "funnels",
    href: "/docs/funnels",
    label: "Funnels",
    description: "See where visitors drop off step by step.",
  },
  {
    id: "conversions",
    href: "/docs/conversions",
    label: "Conversions",
    description: "Track goals without wiring every click.",
  },
  {
    id: "realtime",
    href: "/docs/realtime-visitors",
    label: "Realtime visitors",
    description: "Watch live traffic and recent events.",
  },
  {
    id: "custom-events",
    href: "/docs/custom-events",
    label: "Custom events",
    description: "Track clicks, signups, downloads, and purchases.",
  },
  {
    id: "utm-campaigns",
    href: "/docs/utm-campaigns",
    label: "UTM campaigns",
    description: "Traffic and conversions per marketing campaign.",
  },
  {
    id: "bot-filtering",
    href: "/docs/bot-filtering",
    label: "Bot filtering",
    description: "How bots, scrapers, and headless browsers get dropped.",
  },
  {
    id: "search-console",
    href: "/docs/search-console",
    label: "Search Console",
    description: "Google search queries and clicks beside your traffic.",
  },
  {
    id: "web-vitals",
    href: "/docs/performance-web-vitals",
    label: "Web Vitals",
    description: "Real-user performance by page, device, and country.",
  },
  {
    id: "ai-crawlers",
    href: "/docs/ai-crawlers",
    label: "AI crawlers",
    description: "See how AI tools read your pages.",
  },
  {
    id: "traffic-alerts",
    href: "/docs/traffic-alerts",
    label: "Traffic alerts",
    description: "Email alerts for spikes, drops, and stopped sales.",
  },
  {
    id: "ask-kobbe",
    href: "/docs/ask-kobbe",
    label: "Ask Kobbe",
    description: "Chat with your analytics using your own AI key.",
  },
  {
    id: "ai-agents",
    href: "/docs/ai-agents",
    label: "AI agents",
    description: "Ask Claude or Cursor about your stats.",
  },
  {
    id: "compare",
    href: "/compare",
    label: "Compare",
    description: "Kobbe next to other analytics tools.",
  },
];
