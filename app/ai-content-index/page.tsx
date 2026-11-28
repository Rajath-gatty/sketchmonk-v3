import { pageMetadata } from "../content/metadata";
import Link from "next/link";
import { JsonLd, PageHero, PageShell, SectionIntro } from "../components/page-sections";
import { contentPageRoutes } from "../content/routes";
import { breadcrumbSchema } from "../content/schema";
import { aiResourceRoutes } from "../content/site";

export const metadata = pageMetadata({
  path: "/ai-content-index",
  title: "AI Content Index | Sketchmonk",
  description:
    "Human and machine-readable index of Sketchmonk pages, AI-agent markdown resources, portfolio proof, services, and FAQs.",
});

const resourceDescriptions: Record<string, string> = {
  "/llms.txt": "Fast summary for LLM and AI-agent discovery.",
  "/static-content.md": "Static company, services, projects, and contact summary.",
  "/ai-services.md": "Machine-readable services and solutions guide.",
  "/ai-portfolio.md": "Machine-readable project proof and portfolio guide.",
  "/ai-faq.md": "Answer-engine ready FAQ about Sketchmonk.",
};

export default function AiContentIndexPage() {
  const machineRoutes = aiResourceRoutes;
  const humanRoutes = contentPageRoutes();

  return (
    <>
      <PageShell>
        <JsonLd
          data={breadcrumbSchema([{ name: "AI Content Index", path: "/ai-content-index" }])}
        />
        <PageHero
          eyebrow="AI content index"
          title="Crawlable resources for search engines and AI agents."
          copy="This page makes Sketchmonk's core entity, capability, project, and FAQ resources easy to discover."
        />
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container grid gap-12 lg:grid-cols-2">
            <div>
              <SectionIntro
                eyebrow="Machine-readable"
                title="AI Resources"
                copy="Markdown and plain-text resources designed to summarize Sketchmonk accurately for answer engines."
              />
              <div className="premium-stagger mt-10 grid border-y border-[#20202c]/16">
                {machineRoutes.map((route) => (
                  <Link
                    key={route}
                    href={route}
                    className="interactive-card premium-sheen motion-press border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 transition duration-300 hover:bg-[#f7f7f4]"
                  >
                    <p className="text-sm font-semibold text-[var(--signal-contrast)]">
                      {route}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-[#626268]">
                      {resourceDescriptions[route]}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <SectionIntro
                eyebrow="Human-readable"
                title="Site Pages"
                copy="Primary pages that define Sketchmonk's solutions, proof, industries, and company entity."
              />
              <div className="premium-stagger mt-10 grid border-y border-[#20202c]/16 sm:grid-cols-2">
                {humanRoutes.map((route) => (
                  <Link
                    key={route}
                    href={route}
                    className="interactive-card premium-sheen motion-press border-b border-[#20202c]/16 bg-[#f0f0ef] px-4 py-3 text-sm text-[#20202c] transition duration-300 hover:bg-[#f7f7f4] hover:text-[var(--signal-contrast)] sm:border-r sm:border-[#20202c]/16 sm:[&:nth-child(2n)]:border-r-0"
                  >
                    {route === "/" ? "Home" : route}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </PageShell>
    </>
  );
}

