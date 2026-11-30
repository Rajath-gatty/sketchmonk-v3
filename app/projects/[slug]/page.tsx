import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
  RelatedLinks,
  SectionIntro,
} from "../../components/page-sections";
import { pageMetadata } from "../../content/metadata";
import { imageAlt } from "../../content/image-alt";
import {
  absoluteUrl,
  breadcrumbSchema,
  organizationRef,
} from "../../content/schema";
import { siteUrl } from "../../content/site";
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

  return pageMetadata({
    path: `/projects/${project.slug}`,
    title: `${project.client} Project | Sketchmonk`,
    description: project.summary,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const url = `${siteUrl}/projects/${project.slug}`;
  const isSensitiveWork = [project.summary, project.challenge].some((copy) =>
    /classified|sensitive/i.test(copy),
  );
  const projectFacts = [
    { label: "Client", value: project.client },
    { label: "Sector", value: project.sector },
    {
      label: "Engagement",
      value: project.featuredWork ? "Featured work" : "Project signal",
    },
    {
      label: "Visibility",
      value: isSensitiveWork ? "Sensitive public summary" : "Public case note",
    },
  ];

  return (
    <>
      <PageShell>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            "@id": `${url}#project`,
            name: `${project.client}: ${project.title}`,
            url,
            image: absoluteUrl(project.heroImage),
            about: project.capabilities,
            genre: project.sector,
            creator: organizationRef,
            // The client the work was done for
            sourceOrganization: { "@type": "Organization", name: project.client },
            description: project.summary,
            abstract: `${project.challenge} Outcome: ${project.outcome}`,
          }}
        />
        <JsonLd
          data={breadcrumbSchema([
            { name: "Projects", path: "/projects" },
            { name: project.client, path: `/projects/${project.slug}` },
          ])}
        />
        <PageHero
          eyebrow=""
          title={`${project.client}: ${project.title}`}
          copy={project.summary}
        />
        <section className="section-after-hero bg-[#e8e8e5] text-[#20202c]">
          <div className="site-container">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.18fr)_minmax(21rem,0.82fr)] lg:items-stretch">
              <div className="premium-reveal premium-media relative min-h-[28rem] overflow-hidden bg-[#101018] lg:min-h-[38rem]">
                <Image
                  src={project.heroImage}
                  alt={imageAlt(project.heroImage, `${project.client} project visual`)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 62vw"
                  className="object-cover"
                  priority
                  unoptimized
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,16,24,0.08),rgba(16,16,24,0.82)),linear-gradient(90deg,rgba(16,16,24,0.36),transparent_56%)]" />
                <div className="absolute inset-x-0 bottom-0 grid gap-6 p-6 text-[#f4f4f1] sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end lg:p-10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f4f4f1]/68">
                      Project dossier
                    </p>
                    <h2 className="mt-4 max-w-3xl text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
                      {project.title}
                    </h2>
                  </div>
                  <Link
                    href="/projects"
                    className="interactive-lift motion-press w-fit border border-[#f4f4f1]/70 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f4f1] transition duration-300 hover:bg-[#f4f4f1] hover:text-[#20202c]"
                  >
                    All projects
                  </Link>
                </div>
              </div>

              <aside className="premium-stagger grid border-y border-[#20202c]/16 sm:grid-cols-2 lg:grid-cols-1">
                {projectFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="signal-tile min-h-36 border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 sm:border-r sm:border-[#20202c]/16 sm:[&:nth-child(2n)]:border-r-0 lg:border-r-0"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                      {fact.label}
                    </p>
                    <p className="mt-8 text-2xl font-normal leading-tight text-[#20202c]">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </aside>
            </div>
          </div>
        </section>

        <section className="section-band bg-[#e8e8e5] text-[#20202c]">
          <div className="site-container grid gap-12 border-t border-[#20202c]/28 pt-7 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <SectionIntro
                eyebrow="Case study"
                title="The problem"
                copy={project.challenge}
              />
            </div>

            <div>
              <h2 className="premium-reveal text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                Our approach
              </h2>
              <div className="premium-stagger mt-6 grid border-y border-[#20202c]/16">
                {project.contribution.map((item, index) => (
                  <article
                    key={item}
                    className="signal-tile grid gap-5 border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 last:border-b-0 sm:grid-cols-[5rem_1fr] sm:p-6"
                  >
                    <span className="text-sm text-[#20202c]/44">
                      /0.{index + 1}
                    </span>
                    <h3 className="text-xl font-normal leading-tight text-[#20202c] sm:text-2xl">
                      {item}
                    </h3>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="site-container mt-16 grid gap-6 border-t border-[#20202c]/28 pt-7 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
            <h2 className="premium-reveal text-4xl font-normal leading-[1.06] tracking-tight text-[#20202c] sm:text-6xl">
              The outcome
            </h2>
            <p className="premium-reveal premium-delay-1 max-w-3xl text-xl leading-9 text-[#20202c] sm:text-2xl sm:leading-10">
              {project.outcome}
            </p>
          </div>
        </section>

        {project.press ? (
          <section className="section-band bg-[#e8e8e5] text-[#20202c]">
            <div className="site-container grid gap-12 border-t border-[#20202c]/28 pt-7 lg:grid-cols-[1fr_1fr] lg:items-center">
              <div className="max-w-3xl">
                <p className="premium-reveal text-xs font-semibold uppercase tracking-[0.26em] text-[var(--signal-contrast)]">
                  Press coverage
                </p>
                <h2 className="premium-reveal premium-delay-1 mt-5 text-3xl font-normal leading-[1.1] tracking-tight text-[#20202c] sm:text-5xl">
                  {project.press.title}
                </h2>
                <div className="premium-reveal premium-delay-2 mt-6 space-y-5 text-lg leading-8 text-[#55555b]">
                  {project.press.copy.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <a
                  href={project.press.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-lift motion-press mt-8 inline-flex w-fit border border-[#20202c]/70 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#20202c] transition duration-300 hover:bg-[#20202c] hover:text-[#f4f4f1]"
                >
                  {project.press.linkLabel}
                </a>
              </div>

              <a
                href={project.press.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.press.linkLabel}: ${project.press.title}`}
                className="premium-reveal premium-media group relative block overflow-hidden bg-[#101018]"
                style={{
                  aspectRatio: `${project.press.imageWidth} / ${project.press.imageHeight}`,
                }}
              >
                <Image
                  src={project.press.image}
                  alt={project.press.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                  unoptimized
                />
                <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(16,16,24,0.82))] p-5 text-[#f4f4f1] sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f4f4f1]/80">
                    {project.press.source}
                  </p>
                </div>
              </a>
            </div>
          </section>
        ) : null}

        <section className="section-band bg-[#e8e8e5] text-[#20202c]">
          <div className="site-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionIntro
              eyebrow=""
              title="Capability Map"
              copy="Each project signal maps to a repeatable product engineering capability Sketchmonk can bring into adjacent missions."
            />

            <div className="premium-stagger grid border-y border-[#20202c]/16 md:grid-cols-2">
              {project.capabilities.map((capability, index) => (
                <article
                  key={capability}
                  className="interactive-card premium-sheen motion-press group min-h-64 border-b border-[#20202c]/16 bg-[#f0f0ef] p-6 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0"
                >
                  <p className="text-sm text-[#20202c]/42">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-16 text-2xl font-normal leading-tight text-[#20202c]">
                    {capability}
                  </h3>
                  <p className="mt-5 leading-7 text-[#626268]">
                    A repeatable capability across discovery, interface systems,
                    engineering, and deployment for {project.sector} products.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <RelatedLinks
          title="Related solutions"
          links={project.relatedSolutions.map((solution) =>
            typeof solution === "string"
              ? { label: solution, href: `/solutions/${solution}` }
              : solution,
          )}
        />
        <FinalCta />
      </PageShell>
    </>
  );
}

