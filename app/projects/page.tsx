import { pageMetadata } from "../content/metadata";
import { breadcrumbSchema } from "../content/schema";
import { FinalCta, JsonLd, PageShell } from "../components/page-sections";
import { siteUrl } from "../content/site";
import { FeaturedProjectsSection } from "./sections/featured-projects-section";
import { ProjectsHeroSection } from "./sections/projects-hero-section";
import { SupportingPortfolioSection } from "./sections/supporting-portfolio-section";

export const metadata = pageMetadata({
  path: "/projects",
  title: "Projects | Sketchmonk Case Studies in Defence, AI & Security",
  description:
    "Sketchmonk case studies: DRDO, Fort AI, Cleanstart, Anlyz x Trend Micro and Eventus, across defence, AI automation and cyber security products.",
});

export default function ProjectsPage() {
  return (
    <>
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
        <JsonLd data={breadcrumbSchema([{ name: "Projects", path: "/projects" }])} />
        <ProjectsHeroSection />
        <FeaturedProjectsSection />
        <SupportingPortfolioSection />
        <FinalCta />
      </PageShell>
    </>
  );
}

