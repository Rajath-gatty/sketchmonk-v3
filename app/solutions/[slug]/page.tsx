import type { Metadata } from "next";
import Image from "next/image";
import { imageAlt } from "../../content/image-alt";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FeaturedWorkCarousel } from "../../components/featured-work-carousel";
import {
  CardGrid,
  FaqBlock,
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
  RelatedLinks,
  SectionIntro,
} from "../../components/page-sections";
import { pageMetadata } from "../../content/metadata";
import {
  areaServedWorldwide,
  breadcrumbSchema,
  faqPageSchema,
  organizationRef,
} from "../../content/schema";
import { siteUrl } from "../../content/site";
import { getSolution, solutions } from "../../content/solutions";

type Props = {
  params: Promise<{ slug: string }>;
};

// Old and alternate slugs are permanent redirects in next.config.ts rather
// than duplicate pages.
export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);

  if (!solution) {
    return {};
  }

  return pageMetadata({
    path: `/solutions/${solution.slug}`,
    title: solution.metadataTitle,
    description: solution.metadataDescription,
  });
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const solution = getSolution(slug);

  if (!solution) {
    notFound();
  }

  const url = `${siteUrl}/solutions/${solution.slug}`;
  const faqSchema = faqPageSchema(solution.faqs, url);
  const serviceModules = solution.serviceModules ?? [];

  const featuredClientLogos = [
    { name: "DRDO", src: "/media/clients/drdo.png" },
    {
      name: "Government of India",
      src: "/media/clients/government-of-india.png",
    },
    { name: "Trend Micro", src: "/media/clients/trend-micro.png" },
    { name: "Cleanstart", src: "/media/clients/cleanstart.png" },
  ] as const;


  return (
    <>
      <PageShell>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: solution.title,
            url,
            provider: organizationRef,
            areaServed: areaServedWorldwide,
            serviceType: solution.title,
            description: solution.metadataDescription,
          }}
        />
        {faqSchema ? <JsonLd data={faqSchema} /> : null}
        <JsonLd
          data={breadcrumbSchema([
            { name: "Solutions", path: "/solutions" },
            { name: solution.title, path: `/solutions/${solution.slug}` },
          ])}
        />
        <PageHero
          eyebrow={solution.eyebrow}
          title={solution?.innerPageTitle ?? solution.title}
          copy={solution.summary}
        />
        <section className="bg-[#e8e8e5] pb-24">
          <div className="site-container">
            <div className="premium-reveal premium-media relative min-h-[24rem] overflow-hidden bg-[#101018]">
              <Image
                src={solution.heroImage}
                alt={imageAlt(solution.heroImage, `${solution.title} visual`)}
                fill
                sizes="100vw"
                className="object-cover"
                priority
                unoptimized
              />
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div
            className={
              solution.rationale.note
                ? "site-container grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16"
                : "site-container"
            }
          >
            <SectionIntro
              eyebrow=""
              title={solution.rationale.title}
              copy={solution.rationale.copy}
            />
            {solution.rationale.note ? (
              <aside className="premium-reveal premium-delay-2 premium-sheen flex min-h-72 flex-col justify-end bg-[#20202c] p-6 lg:mt-44 sm:p-8">
                <p className="text-xl font-normal leading-snug text-[#f4f4f1]">
                  {solution.rationale.note}
                </p>
              </aside>
            ) : null}
          </div>
        </section>
        {/* Add the projects section here */}
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow=""
              title={solution?.buildTitle ?? "What We Build"}
              copy={solution?.buildDescription ?? solution.description}
            />
            {serviceModules.length ? (
              <div className="premium-stagger mt-12 grid border-y border-[#20202c]/16 md:grid-cols-2 xl:grid-cols-3">
                {serviceModules.map((module) => (
                  <article
                    key={module.title}
                    className="interactive-card premium-sheen motion-press group flex min-h-[30rem] flex-col overflow-hidden border-b border-[#20202c]/16 bg-[#f0f0ef] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(3n)]:border-r-0"
                  >
                    <div className="premium-media relative min-h-52 overflow-hidden bg-[#101018]">
                      <Image
                        src={module.image}
                        alt={module.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                        {module?.eyebrow ?? 'Service module'}
                      </p>
                      <h3 className="mt-10 text-2xl font-normal leading-tight text-[#20202c]">
                        {module.title}
                      </h3>
                      <p className="mt-5 leading-7 text-[#626268]">
                        {module.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-12">
                <CardGrid cards={solution.offerings} />
              </div>
            )}
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow=""
              title={solution?.principleTitle ?? "Build Principles"}
              copy={solution?.principlesDescription ?? "Each service is shaped around the practical priorities that make the product usable, reliable, and ready for real teams."}
            />
            <div className="premium-stagger mt-12 grid border-y border-[#20202c]/16 md:grid-cols-2">
              {solution.priorities.map((priority) => (
                <div
                  key={priority.title}
                  className="signal-tile border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0"
                >
                  <h3 className="text-lg font-normal text-[#20202c]">
                    {priority.title}
                  </h3>
                  <p className="mt-4 leading-7 text-[#626268]">
                    {priority.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow=""
              title={solution?.teamWorkTitle ?? "Why Teams Bring This Work To Us"}
              copy={solution?.teamWorkDescription ?? "Sketchmonk combines product thinking, interface craft, and engineering judgment for service lines that need more than surface-level delivery."}
            />
            <div className="mt-12">
              <CardGrid cards={solution.whyChoose} />
            </div>
          </div>
        </section>
        {!solution.hideRelatedProof && <section className="bg-[#e8e8e5] py-24">
          <div className="site-container">
            <SectionIntro
              eyebrow=""
              title="Related Proof"
              copy={solution?.featuredWorkDescription ?? "Public work signals connected to this service area."}
            />
          </div>
          <FeaturedWorkCarousel slides={solution.featuredWorks} />
        </section>}
        {solution.proof && solution.proof.length > 0 && <section className="bg-[#e8e8e5] py-24">
          <div className="site-container grid gap-12 border-t border-[#20202c]/28 pt-7 lg:grid-cols-[0.75fr_1.25fr]">
            <SectionIntro
              eyebrow="Proof signals"
              title={solution?.proofTitle ?? "Experience Connected To This Service"}
              copy={solution?.proofSubtitle ?? "A compact view of the public work signals, partners, and operating contexts connected to this service area."}
            />
            <div className="premium-stagger grid border-y border-[#20202c]/16 sm:grid-cols-2">
              {solution.proof.map((proof) => (
                <div
                  key={proof}
                  className="signal-tile min-h-40 border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 sm:border-r sm:border-[#20202c]/16 sm:[&:nth-child(2n)]:border-r-0"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                    Proof
                  </p>
                  <p className="mt-10 text-2xl font-normal leading-tight text-[#20202c]">
                    {proof}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>}
        {solution.advisory && (
          <section className="bg-[#e8e8e5] py-24">
            <div className="site-container">
              <SectionIntro
                eyebrow=""
                title={solution.advisory.title}
                copy={solution.advisory.copy}
              />
              <div className="premium-stagger mt-12 grid border-y border-[#20202c]/16 lg:grid-cols-2">
                <article className="signal-tile border-b border-[#20202c]/16 bg-[#f0f0ef] p-6 sm:p-8 lg:border-b-0 lg:border-r">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                    {solution.advisory.label}
                  </p>
                  <h3 className="mt-10 text-2xl font-normal leading-tight text-[#20202c] sm:text-3xl">
                    {solution.advisory.headline}
                  </h3>
                  <p className="mt-4 text-sm text-[#626268]">
                    {solution.advisory.meta}
                  </p>
                  <p className="mt-6 leading-7 text-[#626268]">
                    {solution.advisory.summary}
                  </p>
                  {solution.advisory.cta && (
                    <Link
                      href={solution.advisory.cta.href}
                      className="interactive-lift motion-press mt-8 inline-block border border-[#20202c] bg-[#20202c] px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-[#f4f4f1] transition duration-300 hover:bg-transparent hover:text-[#20202c]"
                    >
                      {solution.advisory.cta.label}
                    </Link>
                  )}
                  {solution.advisory.reference && (
                    <p className="mt-8 text-sm text-[#626268]">
                      Reference:{" "}
                      <a
                        href={solution.advisory.reference.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--signal-contrast)] underline underline-offset-4 hover:no-underline"
                      >
                        {solution.advisory.reference.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </p>
                  )}
                </article>
                <div className="grid">
                  <article className="signal-tile border-b border-[#20202c]/16 bg-[#f0f0ef] p-6 sm:p-8">
                    <h3 className="text-lg font-normal text-[#20202c]">
                      {solution.advisory.lessonTitle}
                    </h3>
                    <p className="mt-4 leading-7 text-[#626268]">
                      {solution.advisory.lesson}
                    </p>
                  </article>
                  <article className="signal-tile bg-[#f0f0ef] p-6 sm:p-8">
                    <h3 className="text-lg font-normal text-[#20202c]">
                      {solution.advisory.approachTitle}
                    </h3>
                    <ul className="mt-4 space-y-3 leading-7 text-[#626268]">
                      {solution.advisory.approach.map((step) => (
                        <li key={step} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 bg-[var(--signal-contrast)]"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </div>
              {solution.advisory.closing && (
                <p className="mt-10 max-w-3xl text-lg leading-8 text-[#55555b]">
                  {solution.advisory.closing}
                </p>
              )}
              {solution.advisory.disclaimer && (
                <p className="mt-6 max-w-3xl text-sm leading-6 text-[#626268]">
                  <span className="font-semibold text-[#20202c]">Important:</span>{" "}
                  {solution.advisory.disclaimer}
                </p>
              )}
            </div>
          </section>
        )}
        <section className="bg-[#e8e8e5] pb-24">
          <div className="site-container">
            <FaqBlock faqs={solution.faqs} />
          </div>
        </section>
        {solution.relatedProjects.length > 0 && (
          <RelatedLinks
            title="Related projects"
            links={solution.relatedProjects.map((project) =>
              typeof project === "string"
                ? { label: project, href: `/projects/${project}` }
                : project,
            )}
          />
        )}
        {/* <section className="site-container">
          <SectionIntro
            eyebrow=""
            title="Our Partners"
            copy=""
          />
          <div className="premium-stagger  mt-10 grid grid-cols-2 border border-[#20202c]/14 sm:grid-cols-4">
            {featuredClientLogos.map((logo) => (
              <div
                key={logo.name}
                className="interactive-card signal-tile flex h-24 items-center justify-center border-b border-[#20202c]/14 bg-[#f0f0ef] px-4 sm:border-b-0 sm:border-r sm:border-[#20202c]/14 sm:last:border-r-0"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={132}
                  height={48}
                  className="max-h-12 w-auto object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </section> */}
        <FinalCta
          service={solution.contactService}
          questionnaire={solution.questionnaire}
        />
      </PageShell>
    </>
  );
}

