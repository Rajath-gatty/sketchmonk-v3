"use client";

import Image from "next/image";
import { imageAlt } from "../content/image-alt";
import Link from "next/link";

import { SectionIntro } from "../components/page-sections";
import { ContactFormModal } from "../components/contact-form-modal";

const posts = [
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
];

export function InsightsSection() {
  return (
    <section className="bg-[#e8e8e5] py-24 border-t border-[#20202c]/16">
      <div className="site-container">
        <SectionIntro
          eyebrow=""
          title="Thoughts & Insights"
          copy="Perspectives on product engineering, design thinking, and the craft of building serious software."
        />
        <ContactFormModal>
          {(openModal) => (
            <div className="premium-stagger mt-12 grid border-y border-[#20202c]/16 md:grid-cols-2 xl:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.title}
                  onClick={openModal}
                  className="interactive-card premium-sheen motion-press group border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(3n)]:border-r-0 cursor-pointer"
                >
                  <div className="premium-media relative min-h-52 overflow-hidden bg-[#101018]">
                    <Image
                      src={post.image}
                      alt={imageAlt(post.image, post.title)}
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
                </article>
              ))}
            </div>
          )}
        </ContactFormModal>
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
  );
}
