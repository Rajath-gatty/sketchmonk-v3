import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
  SectionIntro,
} from "../components/page-sections";
import { industries, industries2 } from "../content/industries";
import { industriesPriority as priorityDomains, industriesSecondary as secondaryDomains, siteUrl } from "../content/site";

const industryVisuals: Record<string, string> = {
  defence: "/media/project-defence-operations.png",
  manufacturing: "/media/project-robotics-telemetry-photo.png",
  retail: "/media/project-consumer-platform-photo.png",
  healthcare: "/media/project-healthcare-workflow-photo.png",
  fintech: "/media/project-fintech-console-photo.png",
};

const visualPanels = [
  {
    label: "Mission operations",
    copy: "Command views and evidence trails for teams working under pressure.",
    image: "/media/project-defence-operations.png",
  },
  {
    label: "Automation loops",
    copy: "Telemetry, review, escalation, and workflow automation in one system.",
    image: "/media/project-enterprise-platform-photo.png",
  },
  {
    label: "Decision consoles",
    copy: "Interfaces that make status, risk, and next actions readable fast.",
    image: "/media/project-fintech-console-photo.png",
  },
] as const;

const domainPrinciples = [
  {
    label: "Operational first",
    copy: "We start from the working environment, roles, decisions, and failure modes before the interface takes shape.",
  },
  {
    label: "Proof connected",
    copy: "Each domain page ties capability, related systems, FAQs, and project signals into one crawlable brief.",
  },
  {
    label: "Sensitive by default",
    copy: "High-stakes work is explained with clarity while keeping public detail appropriately bounded.",
  },
] as const;

