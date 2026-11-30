import { pageMetadata } from "../content/metadata";
import { breadcrumbSchema } from "../content/schema";
import Image from "next/image";
import Link from "next/link";
import { imageAlt } from "../content/image-alt";
import { Boxes, Cpu, ShieldCheck } from "lucide-react";
import {
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
  SectionIntro,
} from "../components/page-sections";
import { siteUrl } from "../content/site";
import { solutions } from "../content/solutions";

const serviceSignals = [
  {
    icon: Cpu,
    label: "Product intelligence",
    copy: "AI systems, automation workflows, analytics, and decision-support experiences built around how people actually work.",
  },
  {
    icon: ShieldCheck,
    label: "Operational trust",
    copy: "Security, privacy, governance, auditability, and reliability engineered into every layer of the product.",
  },
  {
    icon: Boxes,
    label: "Platform depth",
    copy: "Enterprise software, SaaS platforms, operational dashboards, commerce systems, and digital experiences built to evolve.",
  },
] as const;

const engagementTracks = [
  "Understand the mission and operating environment",
  "Design the system and decision flows",
  "Engineer the platform and user experience",
  "Deploy, optimize, and scale",
] as const;

export const metadata = pageMetadata({
  path: "/solutions",
  title: "Solutions | Sketchmonk Mission-Critical Product Engineering",
  description:
    "AI automation, defence systems, cyber security products, and enterprise platforms engineered for high-stakes teams.",
});

export default function SolutionsPage() {
  return (
    <>
      <PageShell>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${siteUrl}/solutions#webpage`,
            url: `${siteUrl}/solutions`,
            name: "Solutions",
            description: metadata.description,
          }}
        />
        <JsonLd data={breadcrumbSchema([{ name: "Solutions", path: "/solutions" }])} />
        <PageHero
          eyebrow=""
          title="Technology systems for organizations operating at scale."
          copy="From AI automation and cybersecurity to SaaS platforms, enterprise systems, commerce, healthcare, and education, Sketchmonk combines design, intelligence, and engineering to build products people trust and organizations rely on."
        />
        <section className="section-after-hero bg-[#e8e8e5]">
          <div className="site-container">
            <div className="premium-reveal premium-delay-1 grid border-y border-[#20202c]/18 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="bg-[#f0f0ef] p-6 sm:p-8 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--signal-contrast)]">
                  Service system
                </p>
                <h2 className="mt-5 max-w-4xl text-4xl font-normal leading-[1.03] tracking-tight text-[#20202c] sm:text-6xl">
                  Design, intelligence, and engineering under one roof.
                </h2>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-[#55555b]">
                  These capabilities are not standalone services. They are the disciplines we combine to build AI systems, operational platforms, secure products, and digital experiences designed for real-world adoption and long-term growth.
                </p>
                <div className="premium-stagger mt-10 grid gap-3 md:grid-cols-3">
                  {serviceSignals.map((signal) => {
                    const Icon = signal.icon;

                    return (
                      <article
                        key={signal.label}
                        className="signal-tile border border-[#20202c]/14 bg-[#e8e8e5] p-5"
                      >
                        <Icon
                          aria-hidden="true"
                          className="h-5 w-5 text-[var(--signal-contrast)]"
                        />
                        <h3 className="mt-8 text-xl font-normal leading-tight text-[#20202c]">
                          {signal.label}
                        </h3>
                        <p className="mt-4 text-sm leading-6 text-[#626268]">
                          {signal.copy}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>
              <div className="premium-media relative min-h-[30rem] overflow-hidden bg-[#101018]">
                <Image
                  src="/media/services/ai-automation/ai-robo.png"
                  alt={imageAlt("/media/services/ai-automation/ai-robo.png", "")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/86 via-black/34 to-black/4" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-[#f4f4f1] sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal)]">
                    Engagement logic
                  </p>
                  <div className="premium-stagger mt-6 grid gap-3">
                    {engagementTracks.map((track, index) => (
                      <div
                        key={track}
                        className="signal-tile flex items-center gap-4 border border-[#f4f4f1]/14 bg-black/24 p-4 backdrop-blur-sm"
                      >
                        <span className="text-xs text-[#f4f4f1]/44">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-base leading-tight text-[#f4f4f1]">
                          {track}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section-band bg-[#e8e8e5]">
          <div className="site-container">
            <SectionIntro
              eyebrow=""
              title="Choose the track closest to the outcome you need."
              copy="Each solution page is a practical briefing with offerings, principles, proof, FAQs, and related projects."
            />
            <div className="premium-stagger mt-12 grid border-y border-[#20202c]/16 md:grid-cols-2 xl:grid-cols-4">
              {solutions.map((solution) => (
                <Link
                  key={solution.slug}
                  href={`/solutions/${solution.slug}`}
                  className="interactive-card premium-sheen motion-press group border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(4n)]:border-r-0"
                >
                  <div className="premium-media relative min-h-52 overflow-hidden bg-[#101018]">
                    <Image
                      src={solution.heroImage}
                      alt={imageAlt(solution.heroImage, `${solution.title} visual`)}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      unoptimized
                    />
                  </div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                    {solution.eyebrow}
                  </p>
                  <h3 className="mt-10 text-2xl font-normal leading-tight text-[#20202c]">
                    {solution.title}
                  </h3>
                  <p className="mt-5 leading-7 text-[#626268]">
                    {solution.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {solution.offerings.slice(0, 2).map((offering) => (
                      <span
                        key={offering.title}
                        className="border border-[#20202c]/12 px-3 py-2 text-xs leading-none text-[#20202c]/64"
                      >
                        {offering.title}
                      </span>
                    ))}
                  </div>
                  <span className="premium-arrow mt-8 inline-block text-sm text-[#20202c]/38 transition duration-500 group-hover:text-[var(--signal-contrast)]">
                    -&gt;
                  </span>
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

