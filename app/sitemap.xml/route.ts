import { publicRoutes, siteUrl } from "../content/site";

export function GET() {
  const lastmod = new Date().toISOString();
  const urls = publicRoutes
    .map(
      (route) => `  <url>
    <loc>${siteUrl}${route}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${route === "/" ? "1.00" : "0.80"}</priority>
  </url>`,
    )
    .join("\n");

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
    },
  });
}

