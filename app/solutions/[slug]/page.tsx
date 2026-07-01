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
import { company, siteUrl } from "../../content/site";
import { getSolution, solutions } from "../../content/solutions";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);

  if (!solution) {
    return {};
  }

  return {
    title: solution.metadataTitle,
    description: solution.metadataDescription,
    alternates: {
      canonical: `/solutions/${solution.slug}`,
    },
  };
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const solution = getSolution(slug);

  if (!solution) {
    notFound();
  }

  const url = `${siteUrl}/solutions/${solution.slug}`;

  return (
    <>
      <SiteNav />
      <PageShell>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: solution.title,
            provider: {
              "@type": "Organization",
              name: company.name,
              url: siteUrl,
            },
            areaServed: "Global",
            serviceType: solution.title,
            description: solution.metadataDescription,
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
                name: "Solutions",
                item: `${siteUrl}/solutions`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: solution.title,
                item: url,
              },
            ],
          }}
        />
        <PageHero
          eyebrow={solution.eyebrow}
          title={solution.title}
          copy={solution.summary}
        />
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="What we build"
              title="Operational Product Surfaces"
              copy={solution.description}
            />
            <div className="mt-12">
              <CardGrid
                cards={solution.whatWeBuild.map((item) => ({
                  title: item,
                  description:
                    "Designed and engineered as part of a secure product system with clear ownership, roles, and operating context.",
                }))}
              />
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="Principles"
              title="How We Design For Stakes"
              copy="The design system is shaped around speed, reliability, confidence, and careful handling of sensitive context."
            />
            <div className="mt-12 grid border-y border-[#20202c]/16 md:grid-cols-2">
              {solution.principles.map((principle) => (
                <div
                  key={principle}
                  className="border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 text-lg font-normal text-[#20202c] md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0"
                >
                  {principle}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="Relevant work"
              title="Relevant Experience"
              copy="Client and project experience connected to this capability area."
            />
            <div className="mt-10 flex flex-wrap gap-3">
              {solution.proof.map((item) => (
                <span
                  key={item}
                  className="border border-[#20202c]/18 bg-[#f0f0ef] px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#20202c]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] pb-24">
          <div className="site-container">
            <FaqBlock faqs={solution.faqs} />
          </div>
        </section>
        <RelatedLinks
          title="Related projects"
          links={solution.relatedProjects.map((project) => ({
            label: project,
            href: `/projects/${project}`,
          }))}
        />
        <FinalCta />
        <SiteFooter />
      </PageShell>
    </>
  );
}

