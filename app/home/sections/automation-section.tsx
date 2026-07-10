import Image from "next/image";

const softwareRows = [
  {
    name: "AI Automation",
    description:
      "Automate operational workflows with private intelligence, approvals, and human review built into the product layer.",
    image: "/media/home/ai.png",
  },
  {
    name: "Defence Systems",
    description:
      "Build command interfaces, secure workflows, and mission software for high-stakes public-sector and defence environments.",
    image: "/media/home/defence.png",
  },
  {
    name: "Cyber Platforms",
    description:
      "Create products for monitoring, response, governance, and auditability across sensitive digital operations.",
    image: "/media/home/security.png",
  },
  {
    name: "Enterprise Platforms",
    description:
      "Modernize fragmented tools into dependable systems that connect data, teams, permissions, and execution.",
    image: "/media/home/ai.png",
  },
  {
    name: "Industrial Software",
    description:
      "Engineer workflow platforms for manufacturing, retail, robotics, and operational teams working close to the field.",
    image: "/media/home/robot.png",
  },
] as const;

export function AutomationSection() {
  return (
    <section
      id="ai-automation"
      className="bg-[#f4f4f1] py-24 text-[#262633] lg:py-32"
    >
      <div className="site-container">
        <h2 className="premium-reveal mx-auto text-center text-3xl font-normal leading-[1.1] tracking-tight sm:text-6xl lg:text-[3rem]">
          We design and build AI systems that power real-time decisions for
          government and commercial enterprises across APAC — from command
          centers to factory floors.
        </h2>

        <div className="mt-24">
          <p className="premium-reveal premium-delay-1 mb-8 text-xl text-[#262633]">
            Our software
          </p>
        </div>
      </div>

      <div className="premium-stagger border-t border-[#262633]/10">
        {softwareRows.map((row, index) => (
          <article
            key={row.name}
            tabIndex={0}
            className="motion-press group overflow-hidden border-b border-[#262633]/10 outline-none transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#ececea] focus-visible:bg-[#ececea]"
          >
            <div className="site-container grid gap-6 py-8 sm:py-10 lg:min-h-[14rem] lg:grid-cols-[15rem_minmax(16rem,0.55fr)_1fr_4rem] lg:items-center">
              <div className="flex h-full flex-col justify-between gap-8">
                <p className="max-w-56 text-base leading-snug text-[#262633] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-1 group-focus-visible:translate-y-1 sm:text-base">
                  {row.description}
                </p>
                <span className="text-lg text-[#262633]/70">
                  /0.{index + 1}
                </span>
              </div>

              <div className="premium-media relative min-h-44 overflow-hidden bg-[#101018] opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 lg:min-h-40 lg:translate-x-4 lg:scale-95">
                <Image
                  src={row.image}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 34vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-focus-visible:scale-105"
                  unoptimized
                />
              </div>

              <h3 className="text-6xl font-normal leading-none tracking-tight text-[#20202c] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-10 group-focus-visible:translate-x-10 sm:text-7xl lg:text-8xl">
                {row.name}
              </h3>

              <span className="hidden text-right text-lg text-[#262633]/38 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0 lg:block">
                /0.{index + 1}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
