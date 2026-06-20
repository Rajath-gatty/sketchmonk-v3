import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteNav } from "../components/site-chrome";
import { PageHero, PageShell, SectionIntro } from "../components/page-sections";
import { publicRoutes } from "../content/site";

export const metadata: Metadata = {
  title: "AI Content Index | Sketchmonk",
  description:
    "Human and machine-readable index of Sketchmonk pages, AI-agent markdown resources, portfolio proof, services, and FAQs.",
};

const resourceDescriptions: Record<string, string> = {
  "/llms.txt": "Fast summary for LLM and AI-agent discovery.",
  "/static-content.md": "Static company, services, projects, and contact summary.",
  "/ai-services.md": "Machine-readable services and solutions guide.",
  "/ai-portfolio.md": "Machine-readable project proof and portfolio guide.",
  "/ai-faq.md": "Answer-engine ready FAQ about Sketchmonk.",
};

export default function AiContentIndexPage() {
  const machineRoutes = publicRoutes.filter((route) => route.endsWith(".md") || route.endsWith(".txt"));
  const humanRoutes = publicRoutes.filter((route) => !route.endsWith(".md") && !route.endsWith(".txt"));

  return (
    <>
      <SiteNav />
      <PageShell>
        <PageHero
          eyebrow="AI content index"
          title="Crawlable resources for search engines and AI agents."
          copy="This page makes Sketchmonk's core entity, capability, project, and FAQ resources easy to discover."
        />
        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
            <div>
              <SectionIntro
                eyebrow="Machine-readable"
                title="AI Resources"
                copy="Markdown and plain-text resources designed to summarize Sketchmonk accurately for answer engines."
              />
              <div className="mt-10 grid gap-4">
                {machineRoutes.map((route) => (
                  <Link
                    key={route}
                    href={route}
                    className="rounded-lg border border-white/10 bg-[var(--panel)] p-5 transition hover:border-[var(--signal)]/40"
                  >
                    <p className="font-mono text-sm text-[var(--signal)]">
                      {route}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-zinc-400">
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
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {humanRoutes.map((route) => (
                  <Link
                    key={route}
                    href={route}
                    className="border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-300 transition hover:border-white hover:text-white"
                  >
                    {route === "/" ? "Home" : route}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
        <SiteFooter />
      </PageShell>
    </>
  );
}

