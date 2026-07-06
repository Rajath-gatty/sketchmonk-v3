import type { Metadata } from "next";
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
          eyebrow="Services"
          title="Technology services built around AI, security, platforms, commerce, learning, health, and bespoke web experiences."
          copy="Sketchmonk turns public service strengths from the live site into crawlable inner pages with clear offerings, build principles, proof, and related work."
        />
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="Capability map"
              title="Engineering Tracks"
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
      </PageShell>
    </>
  );
}

