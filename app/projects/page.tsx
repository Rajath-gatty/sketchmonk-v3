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
import { siteUrl } from "../content/site";
import { projects, supportingProjects } from "../content/projects";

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
          copy="Named project and client signals that show Sketchmonk's range across high-stakes and enterprise product engineering."
        />
        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="Featured"
              title="Project Proof"
              copy="Detail pages are careful where project details are sensitive and specific where public portfolio material is available."
            />
            <div className="mt-12">
              <CardGrid
                cards={projects.map((project) => ({
                  eyebrow: project.sector,
                  title: project.client,
                  description: project.summary,
                  href: `/projects/${project.slug}`,
                }))}
              />
            </div>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[var(--panel)] px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="More signals"
              title="Supporting Portfolio"
              copy="Additional work across commerce, blockchain, industrial automation, communications, and SaaS."
            />
            <div className="mt-12">
              <CardGrid
                cards={supportingProjects.map((project) => ({
                  eyebrow: project.sector,
                  title: project.client,
                  description: project.description,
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

