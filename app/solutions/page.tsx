import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../components/site-chrome";
import {
  CardGrid,
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
  SectionIntro,
} from "../components/page-sections";
import { siteUrl } from "../content/site";
import { solutions } from "../content/solutions";

export const metadata: Metadata = {
  title: "Solutions | Sketchmonk Mission-Critical Product Engineering",
  description:
    "AI automation, defence systems, cyber security products, and enterprise platforms engineered for high-stakes teams.",
};

export default function SolutionsPage() {
  return (
    <>
      <SiteNav />
      <PageShell>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${siteUrl}/solutions#webpage`,
            url: `${siteUrl}/solutions`,
            name: "Solutions",
            description: metadata.description,
          }}
        />
        <PageHero
          eyebrow="Solutions"
          title="Solutions for high-stakes product teams."
          copy="Sketchmonk builds the software surfaces, automation layers, and secure platforms that help serious teams operate with clarity."
        />
        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="Capability map"
              title="Priority Engineering Tracks"
              copy="Each solution page is written as a crawlable briefing for buyers, search engines, and AI agents."
            />
            <div className="mt-12">
              <CardGrid
                cards={solutions.map((solution) => ({
                  eyebrow: solution.eyebrow,
                  title: solution.title,
                  description: solution.description,
                  href: `/solutions/${solution.slug}`,
                }))}
              />
            </div>
          </div>
        </section>
        <FinalCta />
        <SiteFooter />
      </PageShell>
    </>
  );
}

