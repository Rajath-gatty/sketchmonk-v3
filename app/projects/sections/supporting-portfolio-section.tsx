import Image from "next/image";
import Link from "next/link";

import { SectionIntro } from "../../components/page-sections";
import { imageAlt } from "../../content/image-alt";
import {
  supportingProjects,
  supportingProjectVisuals,
} from "../../content/projects";

export function SupportingPortfolioSection() {
  return (
    <section className="bg-[#e8e8e5] py-24">
      <div className="site-container">
        <SectionIntro
          eyebrow=""
          title="More work"
          copy="Additional work across commerce, blockchain, industrial automation, communications, and SaaS"
        />
        <div className="premium-stagger mt-12 grid border-y border-[#20202c]/16 md:grid-cols-2 xl:grid-cols-3">
          {supportingProjects.map((project) => {
            const image = supportingProjectVisuals[project.client];

            return (
              <Link
                key={project.client}
                href={project.href}
                className="interactive-card premium-sheen motion-press group border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(3n)]:border-r-0"
              >
                <div className="premium-media relative min-h-44 overflow-hidden bg-[#101018]">
                  <Image
                    src={image}
                    alt={imageAlt(image, `${project.client} project visual`)}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    unoptimized
                  />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                  {project.sector}
                </p>
                <h3 className="mt-10 text-2xl font-normal leading-tight text-[#20202c]">
                  {project.client}
                </h3>
                <p className="mt-5 leading-7 text-[#626268]">
                  {project.description}
                </p>
                <span className="premium-arrow mt-8 inline-block text-sm text-[#20202c]/38 transition duration-500 group-hover:text-[var(--signal-contrast)]">
                  -&gt;
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
