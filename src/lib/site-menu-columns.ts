import {
  siteMegaMenuGuideGroups,
  siteNavLinks,
} from "@/lib/site-mega-menu";

export type SiteMenuSection = {
  id: string;
  title: string;
  seeAllHref?: string;
  links: { href: string; label: string; logo?: { src: string } }[];
};

// Picks come from the list shared with the mobile panel; install and revenue
// index links are skipped since their guide groups carry a "See all" arrow.
const productIds = ["features", "ai-agents", "compare"];
const pick = (id: string) => siteNavLinks.find((link) => link.id === id);
const productLinks = [
  { href: "/changelog", label: "Changelog" },
  pick("compare"),
  { href: "/support/faq", label: "FAQ" },
  { href: "/support/contact", label: "Contact" },
].filter((link) => link != null);
const docsPageLinks = siteNavLinks.filter(
  (link) =>
    !productIds.includes(link.id) &&
    link.id !== "install-guides" &&
    link.id !== "revenue-attribution",
);
const guideGroup = (id: string) =>
  siteMegaMenuGuideGroups.find((group) => group.id === id);

/** Use case pages for the sidebar's Use cases panel, with a one-line pitch. */
export const siteUseCasePages = [
  {
    href: "/use-cases/saas",
    label: "SaaS",
    description: "See which visits turn into paying customers.",
  },
  {
    href: "/use-cases/ecommerce",
    label: "E-commerce",
    description: "Tie every order to the page and campaign that sold it.",
  },
  {
    href: "/use-cases/content",
    label: "Content and blogs",
    description: "Find the posts that still bring readers and sales.",
  },
];

/** Feature pages for the sidebar's Features panel, with a one-line pitch. */
export const siteFeaturePages = [
  {
    href: "/features/realtime",
    label: "Realtime visitors",
    description: "Who is on your site right now, and from where.",
  },
  {
    href: "/features/revenue-attribution",
    label: "Revenue attribution",
    description: "See which pages and sources lead to a sale.",
  },
  {
    href: "/features/bot-filtering",
    label: "Bot filtering",
    description: "Headless browsers and datacenter traffic stay out.",
  },
  {
    href: "/features/cookieless-analytics",
    label: "Cookieless analytics",
    description: "No cookies, no banner, nothing to consent to.",
  },
  {
    href: "/features/funnels",
    label: "Funnels and goals",
    description: "See where visitors continue or drop off.",
  },
  {
    href: "/features/error-tracking",
    label: "Error tracking",
    description: "JavaScript errors that cost you conversions.",
  },
  {
    href: "/features/web-vitals",
    label: "Core Web Vitals",
    description: "Real-user speed for every page.",
  },
  {
    href: "/features/search-console",
    label: "Search Console",
    description: "Search queries beside your traffic.",
  },
  {
    href: "/features/ai-crawlers",
    label: "AI crawlers",
    description: "How ChatGPT, Claude, and Perplexity read your site.",
  },
  {
    href: "/features/import",
    label: "Data import",
    description: "Your history from Google Analytics and 12 more.",
  },
  {
    href: "/features/ai-agents",
    label: "Ask Kobbe and AI agents",
    description: "Ask about your traffic in Kobbe or your own agent.",
  },
];

export const siteMenuColumns: SiteMenuSection[] = [
  { id: "product", title: "Product", links: productLinks },
  {
    id: "features",
    title: "Features",
    seeAllHref: "/features",
    links: siteFeaturePages.map(({ href, label }) => ({ href, label })),
  },
  {
    id: "use-cases",
    title: "Use cases",
    links: siteUseCasePages.map(({ href, label }) => ({ href, label })),
  },
  { id: "docs", title: "Docs", seeAllHref: "/docs", links: docsPageLinks },
  guideGroup("install"),
  guideGroup("revenue"),
  guideGroup("import"),
].filter((section) => section != null);
