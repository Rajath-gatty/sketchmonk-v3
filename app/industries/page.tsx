import { pageMetadata } from "../content/metadata";
import { breadcrumbSchema } from "../content/schema";
import Image from "next/image";
import Link from "next/link";
import { imageAlt } from "../content/image-alt";
import { ArrowUpRight } from "lucide-react";
import {
  CardGrid,
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
  SectionIntro,
} from "../components/page-sections";
import { siteUrl } from "../content/site";
import { FeaturedProjectsSection } from "../projects/sections/featured-projects-section";

const domainPrinciples = [
  {
    label: "Operational Context First",
    copy: "We begin by understanding how decisions are made, how teams collaborate, and where information breaks down before designing the technology that supports it.",
  },
  {
    label: "Systems, Not Screens",
    copy: "Interfaces matter because operations depend on them. Every product is designed as part of a larger system that supports workflows, visibility, and execution.",
  },
  {
    label: "Proven Across Industries",
    copy: "Our experience spans intelligence platforms, enterprise software, commerce systems, healthcare products, manufacturing operations, and training environments.",
  },
  {
    label: "Designed for Real-World Adoption",
    copy: "Powerful software only succeeds when people use it. Design remains central to every system we build.",
  },
] as const;

const domains = [
  {
    title: "Defense & National Security",
    description:
      "Mission-critical software, operational platforms, training systems, robotics interfaces, and decision-support tools designed for environments where clarity and reliability are essential.",
    systems: [
      "Mission Systems",
      "Training & Simulation Platforms",
      "Operational Interfaces",
    ],
    href: "/industries/defence",
    image: "/media/project-defence-operations.png",
  },
  {
    title: "Cybersecurity",
    description:
      "Security operations platforms, threat intelligence systems, analyst workflows, risk management tools, and AI-enabled security products designed for teams operating under pressure.",
    systems: [
      "Security Operations Systems",
      "Threat Intelligence Platforms",
      "Risk & Compliance Products",
    ],
    href: "/solutions/cyber-security",
    image: "/media/services/cyber-security/cyber-service-new.png",
  },
  {
    title: "Manufacturing & Industrial Systems",
    description:
      "Software that connects operations, automation, monitoring, reporting, robotics, and production workflows into systems organizations can operate and scale.",
    systems: [
      "Operational Platforms",
      "Automation & Robotics Interfaces",
      "Industrial Intelligence Systems",
    ],
    href: "/industries/manufacturing",
    image: "/media/industries/manufacturing.png",
  },
  {
    title: "Enterprise Software & SaaS",
    description:
      "Product platforms, workflow systems, customer portals, operational software, and SaaS ecosystems built to support growth and long-term business operations.",
    systems: ["Operational Software", "SaaS Platforms", "Enterprise Workflows"],
    href: "/solutions/saas-products",
    image: "/media/services/saas-products/saas-01.png",
  },
  {
    title: "Commerce Systems",
    description:
      "Commerce platforms, marketplace ecosystems, logistics software, supply chain solutions, and AI-powered operational tools that support modern commerce.",
    systems: [
      "Commerce Platforms",
      "Supply Chain Systems",
      "Marketplace Ecosystems",
    ],
    href: "/industries/retail",
    image: "/media/services/ecommerce-solutions/e-commerce.png",
  },
  {
    title: "Healthcare & Wellness",
    description:
      "Healthcare experiences, wellness platforms, training systems, and specialized digital products designed to improve engagement, accessibility, and outcomes.",
    systems: [
      "Health & Wellness Platforms",
      "Training & Experience Systems",
      "Specialized Healthcare Interfaces",
    ],
    href: "/industries/healthcare",
    image: "/media/project-healthcare-workflow-photo.png",
  },
  {
    title: "Training & Learning Systems",
    description:
      "Learning platforms, simulation environments, training technologies, and AI-assisted knowledge systems that help organizations develop skills and improve readiness.",
    systems: [
      "Learning Platforms",
      "Training & Simulation Systems",
      "Knowledge Management Tools",
    ],
    href: "/industries/education",
    image: "/media/services/ed-tech/ed-tech.png",
  },
  {
    title: "FinTech",
    description:
      "Financial products, trading platforms, payment systems, onboarding experiences, and operational software designed for highly regulated and data-driven environments.",
    systems: [
      "Trading & Investment Platforms",
      "Payments & Onboarding Systems",
      "Financial Operations Software",
    ],
    href: "/industries/fintech",
    image: "/media/project-fintech-console-photo.png",
  },
] as const;

const differentiators = [
  {
    title: "Built for Complex Workflows",
    description:
      "From cybersecurity operations to logistics networks, we design software around the realities of day-to-day execution.",
  },
  {
    title: "Design That Drives Adoption",
    description:
      "Our design heritage helps transform complex systems into products people can understand and use effectively.",
  },
  {
    title: "Engineering for Long-Term Value",
    description:
      "We build platforms intended to evolve over years, not projects designed to be replaced after launch.",
  },
];

