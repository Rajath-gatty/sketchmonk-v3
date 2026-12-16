"use client"

import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { imageAlt } from "../../content/image-alt";
import { priorityDomains, secondaryDomains } from "../content";

const domainVisuals: Record<
  string,
  { image: string; href: string; note: string }
> = {
  Defence: {
    image: "/media/home/defence.png",
    href: "/industries/defence",
    note: "Mission workflows, secure command surfaces, and critical decision support.",
  },
  "Cyber security": {
    image: "/media/home/security.png",
    href: "/solutions/cyber-security",
    note: "Risk visibility, response workflows, and audit-ready security products.",
  },
  "AI automation": {
    image: "/media/home/ai.png",
    href: "/solutions/ai-automation",
    note: "Agentic workflows, human review, and operational intelligence loops.",
  },
  "Manufacturing & Industrial automation": {
    image: "/media/home/robot.png",
    href: "/industries/manufacturing",
    note: "Telemetry, robotics controls, and real-time industrial interfaces.",
  },
  // Manufacturing: {
  //   image: "/media/home/robot.png",
  //   href: "/industries/manufacturing",
  //   note: "Production workflows, plant visibility, and service operations.",
  // },
  "Retail and commerce": {
    image: "/media/project-consumer-platform-photo.png",
    href: "/industries/retail",
    note: "Commerce systems, inventory clarity, and customer-facing platforms.",
  },
  FinTech: {
    image: "/media/home/security.png",
    href: "/industries/fintech",
    note: "Secure financial products, market data, and transactional workflows.",
  },
  Healthcare: {
    image: "/media/project-healthcare-workflow-photo.png",
    href: "/industries/healthcare",
    note: "Care workflows, records, coordination, and patient-facing platforms.",
  },
  "Fitness and wellness": {
    image: "/media/project-consumer-platform-photo.png",
    href: "/solutions/healthcare-and-wellness",
    note: "Engagement systems, wellness platforms, and consumer product loops.",
  },
  SaaS: {
    image: "/media/home/ai.png",
    href: "/solutions/saas-products",
    note: "Durable product platforms, admin systems, and operating software.",
  },
};

export function DomainsSection() {
  const domains = [...priorityDomains, ...secondaryDomains].map((domain) => ({
    name: domain,
    ...domainVisuals[domain],
  }));

  return (
    <section
      id="industries"
      className="bg-[#e8e8e5] pt-12 pb-20 text-[#20202c] lg:pt-16 lg:pb-24"
    >
      <div className="site-container">
        <div className="grid gap-8 border-t border-[#20202c]/28 pt-7 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            {/* <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--signal-contrast)]">
              Offerings
            </p> */}
            <h2 className="premium-reveal mt-5 max-w-2xl text-4xl font-normal leading-[1.06] tracking-tight text-[#20202c] sm:text-6xl">
              Building Systems That Cannot Fail
            </h2>
          </div>
          <div className="premium-reveal premium-delay-1 grid max-w-2xl gap-4 text-lg leading-8 text-[#55555b] lg:pt-12">
            <p>
              Engineered systems. Human clarity. Mission critical products built
              without compromise
            </p>
            <p>
              We don&apos;t deliver projects and walk away. Our engineers sit
              with yours until it&apos;s in production. Unmatched support over
              16+ years in action.
            </p>
          </div>
        </div>
        <div className="premium-stagger mt-14 grid border border-[#20202c]/16 sm:grid-cols-2 lg:grid-cols-5">
          {domains.map((domain, index) => (
            <Link
              key={domain.name}
              href={domain?.href ?? '#'}
              className="interactive-card motion-press group relative min-h-56 overflow-hidden border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 outline-none transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#171717] focus-visible:ring-2 focus-visible:ring-[var(--signal-contrast)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e8e5] sm:border-r sm:border-[#20202c]/16 lg:[&:nth-child(5n)]:border-r-0 lg:[&:nth-last-child(-n+5)]:border-b-0"
            >
              <Image
                src={domain.image}
                alt={imageAlt(domain.image, `${domain.name} visual`)}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                className="absolute inset-0 object-cover opacity-0 scale-105 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                unoptimized
              />
              <div className="absolute inset-0 bg-[#f0f0ef] transition duration-500 group-hover:bg-black/30 group-focus-visible:bg-black/30" />
              <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/5" />
              </div>

              <div className="relative z-10 min-h-48">
                <p className="text-sm text-[#20202c]/48 transition duration-500 group-hover:text-white/62 group-focus-visible:text-white/62">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="pt-16">
                  <p className="flex items-start justify-between gap-4 text-xl font-normal leading-tight text-[#20202c] transition duration-500 group-hover:-translate-y-2 group-hover:text-white group-focus-visible:-translate-y-2 group-focus-visible:text-white">
                    {domain.name}
                    <span className="text-[#20202c]/34 transition duration-500 group-hover:translate-x-1 group-hover:text-[var(--signal)] group-focus-visible:translate-x-1 group-focus-visible:text-[var(--signal)]">
                      -&gt;
                    </span>
                  </p>
                  <p className="mt-4 translate-y-3 text-sm leading-6 text-white/76 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    {domain.note}
                  </p>
                </div>
              </div>
            </Link>
          ))}

          <Link
            key={"contact"}
            href={"/contact-us"}
            className="
            interactive-card motion-press
            group relative min-h-56 overflow-hidden 
            border-b border-[#20202c]/16 bg-[#E4DCFF]
             p-5 outline-none transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] 
             hover:bg-[#24242F] focus-visible:ring-2 focus-visible:ring-[var(--signal-contrast)] 
             focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e8e5] 
             sm:border-r sm:border-[#20202c]/16 lg:[&:nth-child(5n)]:border-r-0 
             lg:[&:nth-last-child(-n+5)]:border-b-0
             "
          >
            <div className="absolute inset-0 bg-[#E4DCFF] transition duration-500 group-hover:bg-[#24242F] group-focus-visible:bg-[#24242F]" />
            <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
              {/* <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/38 to-black/16" /> */}
            </div>

            <div className="absolute inset-0 transition duration-500">
              <MoveUpRight
                size={40}
                className="absolute right-1 top-1 text-[#20202c] transition duration-500 group-hover:text-white group-focus-visible:text-white"
              />
            </div>

            <div className="relative z-10 min-h-56 flex flex-col justify-end">
              {/* <p className="text-sm text-[#20202c]/48 transition duration-500 group-hover:text-white/62 group-focus-visible:text-white/62">
                {String(10).padStart(2, "0")}
              </p> */}
              <div className="mt-auto">
                <p className="flex items-start justify-between gap-4 text-3xl font-light leading-tight text-[#20202c] transition duration-500 group-hover:-translate-y-2 group-hover:text-white group-focus-visible:-translate-y-2 group-focus-visible:text-white">
                  work <br /> with us
                </p>
                <p className="mt-4 translate-y-3 text-sm leading-6 text-white/76 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  {/* {domain.note} */}
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
