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
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6843e6]">
                High-stakes domains
              </p>
              <div className="mt-5 grid border-y border-[#20202c]/16">
                {priorityDomains.map((domain) => (
                  <div
                    key={domain}
                    className="border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 text-xl font-normal text-[#20202c] last:border-b-0"
                  >
                    {domain}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6843e6]">
                Enterprise domains
              </p>
              <div className="mt-5 grid border-y border-[#20202c]/16 sm:grid-cols-2">
                {secondaryDomains.map((domain) => (
                  <div
                    key={domain}
                    className="border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 text-[#20202c] sm:border-r sm:border-[#20202c]/16 sm:[&:nth-child(2n)]:border-r-0"
                  >
                    {domain}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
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

