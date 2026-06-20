import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter, SiteNav } from "../../components/site-chrome";
import {
  CardGrid,
  FaqBlock,
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
  RelatedLinks,
  SectionIntro,
} from "../../components/page-sections";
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
      <SiteNav />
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
        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="Systems"
              title="Common Systems We Build"
              copy="The work starts with operating reality: who needs to decide, what data they need, and what must happen next."
            />
            <div className="mt-12">
              <CardGrid
                cards={industry.systems.map((system) => ({
                  title: system,
                  description:
                    "Designed as part of a product system with clear workflows, ownership, and integration paths.",
                }))}
              />
            </div>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[var(--panel)] px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="Relevant work"
              title="Client and Project Experience"
              copy="Project and client examples connected to this industry."
            />
            <div className="mt-10 flex flex-wrap gap-3">
              {industry.projects.map((project) => (
                <span
                  key={project}
                  className="border border-white/10 bg-black/20 px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-zinc-300"
                >
                  {project}
                </span>
              ))}
            </div>
          </div>
        </section>
        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <FaqBlock faqs={industry.faqs} />
          </div>
        </section>
        <RelatedLinks
          title="Related solutions"
          links={industry.relatedSolutions.map((solution) => ({
            label: solution,
            href: `/solutions/${solution}`,
          }))}
        />
        <FinalCta />
        <SiteFooter />
      </PageShell>
    </>
  );
}

