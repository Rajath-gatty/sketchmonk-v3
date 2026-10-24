import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CardGrid,
  FaqBlock,
  FinalCta,
  JsonLd,
  NumbersGrid,
  PageHero,
  PageShell,
  RelatedLinks,
  SectionIntro,
} from "../../components/page-sections";
import { CapabilitiesSection } from "./capabilities-section";
import { getIndustry, industries } from "../../content/industries";
import { siteUrl } from "../../content/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);

  if (!industry) {
    return {};
  }

  return {
    title: industry.metadataTitle,
    description: industry.metadataDescription,
    alternates: {
      canonical: `/industries/${industry.slug}`,
    },
  };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustry(slug);

  if (!industry) {
    notFound();
  }

  const url = `${siteUrl}/industries/${industry.slug}`;

  return (
    <>
      <PageShell>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: industry.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Industries",
                item: `${siteUrl}/industries`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: industry.title,
                item: url,
              },
            ],
          }}
        />
        <PageHero
          eyebrow={industry.eyebrow}
          title={industry.title}
          copy={industry.description}
        />
        <CapabilitiesSection
          description={industry.description}
          systems={industry.systems}
        />
        {industry.numbers && industry.numbers.length > 0 && (
          <section className="bg-[#e8e8e5] py-24">
            <div className="site-container">
              <SectionIntro
                eyebrow=""
                title="The impact, measured"
                copy="Real outcomes from deployed systems — not projections."
              />
              <div className="mt-12">
                <NumbersGrid numbers={industry.numbers} />
              </div>
            </div>
          </section>
        )}
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="Relevant work"
              title="Client and Project Experience"
              copy="Project and client examples connected to this industry."
            />
            <div className="premium-stagger mt-10 flex flex-wrap gap-3">
              {industry.projects.map((project) => (
                <span
                  key={project}
                  className="signal-tile border border-[#20202c]/18 bg-[#f0f0ef] px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#20202c]"
                >
                  {project}
                </span>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <FaqBlock faqs={industry.faqs} />
          </div>
        </section>
        <RelatedLinks
          title="Related solutions"
          links={industry.relatedSolutions.map((solution) =>
            typeof solution === "string"
              ? { label: solution, href: `/solutions/${solution}` }
              : solution,
          )}
        />
        {industry.resultsBanner ? (
          <section
            className="relative overflow-hidden"
            style={{ backgroundColor: industry.resultsBanner.backgroundColor }}
          >
            {/* Warm gradient overlay for depth */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0,0,0,0.15) 0%, transparent 50%, rgba(255,255,255,0.08) 100%)",
              }}
            />
            {/* Subtle horizontal scan lines for texture */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(255,255,255,0.5), rgba(255,255,255,0.5) 1px, transparent 1px, transparent 4px)",
              }}
            />

            <div className="site-container relative z-10 py-16 lg:py-24">
              {/* Top row: eyebrow + counter */}
              <div className="flex items-center justify-between">
                <p className="premium-reveal flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/90">
                  <span className="inline-block h-2.5 w-2.5 bg-white/80" />
                  Results
                </p>
                <p className="premium-reveal text-sm tabular-nums text-white/50">
                  03
                </p>
              </div>

              {/* Large heading */}
              <h2 className="premium-reveal premium-delay-1 mt-10 max-w-5xl text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-4xl lg:text-7xl">
                {industry.resultsBanner.heading}
              </h2>

              {/* CTA button */}
              <div className="mt-12 lg:mt-16">
                <Link
                  href="/contact-us"
                  className="interactive-lift motion-press inline-block border border-white/70 bg-white/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-sm transition duration-300 hover:bg-white hover:text-[#20202c]"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </section>
        ) : null}
      </PageShell>
    </>
  );
}
