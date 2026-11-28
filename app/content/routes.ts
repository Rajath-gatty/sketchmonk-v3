import { industries, industries2 } from "./industries";
import { projects } from "./projects";
import { staticPageRoutes } from "./site";
import { solutions } from "./solutions";

// /industries/health still renders the FinTech entry's copy, so it stays out of
// the sitemap until it has content of its own.
const unlistedIndustrySlugs = new Set(["health"]);

/**
 * Every indexable HTML page whose content lives in this repo, as site-relative
 * paths. Blog posts come from Strapi and are added by the sitemap itself.
 */
export function contentPageRoutes(): string[] {
  const industrySlugs = new Set(
    [...industries, ...industries2]
      .map((industry) => industry.slug)
      .filter((slug) => !unlistedIndustrySlugs.has(slug)),
  );

  return [
    ...staticPageRoutes,
    ...solutions.map((solution) => `/solutions/${solution.slug}`),
    ...projects.map((project) => `/projects/${project.slug}`),
    ...[...industrySlugs].map((slug) => `/industries/${slug}`),
  ];
}
