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
import { siteUrl } from "../content/site";
import {
  projects,
  projectVisuals,
  supportingProjects,
  supportingProjectVisuals,
} from "../content/projects";

export const metadata: Metadata = {
  title:
    "Projects | Sketchmonk Proof Across Defence, AI, Robotics, FinTech, Healthcare",
  description:
    "Sketchmonk project proof across DRDO, Eventus, ANSCER Robotics, PocketBits, CULT.FIT, QuickDok, Damensch, BlockWiz, IOPEX, Superfone, and Greatone.",
};

export default function ProjectsPage() {
  return (
    <>
      <SiteNav />
      <PageShell>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${siteUrl}/projects#webpage`,
            url: `${siteUrl}/projects`,
            name: "Projects",
            description: metadata.description,
          }}
        />
        <PageHero
          eyebrow="Proof"
          title="Proof across defence, robotics, fintech, healthcare, retail, and automation."
          copy="Selected client work that shows Sketchmonk's range across high-stakes and enterprise product engineering."
        />
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="Featured"
              title="Project Proof"
              copy="Detail pages are careful where project details are sensitive and specific where public portfolio material is available."
            />
            <div className="mt-12 grid border-y border-[#20202c]/16 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(3n)]:border-r-0"
                >
                  <div className="relative min-h-52 overflow-hidden bg-[#101018]">
                    <Image
                      src={projectVisuals[project.slug]}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      unoptimized
                    />
                  </div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-[#6843e6]">
                    {project.sector}
                  </p>
                  <h3 className="mt-10 text-2xl font-normal leading-tight text-[#20202c]">
                    {project.client}
                  </h3>
                  <p className="mt-5 leading-7 text-[#626268]">
                    {project.summary}
                  </p>
                  <span className="mt-8 inline-block text-sm text-[#20202c]/38 transition duration-500 group-hover:translate-x-1 group-hover:text-[#6843e6]">
                    -&gt;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="More work"
              title="Supporting Portfolio"
              copy="Additional work across commerce, blockchain, industrial automation, communications, and SaaS."
            />
            <div className="mt-12 grid border-y border-[#20202c]/16 md:grid-cols-2 xl:grid-cols-3">
              {supportingProjects.map((project) => (
                <article
                  key={project.client}
                  className="group border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(3n)]:border-r-0"
                >
                  <div className="relative min-h-44 overflow-hidden bg-[#101018]">
                    <Image
                      src={supportingProjectVisuals[project.client]}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      unoptimized
                    />
                  </div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-[#6843e6]">
                    {project.sector}
                  </p>
                  <h3 className="mt-10 text-2xl font-normal leading-tight text-[#20202c]">
                    {project.client}
                  </h3>
                  <p className="mt-5 leading-7 text-[#626268]">
                    {project.description}
                  </p>
                </article>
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

