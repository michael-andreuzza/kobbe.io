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
  pick("features"),
  { href: "/docs", label: "Docs" },
  { href: "/changelog", label: "Changelog" },
  pick("ai-agents"),
  pick("compare"),
].filter((link) => link != null);
const docsPageLinks = siteNavLinks.filter(
  (link) =>
    !productIds.includes(link.id) &&
    link.id !== "install-guides" &&
    link.id !== "revenue-attribution",
);
const guideGroup = (id: string) =>
  siteMegaMenuGuideGroups.find((group) => group.id === id);

export const siteMenuColumns: SiteMenuSection[] = [
  { id: "product", title: "Product", links: productLinks },
  { id: "docs", title: "Docs", seeAllHref: "/docs", links: docsPageLinks },
  guideGroup("install"),
  guideGroup("revenue"),
  guideGroup("import"),
].filter((section) => section != null);