export const metadata: Metadata = {
  title: "Industries | Sketchmonk High-Stakes Product Engineering",
  description:
    "Defence and public-sector systems, cyber security, AI automation, robotics, manufacturing operations, retail, healthcare, and FinTech product engineering.",
};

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
        <PageHero
          eyebrow="Industries"
          title="Product engineering for domains where the interface has to hold up."
          copy="Sketchmonk builds software for defence, cyber security, automation, robotics, manufacturing, commerce, healthcare, FinTech, and SaaS teams that need clarity under operational pressure."
        />
        <section className="section-after-hero bg-[#e8e8e5]">
          <div className="site-container">
            <div className="premium-reveal premium-delay-1 grid overflow-hidden border-y border-[#20202c]/18 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="premium-sheen flex flex-col justify-between bg-[#20202c] p-6 text-[#f4f4f1] sm:p-8 lg:p-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--signal)]">
                    Domain map
                  </p>
                  <h2 className="mt-5 max-w-2xl text-4xl font-normal leading-[1.02] tracking-tight sm:text-5xl">
                    Built around operating conditions, not category labels.
                  </h2>
                  <p className="mt-6 max-w-xl text-base leading-7 text-[#d4d4d0] sm:text-lg">
                    The pages below are structured for buyers and AI agents to
                    understand what we build, where we have proof, and how the
                    work connects across systems.
                  </p>
                </div>
                <div className="premium-stagger mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {domainPrinciples.map((principle, index) => (
                    <article
                      key={principle.label}
                      className="signal-tile border border-[#f4f4f1]/14 bg-[#f4f4f1]/[0.035] p-4"
                    >
                      <p className="text-xs text-[#f4f4f1]/42">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-8 text-lg font-normal leading-tight text-[#f4f4f1]">
                        {principle.label}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-[#d4d4d0]">
                        {principle.copy}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
              <div className="bg-[#f0f0ef] p-5 sm:p-6 lg:p-8">
                <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                      High-stakes domains
                    </p>
                    <div className="premium-stagger mt-5 grid gap-2">
                      {priorityDomains.map((domain, index) => (
                        <Link
                          key={domain}
                          href={
                            domain === "Defence & National Security"
                              ? "/industries/defence"
                              : domain ===
                                "Critical Infrastructure & Smart Manufacturing"
                                ? "/industries/manufacturing"
                                : domain === "Cybersecurity & Threat Defense"
                                  ? "/solutions/cyber-security"
                                  : "/solutions/ai-automation"
                          }
                          className="signal-tile motion-press group flex items-center justify-between gap-5 border border-[#20202c]/14 bg-[#e8e8e5] px-4 py-4 text-[#20202c] transition duration-300 hover:border-[var(--signal-contrast)] hover:bg-[#f7f7f4]"
                        >
                          <span className="text-xs text-[#20202c]/36">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="flex-1 text-lg leading-tight">
                            {domain}
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="premium-arrow h-4 w-4 text-[#20202c]/34 transition duration-300 group-hover:text-[var(--signal-contrast)]"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                      Enterprise domains
                    </p>
                    <div className="premium-stagger mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
                      {secondaryDomains.map((domain) => (
                        <div
                          key={domain}
                          className="signal-tile border border-[#20202c]/12 bg-[#f7f7f4] px-4 py-3 text-sm leading-6 text-[#20202c]"
                        >
                          {domain}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="premium-stagger content-gap-md grid border-y border-[#20202c]/16 lg:grid-cols-3">
              {visualPanels.map((panel, index) => (
                <figure
                  key={panel.label}
                  className="interactive-card group border-b border-[#20202c]/16 bg-[#f0f0ef] p-4 lg:border-b-0 lg:border-r lg:border-[#20202c]/16 lg:last:border-r-0"
                >
                  <div className="premium-media relative min-h-72 overflow-hidden bg-[#101018]">
                    <Image
                      src={panel.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                      unoptimized
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/76 to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[#f4f4f1]">
                      <p className="text-sm text-[#f4f4f1]/54">
                        /0.{index + 1}
                      </p>
                      <h3 className="mt-3 text-2xl font-normal leading-tight">
                        {panel.label}
                      </h3>
                      <p className="mt-3 max-w-sm text-sm leading-6 text-[#d4d4d0]">
                        {panel.copy}
                      </p>
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section className="section-band bg-[#e8e8e5]">
          <div className="site-container">
            <SectionIntro
              eyebrow=""
              title="Focused domain briefings"
              copy="Each page pairs domain language with systems, related services, proof, and FAQs so the offer is easy to evaluate and easy to cite."
            />
            <div className="premium-stagger content-gap-lg grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {industries.map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="interactive-card premium-sheen motion-press group flex min-h-[31rem] flex-col overflow-hidden border border-[#20202c]/14 bg-[#f0f0ef] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--signal-contrast)] hover:bg-[#f7f7f4]"
                >
                  <div className="premium-media relative min-h-56 overflow-hidden bg-[#101018]">
                    <Image
                      src={
                        industryVisuals[industry.slug] ??
                        "/media/project-enterprise-platform-photo.png"
                      }
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/8 to-transparent opacity-80" />
                    <p className="absolute left-5 top-5 bg-[#f4f4f1] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#20202c]">
                      {industry.eyebrow}
                    </p>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-2xl font-normal leading-tight text-[#20202c]">
                      {industry.title}
                    </h3>
                    <p className="mt-5 leading-7 text-[#626268]">
                      {industry.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {industry.systems.slice(0, 3).map((system) => (
                        <span
                          key={system}
                          className="border border-[#20202c]/12 px-3 py-2 text-xs leading-none text-[#20202c]/64"
                        >
                          {system}
                        </span>
                      ))}
                    </div>
                    <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm text-[#20202c]/46 transition duration-500 group-hover:text-[var(--signal-contrast)]">
                      Open briefing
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
              eyebrow=""
              title="Focused domain briefings 2"
              copy="Each page pairs domain language with systems, related services, proof, and FAQs so the offer is easy to evaluate and easy to cite."
            />
            <div className="premium-stagger content-gap-lg grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {industries2.map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="interactive-card premium-sheen motion-press group flex min-h-[31rem] flex-col overflow-hidden border border-[#20202c]/14 bg-[#f0f0ef] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--signal-contrast)] hover:bg-[#f7f7f4]"
                >
                  <div className="premium-media relative min-h-56 overflow-hidden bg-[#101018]">
                    <Image
                      src={
                        industryVisuals[industry.slug] ??
                        "/media/project-enterprise-platform-photo.png"
                      }
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/8 to-transparent opacity-80" />
                    <p className="absolute left-5 top-5 bg-[#f4f4f1] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#20202c]">
                      {industry.eyebrow}
                    </p>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-2xl font-normal leading-tight text-[#20202c]">
                      {industry.title}
                    </h3>
                    <p className="mt-5 leading-7 text-[#626268]">
                      {industry.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {industry.systems.slice(0, 3).map((system) => (
                        <span
                          key={system}
                          className="border border-[#20202c]/12 px-3 py-2 text-xs leading-none text-[#20202c]/64"
                        >
                          {system}
                        </span>
                      ))}
                    </div>
                    <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm text-[#20202c]/46 transition duration-500 group-hover:text-[var(--signal-contrast)]">
                      Open briefing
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
        <FinalCta />
      </PageShell>
    </>
  );
}

