import type { MetadataRoute } from "next";
import { getBlogs } from "./content/blogs";
import { contentPageRoutes } from "./content/routes";
import { siteUrl } from "./content/site";

// Pick up new and edited Strapi posts on the same cadence as /blogs.
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Pages without a reliable edit date get no lastModified rather than a fake one.
  const pages = contentPageRoutes().map((route) => ({
    url: `${siteUrl}${route === "/" ? "" : route}`,
  }));

  const posts = (await getBlogs()).map((blog) => ({
    url: `${siteUrl}/blogs/${blog.slug}`,
    lastModified: blog.updatedAt ?? blog.publishedAt ?? blog.createdAt ?? undefined,
  }));

  return [...pages, ...posts];
}
