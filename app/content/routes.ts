import { allIndustries } from "./industries";
import { projects } from "./projects";
import { staticPageRoutes } from "./site";
import { solutions } from "./solutions";

/**
 * Every indexable HTML page whose content lives in this repo, as site-relative
 * paths. Blog posts come from Strapi and are added by the sitemap itself.
 */
export function contentPageRoutes(): string[] {
  return [
    ...staticPageRoutes,
    ...solutions.map((solution) => `/solutions/${solution.slug}`),
    ...projects.map((project) => `/projects/${project.slug}`),
    ...allIndustries.map((industry) => `/industries/${industry.slug}`),
  ];
}
