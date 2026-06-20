import type { Metadata } from "next";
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
import { getProject, projects } from "../../content/projects";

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
        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <SectionIntro
              eyebrow="Challenge"
              title="Product Context"
              copy={project.challenge}
            />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--signal)]">
                Contribution
              </p>
              <div className="mt-5 grid gap-4">
                {project.contribution.map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-white/10 bg-[var(--panel)] p-5 text-lg font-semibold text-white"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[var(--panel)] px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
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

