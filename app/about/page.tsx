import type { Metadata } from "next";
import Image from "next/image";
import {
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
  SectionIntro,
} from "../components/page-sections";
import { advisors, company, metrics, siteUrl, team, testimonials } from "../content/site";
import Link from "next/link";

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
        {/* <section className="bg-[#e8e8e5] py-24">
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
        </section> */}

        {/* What we do */}
        <section className="bg-[#e8e8e5] py-24 border-t border-[#20202c]/16">
          <div className="site-container">
            <h2 className="text-5xl md:text-6xl font-normal text-[#20202c] mb-16">
              What we do
            </h2>

            {/* Row 1 */}
            <div className="border-t border-[#20202c]/16 py-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
              <h3 className="text-2xl md:text-3xl font-medium leading-tight text-[#20202c]">
                We make products for human-driven analysis of real-world data
              </h3>
              <div>
                <p className="text-xl md:text-2xl font-semibold leading-snug text-[#20202c]">
                  We&apos;re focused on creating the world&apos;s best user
                  experience for working with data, one that empowers people to
                  ask and answer complex questions without requiring them to
                  master querying languages, statistical modeling, or the command
                  line.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-12">
                  <p className="text-sm leading-relaxed text-[#68686d] max-w-md">
                    To achieve this, we build platforms for integrating,
                    managing, and securing data on top of which we layer
                    applications for fully interactive human-driven,
                    machine-assisted analysis.
                  </p>
                  <Link
                    href="/solutions"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#20202c] whitespace-nowrap hover:opacity-70 transition-opacity"
                  >
                    Our Platforms
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Row 2 */}
            <div className="border-t border-[#20202c]/16 py-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
              <h3 className="text-2xl md:text-3xl font-medium leading-tight text-[#20202c]">
                We build our company around mission-driven engineering
              </h3>
              <div>
                <p className="text-xl md:text-2xl font-semibold leading-snug text-[#20202c]">
                  We&apos;re engineers, not academics.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-12">
                  <p className="text-sm leading-relaxed text-[#68686d] max-w-md">
                    At our offices around the world, we&apos;ve assembled a team
                    that combines practical expertise in distributed systems
                    infrastructure, big data processing, user experience design,
                    and data science. Whatever their role, each Palantirian
                    combines an uncompromising engineering mindset with an
                    unwavering focus on executing in service of the mission.
                  </p>
                  <Link
                    href="/about#leaders"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#20202c] whitespace-nowrap hover:opacity-70 transition-opacity"
                  >
                    Our People
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Row 3 */}
            <div className="border-t border-[#20202c]/16 py-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
              <h3 className="text-2xl md:text-3xl font-medium leading-tight text-[#20202c]">
                We meet the problems where they live
              </h3>
              <div>
                <p className="text-xl md:text-2xl font-semibold leading-snug text-[#20202c]">
                  Our customers have data and a deep understanding of the
                  problems they face. We have proven products and an engineering
                  mindset.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-12">
                  <p className="text-sm leading-relaxed text-[#68686d] max-w-md">
                    We send our engineers into the field to work directly with
                    our customers—deploying our products, integrating their data,
                    optimizing their workflows, and producing operational results
                    in weeks, not years. By establishing a true partnership, we
                    help customers get the most out of our products and
                    engineering expertise.
                  </p>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#20202c] whitespace-nowrap border-b border-[#20202c]/30 pb-0.5 hover:opacity-70 transition-opacity"
                  >
                    Challenges We Help
                    <br />
                    Our Customers Face
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="leaders" className="bg-[#e8e8e5] py-24 border-t border-[#20202c]/16">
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


        <section className="bg-[#e8e8e5] py-24 border-t border-[#20202c]/16">
          <div className="site-container">
            <SectionIntro
              eyebrow=""
              title="Our Advisors"
              copy="Our mentors & advisors have always guided us in our growth and defining the values we stand for."
            />
            <div className="premium-stagger mt-12 grid border-t border-l border-[#20202c]/16 sm:grid-cols-2 lg:grid-cols-3">
              {advisors.map((member) => (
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
        {/* Blogs */}
        <section className="bg-[#e8e8e5] py-24 border-t border-[#20202c]/16">
          <div className="site-container">
            <SectionIntro
              eyebrow=""
              title="Thoughts & Insights"
              copy="Perspectives on product engineering, design thinking, and the craft of building serious software."
            />
            <div className="premium-stagger mt-12 grid border-y border-[#20202c]/16 md:grid-cols-2 xl:grid-cols-3">
              {[
                {
                  image: "/media/projects/drdo2.jpg",
                  tag: "Engineering",
                  title: "Why Mission-Critical Products Need a Different Engineering Mindset",
                  summary: "Building for high-stakes environments demands discipline, clarity, and an obsession with reliability that most teams never develop.",
                },
                {
                  image: "/media/projects/fortai.jpg",
                  tag: "Design",
                  title: "The Role of Interface Design in Complex Data Systems",
                  summary: "Great interfaces don't simplify — they clarify. How we approach UI for products where every pixel carries operational weight.",
                },
                {
                  image: "/media/projects/lear.jpeg",
                  tag: "Process",
                  title: "From Discovery to Deployment: Our Product Engineering Workflow",
                  summary: "A look inside how we move from problem understanding to shipped product, and why our process prioritises early field feedback.",
                },
                {
                  image: "/media/projects/dex.webp",
                  tag: "Architecture",
                  title: "Designing Scalable Telemetry Pipelines for Field Robotics",
                  summary: "How we architected a real-time data pipeline that handles millions of sensor events per second without dropping a frame.",
                },
                {
                  image: "/media/projects/threatx.jpg",
                  tag: "Security",
                  title: "Zero-Trust Patterns in Enterprise Product Platforms",
                  summary: "A technical walkthrough of implementing zero-trust security at the application layer for sensitive operational environments.",
                },
                {
                  image: "/media/projects/eventus.jpeg",
                  tag: "Frontend",
                  title: "Building Accessible Dashboards for High-Stakes Operations",
                  summary: "Accessibility isn't a feature — it's a requirement. How we build dashboards that work for every operator in the field.",
                },
              ].map((post) => (
                <Link
                  key={post.title}
                  href="#"
                  className="interactive-card premium-sheen motion-press group border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(3n)]:border-r-0"
                >
                  <div className="premium-media relative min-h-52 overflow-hidden bg-[#101018]">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      unoptimized
                    />
                  </div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                    {post.tag}
                  </p>
                  <h3 className="mt-10 text-2xl font-normal leading-tight text-[#20202c]">
                    {post.title}
                  </h3>
                  <p className="mt-5 leading-7 text-[#626268]">{post.summary}</p>
                  <span className="premium-arrow mt-8 inline-block text-sm text-[#20202c]/38 transition duration-500 group-hover:text-[var(--signal-contrast)]">
                    -&gt;
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-12 flex justify-center">
              <Link
                href="/blogs"
                className="interactive-lift motion-press inline-flex items-center gap-2 border border-[#20202c]/70 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#20202c] transition duration-300 hover:bg-[#20202c] hover:text-[#f4f4f1]"
              >
                View all blogs
              </Link>
            </div>
          </div>
        </section>

        <FinalCta />
      </PageShell>
    </>
  );
}

