import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter, SiteNav } from "../components/site-chrome";
import {
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
  SectionIntro,
} from "../components/page-sections";
import { company, metrics, siteUrl, testimonials } from "../content/site";

export const metadata: Metadata = {
  title: "About Sketchmonk | Mission-Critical Product Engineering Company",
  description:
    "Founded in 2011 in Bangalore, Sketchmonk is a 25+ person product engineering company serving 300+ clients across serious technology domains.",
};

export default function AboutPage() {
  return (
    <>
      <SiteNav />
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
        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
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
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-white/10 bg-[var(--panel)] p-5"
                  >
                    <p className="text-3xl font-semibold text-white">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[var(--panel)] px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="Client trust"
              title="Testimonials"
              copy="Direct client words from long-term partnerships, product delivery, and responsive execution."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <figure
                  key={testimonial.person}
                  className="rounded-lg border border-white/10 bg-black/20 p-6"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--signal)]">
                    {testimonial.label}
                  </p>
                  <blockquote className="mt-6 text-xl leading-8 text-white">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-8 border-t border-white/10 pt-5">
                    <p className="font-semibold text-white">
                      {testimonial.person}
                    </p>
                    <p className="mt-1 text-sm text-zinc-500">
                      {testimonial.role}
                    </p>
                  </figcaption>
                </figure>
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

