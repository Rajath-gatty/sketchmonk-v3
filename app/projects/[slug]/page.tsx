import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteFooter, SiteNav } from "../../components/site-chrome";
import {
  CardGrid,
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
  RelatedLinks,
  SectionIntro,
} from "../../components/page-sections";
import { company, siteUrl } from "../../content/site";
import { getProject, projects, projectVisuals } from "../../content/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {};
  }

  return {
    title: `${project.client} Project | Sketchmonk`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const url = `${siteUrl}/projects/${project.slug}`;

  return (
    <>
      <SiteNav />
      <PageShell>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            "@id": `${url}#project`,
            name: `${project.client}: ${project.title}`,
            about: project.capabilities,
            creator: {
              "@type": "Organization",
              name: company.name,
              url: siteUrl,
            },
            description: project.summary,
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
                name: "Projects",
                item: `${siteUrl}/projects`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: project.client,
                item: url,
              },
            ],
          }}
        />
        <PageHero
          eyebrow={project.sector}
          title={`${project.client}: ${project.title}`}
          copy={project.summary}
        />
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <SectionIntro
                eyebrow="Challenge"
                title="Product Context"
                copy={project.challenge}
              />
              <div className="relative mt-10 min-h-80 overflow-hidden bg-[#101018]">
                <Image
                  src={projectVisuals[project.slug]}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                  priority
                  unoptimized
                />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6843e6]">
                Contribution
              </p>
              <div className="mt-5 grid border-y border-[#20202c]/16">
                {project.contribution.map((item) => (
                  <div
                    key={item}
                    className="border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 text-lg font-normal text-[#20202c] last:border-b-0"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="Capabilities"
              title="What This Demonstrates"
              copy="Each project signal maps to a repeatable product engineering capability."
            />
            <div className="mt-12">
              <CardGrid
                cards={project.capabilities.map((capability) => ({
                  title: capability,
                  description:
                    "A reusable capability across high-stakes discovery, interface design, engineering, and deployment.",
                }))}
              />
            </div>
          </div>
        </section>
        <RelatedLinks
          title="Related solutions"
          links={project.relatedSolutions.map((solution) => ({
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