export const metadata = pageMetadata({
  path: "/industries",
  title: "Industries | Sketchmonk High-Stakes Product Engineering",
  description:
    "Sketchmonk engineers operational software and mission-critical systems for defence, cyber security, manufacturing, healthcare, FinTech, retail and education.",
});

export default function IndustriesPage() {
  return (
    <>
      <PageShell>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${siteUrl}/industries#webpage`,
            url: `${siteUrl}/industries`,
            name: "Industries",
            description: metadata.description,
          }}
        />
        <JsonLd data={breadcrumbSchema([{ name: "Industries", path: "/industries" }])} />
        <PageHero
          eyebrow="Industries"
          title="Software Systems Built for Complex Operating Environments"
          copy="Sketchmonk designs and engineers operational software, intelligence platforms, and mission-critical systems across industries where reliability, usability, and decision-making matter. From cybersecurity and defense to healthcare, commerce, manufacturing, and enterprise software, we build products that help organizations operate with greater visibility, control, and confidence."
        />
        <section className="section-after-hero bg-[#e8e8e5]">
          <div className="site-container">
            <div className="premium-reveal premium-delay-1 grid overflow-hidden border-y border-[#20202c]/18 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="premium-sheen flex flex-col bg-[#20202c] p-6 text-[#f4f4f1] sm:p-8 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--signal)]">
                  Domain Expertise
                </p>
                <h2 className="mt-5 max-w-2xl text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl">
                  Built Around How Organizations Operate
                </h2>
                <p className="mt-6 max-w-xl text-base leading-7 text-[#d4d4d0] sm:text-lg">
                  {`We don't start with industry labels. We start with workflows,
                  operational constraints, decision points, and the people
                  responsible for outcomes.`}
                </p>
                <p className="mt-4 max-w-xl text-base leading-7 text-[#d4d4d0] sm:text-lg">
                  Every domain brings unique challenges. Our role is to
                  translate those realities into software systems that are
                  intuitive to use, scalable to operate, and built to evolve.
                </p>
              </div>
              <div className="bg-[#f0f0ef] p-5 sm:p-6 lg:p-8">
                <div className="premium-stagger grid h-full gap-3 sm:grid-cols-2">
                  {domainPrinciples.map((principle, index) => (
                    <article
                      key={principle.label}
                      className="signal-tile border border-[#20202c]/14 bg-[#e8e8e5] p-5"
                    >
                      <p className="text-xs text-[#20202c]/36">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-8 text-xl font-normal leading-tight text-[#20202c]">
                        {principle.label}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-[#626268]">
                        {principle.copy}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section-band bg-[#e8e8e5]">
          <div className="site-container">
            <SectionIntro
              eyebrow="Where We Build"
              title="Domains Where Operations Matter"
              copy=""
            />
            <div className="premium-stagger content-gap-lg grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {domains.map((domain) => (
                <Link
                  key={domain.title}
                  href={domain.href}
                  className="interactive-card premium-sheen motion-press group flex min-h-[31rem] flex-col overflow-hidden border border-[#20202c]/14 bg-[#f0f0ef] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--signal-contrast)] hover:bg-[#f7f7f4]"
                >
                  <div className="premium-media relative min-h-48 overflow-hidden bg-[#101018]">
                    <Image
                      src={domain.image}
                      alt={imageAlt(domain.image, `${domain.title} visual`)}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/8 to-transparent opacity-80" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-2xl font-normal leading-tight text-[#20202c]">
                      {domain.title}
                    </h3>
                    <p className="mt-5 leading-7 text-[#626268]">
                      {domain.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {domain.systems.map((system) => (
                        <span
                          key={system}
                          className="border border-[#20202c]/12 px-3 py-2 text-xs leading-none text-[#20202c]/64"
                        >
                          {system}
                        </span>
                      ))}
                    </div>
                    <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm text-[#20202c]/46 transition duration-500 group-hover:text-[var(--signal-contrast)]">
                      Open Briefing
                      <ArrowUpRight
                        aria-hidden="true"
                        className="premium-arrow h-4 w-4 transition duration-500"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="section-band bg-[#e8e8e5]">
          <div className="site-container">
            <SectionIntro
              eyebrow="Why Organizations Work With Sketchmonk"
              title="Product Thinking. Systems Engineering. Design Excellence."
              copy="Organizations rarely struggle because they lack software. They struggle because their software doesn't reflect how they actually operate.<br /><br />We combine product strategy, design expertise, and engineering execution to create systems that support real-world workflows, improve decision-making, and scale alongside the organizations that depend on them."
            />
            <div className="content-gap-lg">
              <CardGrid cards={differentiators} />
            </div>
          </div>
        </section>
        <FeaturedProjectsSection
          title="Selected Work Across Industries"
          copy="Platforms, products, and operational systems built across multiple domains."
        />
        <FinalCta
          eyebrow="Build With Us"
          title="Software Built for the Way You Operate"
          copy="Whether you're creating a new platform, modernizing existing systems, or solving operational challenges through software, Sketchmonk helps turn complex requirements into systems people trust and organizations rely on."
          ctaLabel="Book a Strategic Consultation"
        />
      </PageShell>
    </>
  );
}
