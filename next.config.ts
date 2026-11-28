import type { NextConfig } from "next";

// Retired or misspelled URLs that were in the sitemap or on the old site,
// mapped to the closest live page. Sent as 308s, which Google treats as 301s.
const movedPages: [source: string, destination: string][] = [
  // Solutions: typo, old aliases and retired service pages
  ["/solutions/trainning-and-learning", "/solutions/training-and-learning"],
  ["/solutions/ed-tech", "/solutions/training-and-learning"],
  ["/solutions/health-tech", "/solutions/healthcare-and-wellness"],
  ["/solutions/healthcare", "/solutions/healthcare-and-wellness"],
  ["/solutions/wellness", "/solutions/healthcare-and-wellness"],
  ["/solutions/enterprise-platforms", "/solutions/business-solutions"],
  ["/solutions/bespoke-websites", "/solutions"],

  // The previous site's /services/* pages
  ["/services/ai-and-automation", "/solutions/ai-automation"],
  ["/services/cybersecurity-product-development", "/solutions/cyber-security"],
  ["/services/building-saas-products", "/solutions/saas-products"],
  ["/services/business-solution", "/solutions/business-solutions"],
  ["/services/trainning-and-learning", "/solutions/training-and-learning"],
  ["/services/healthcare-and-wellness", "/solutions/healthcare-and-wellness"],
  ["/services/health-tech", "/solutions/healthcare-and-wellness"],
  ["/services/ecommerce-solution", "/solutions/ecommerce-solutions"],
  ["/services/bespoke-website", "/solutions"],
  ["/services/:path*", "/solutions"],

  // Project pages that no longer have a detail page
  ["/projects/security-orchestrations-tool", "/projects/cleanstart"],
  ["/projects/dex", "/projects"],
  ["/projects/cultsport-campaign-website", "/projects"],
  ["/projects/financial-management-solution", "/projects"],
  ["/projects/anscer-robotics", "/projects"],
  ["/projects/pocketbits", "/projects"],
  ["/projects/cultfit", "/projects"],
  ["/projects/quickdok", "/projects"],
];

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // The AI transformation questionnaire posts up to 10 MB of attachments
      // (see ATTACHMENTS in app/aitransformationqa/questions.ts).
      bodySizeLimit: "12mb",
    },
  },
  async redirects() {
    return [
      // sketchmonk.com is the one indexed domain. This only takes effect for
      // requests that reach this app on a .tech host; the DNS/host for
      // sketchmonk.tech must also be pointed here (or redirect with the path).
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:www\\.)?sketchmonk\\.tech" }],
        destination: "https://sketchmonk.com/:path*",
        permanent: true,
      },
      ...movedPages.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
