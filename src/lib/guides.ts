import { toolsData } from "./core";
import { getAllGuideArticles } from "./guideArticles";

export interface Guide {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageSrc: string;
  href: string;
  author: string;
  date: string;
  readTime: string;
}

const DEFAULT_GUIDE_IMAGE = "/assets/images/crm.jpg";

const transformToolsToGuides = (): Guide[] => {
  return toolsData.map((tool) => ({
    id: tool.id,
    slug: tool.slug,
    title: tool.title,
    description: tool.description,
    imageSrc: tool.imageSrc,
    href: `/guides/${tool.slug}`,
    author: "SPACE AI Team",
    date: "2026-04-30",
    readTime: "5 min read",
  }));
};

const transformArticlesToGuides = (): Guide[] => {
  return getAllGuideArticles().map((article) => ({
    id: `article-${article.slug}`,
    slug: article.slug,
    title: article.title,
    description: article.description,
    imageSrc: article.imageSrc || DEFAULT_GUIDE_IMAGE,
    href: `/guides/${article.slug}`,
    author: "SPACE AI Team",
    date: "2026-04-30",
    readTime: article.readTime,
  }));
};

const mergeGuidesBySlug = (...groups: Guide[][]): Guide[] => {
  const merged = new Map<string, Guide>();

  groups.flat().forEach((guide) => {
    if (!merged.has(guide.slug)) {
      merged.set(guide.slug, guide);
    }
  });

  return Array.from(merged.values());
};

// Slugs whose /guides/<slug> URL 308-redirects elsewhere (see next.config.mjs
// redirects()). Hub/search cards must link straight to the destination — a link
// to the redirect source costs an extra hop (SEO internal-link audit, Task 4.3).
const HREF_OVERRIDES: Record<string, string> = {
  "space-bim": "/core/space-bim/",
  "e-sign": "/core/e-sign/",
  "ai-lean-construction-platform": "/core/ai-lean-construction-platform/",
  "custom-workstreams": "/core/custom-workstreams/",
  "construction-tender-management-software": "/core/construction-tender-management-software/",
  "space-connectors": "/core/space-connectors/",
  "designer-workspace": "/guides/designer/",
  "environmental-impact-analysis-ai": "/guides/ai-construction-management-complete-guide/",
  "ultimate-construction-project-management-guide": "/guides/ultimate-construction-management-guide/",
};

const withCanonicalHref = (guide: Guide): Guide =>
  HREF_OVERRIDES[guide.slug] ? { ...guide, href: HREF_OVERRIDES[guide.slug] } : guide;

export const guidesData: Guide[] = mergeGuidesBySlug(
  transformToolsToGuides(),
  transformArticlesToGuides()
).map(withCanonicalHref);

export const getAllGuides = () => guidesData;

export const getGuideBySlug = (slug: string) => {
  return guidesData.find((guide) => guide.slug === slug);
};
