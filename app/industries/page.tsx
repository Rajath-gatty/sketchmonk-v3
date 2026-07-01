import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteNav } from "../components/site-chrome";
import {
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
  SectionIntro,
} from "../components/page-sections";
import { industries } from "../content/industries";
import { priorityDomains, secondaryDomains, siteUrl } from "../content/site";

const industryVisuals: Record<string, string> = {
  defence: "/media/project-defence-operations.png",
  manufacturing: "/media/project-robotics-telemetry-photo.png",
  retail: "/media/project-consumer-platform-photo.png",
  healthcare: "/media/project-healthcare-workflow-photo.png",
  fintech: "/media/project-fintech-console-photo.png",
};

const visualPanels = [
  {
    label: "Mission operations",
    image: "/media/project-defence-operations.png",
  },
  {
    label: "Automation loops",
    image: "/media/project-enterprise-platform-photo.png",
  },
  {
    label: "Decision consoles",
    image: "/media/project-fintech-console-photo.png",
  },
] as const;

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
          <div className="site-container">
            <div className="grid gap-12 lg:grid-cols-2">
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

            <div className="mt-16 grid border-y border-[#20202c]/16 lg:grid-cols-3">
              {visualPanels.map((panel, index) => (
                <figure
                  key={panel.label}
                  className="group border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 lg:border-b-0 lg:border-r lg:border-[#20202c]/16 lg:last:border-r-0"
                >
                  <div className="relative min-h-64 overflow-hidden bg-[#101018]">
                    <Image
                      src={panel.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      unoptimized
                    />
                  </div>
                  <figcaption className="mt-5 flex items-center justify-between text-sm text-[#20202c]/62">
                    <span>/0.{index + 1}</span>
                    <span>{panel.label}</span>
                  </figcaption>
                </figure>
              ))}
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
            <div className="mt-12 grid border-y border-[#20202c]/16 md:grid-cols-2 xl:grid-cols-3">
              {industries.map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="group border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(3n)]:border-r-0"
                >
                  <div className="relative min-h-52 overflow-hidden bg-[#101018]">
                    <Image
                      src={industryVisuals[industry.slug]}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      unoptimized
                    />
                  </div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-[#6843e6]">
                    {industry.eyebrow}
                  </p>
                  <h3 className="mt-10 text-2xl font-normal leading-tight text-[#20202c]">
                    {industry.title}
                  </h3>
                  <p className="mt-5 leading-7 text-[#626268]">
                    {industry.description}
                  </p>
                  <span className="mt-8 inline-block text-sm text-[#20202c]/38 transition duration-500 group-hover:translate-x-1 group-hover:text-[#6843e6]">
                    -&gt;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <FinalCta />
        <SiteFooter />
      </PageShell>
    </>
  );
}

