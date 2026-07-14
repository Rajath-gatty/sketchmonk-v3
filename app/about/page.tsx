import type { Metadata } from "next";
import Image from "next/image";
import {
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
  SectionIntro,
} from "../components/page-sections";
import { company, metrics, siteUrl, team, testimonials } from "../content/site";

export const metadata: Metadata = {
  title: "About Sketchmonk | Mission-Critical Product Engineering Company",
  description:
    "Founded in 2011 in Bangalore, Sketchmonk is a 25+ person product engineering company serving 300+ clients across serious technology domains.",
};

export default function AboutPage() {
  return (
    <>
      <PageShell>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "@id": `${siteUrl}/about#webpage`,
            url: `${siteUrl}/about`,
            name: "About Sketchmonk",
            description: metadata.description,
          }}
        />
        <PageHero
          eyebrow="About"
          title="Founded in 2011. Built for serious product work."
          copy="Sketchmonk is based in Bangalore and brings product strategy, interface design, engineering, and operational support into one focused team."
        />
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div className="premium-reveal premium-media">
              <Image
                src={company.logo3d}
                alt="Sketchmonk 3D logo"
                width={420}
                height={420}
                className="mx-auto"
              />
            </div>
            <div>
              <SectionIntro
                eyebrow="Company entity"
                title="Mission-critical product engineering from Bangalore."
                copy={company.description}
              />
              <div className="premium-stagger mt-10 grid border-y border-[#20202c]/16 sm:grid-cols-2">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="signal-tile border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 sm:border-r sm:border-[#20202c]/16 sm:[&:nth-child(2n)]:border-r-0"
                  >
                    <p className="text-3xl font-normal text-[#20202c]">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#68686d]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow="Client trust"
              title="Testimonials"
              copy="Direct client words from long-term partnerships, product delivery, and responsive execution."
            />
            <div className="premium-stagger mt-12 grid border-y border-[#20202c]/16 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <figure
                  key={testimonial.person}
                  className="interactive-card premium-sheen motion-press border-b border-[#20202c]/16 bg-[#f0f0ef] p-6 md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--signal-contrast)]">
                    {testimonial.label}
                  </p>
                  <blockquote className="mt-6 text-xl leading-8 text-[#20202c]">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-8 border-t border-[#20202c]/12 pt-5">
                    <p className="font-medium text-[#20202c]">
                      {testimonial.person}
                    </p>
                    <p className="mt-1 text-sm text-[#68686d]">
                      {testimonial.role}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24 border-t border-[#20202c]/16">
          <div className="site-container">
            <SectionIntro
              eyebrow=""
              title="Our Leaders"
              copy="The great minds behind our work."
            />
            <div className="premium-stagger mt-12 grid border-t border-l border-[#20202c]/16 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center gap-5 p-6 bg-[#f0f0ef] border-r border-b border-[#20202c]/16"
                >
                  <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={96}
                      height={96}
                      className="h-full w-full object-cover grayscale"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium leading-tight text-[#20202c]">
                      {member.name}
                    </h3>
                    <p className="mt-1 whitespace-pre-line text-sm leading-normal text-[#68686d]">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <FinalCta />
      </PageShell>
    </>
  );
}

