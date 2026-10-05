import { siteUrl } from "../content/site";

export function GET() {
  return new Response(`User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
    },
  });
}

