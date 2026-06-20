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
import { industries } from "../content/industries";
import { priorityDomains, secondaryDomains, siteUrl } from "../content/site";

export const metadata: Metadata = {
  title: "Industries | Sketchmonk High-Stakes Product Engineering",
  description:
    "Defence and public-sector systems, cyber security, AI automation, robotics, manufacturing operations, retail, healthcare, and FinTech product engineering.",
};

export default function IndustriesPage() {
  return (
    <>
      <SiteNav />
      <PageShell>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${siteUrl}/industries#webpage`,
            url: `${siteUrl}/industries`,
            name: "Industries",
            description: metadata.description,
          }}
        />
        <PageHero
          eyebrow="Industries"
          title="Product engineering for operational domains."
          copy="Sketchmonk builds for defence, cyber security, AI automation, robotics, and industrial systems while supporting proven work across commerce, healthcare, FinTech, and SaaS."
        />
        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--signal)]">
                High-stakes domains
              </p>
              <div className="mt-5 grid gap-4">
                {priorityDomains.map((domain) => (
                  <div
                    key={domain}
                    className="rounded-lg border border-[var(--signal)]/25 bg-[#0f1516] p-5 text-xl font-semibold text-white"
                  >
                    {domain}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
                Enterprise domains
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {secondaryDomains.map((domain) => (
                  <div
                    key={domain}
                    className="border border-white/10 bg-white/[0.03] p-5 text-zinc-300"
                  >
                    {domain}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[var(--panel)] px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="Industry pages"
              title="Crawlable Domain Briefings"
              copy="Each industry page links proof, systems, solutions, and FAQs into a focused entity page."
            />
            <div className="mt-12">
              <CardGrid
                cards={industries.map((industry) => ({
                  eyebrow: industry.eyebrow,
                  title: industry.title,
                  description: industry.description,
                  href: `/industries/${industry.slug}`,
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

