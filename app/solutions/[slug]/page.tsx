import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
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
  return solutions.flatMap((solution) => [
    { slug: solution.slug },
    ...(solution.aliases ?? []).map((slug) => ({ slug })),
  ]);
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
        <section className="bg-[#e8e8e5] pb-24">
          <div className="site-container">
            <div className="premium-reveal premium-media relative min-h-[24rem] overflow-hidden bg-[#101018]">
              <Image
                src={solution.heroImage}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
                priority
                unoptimized
              />
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="Rationale"
              title={solution.rationale.title}
              copy={solution.rationale.copy}
            />
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="Offerings"
              title="What We Build"
              copy={solution.description}
            />
            <div className="mt-12">
              <CardGrid cards={solution.offerings} />
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="Priorities"
              title="Build Principles"
              copy="Each service is shaped around the practical priorities that make the product usable, reliable, and ready for real teams."
            />
            <div className="premium-stagger mt-12 grid border-y border-[#20202c]/16 md:grid-cols-2">
              {solution.priorities.map((priority) => (
                <div
                  key={priority.title}
                  className="signal-tile border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0"
                >
                  <h3 className="text-lg font-normal text-[#20202c]">
                    {priority.title}
                  </h3>
                  <p className="mt-4 leading-7 text-[#626268]">
                    {priority.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="Why choose Sketchmonk"
              title="Why Teams Bring This Work To Us"
              copy="Sketchmonk combines product thinking, interface craft, and engineering judgment for service lines that need more than surface-level delivery."
            />
            <div className="mt-12">
              <CardGrid cards={solution.whyChoose} />
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="Featured work"
              title="Related Proof"
              copy="Public work signals connected to this service area."
            />
            <div className="mt-12">
              <CardGrid cards={solution.featuredWorks} />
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
      </PageShell>
    </>
  );
}

