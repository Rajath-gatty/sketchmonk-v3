import Image from "next/image";
import Link from "next/link";

const featuredClientLogos = [
  { name: "DRDO", src: "/media/clients/drdo.png" },
  {
    name: "Government of India",
    src: "/media/clients/government-of-india.png",
  },
  { name: "Trend Micro", src: "/media/clients/trend-micro.png" },
  { name: "Cleanstart", src: "/media/clients/cleanstart.png" },
] as const;

export function ProofSection() {
  return (
    <section
      id="work"
      className="bg-[#e8e8e5] pt-20 pb-12 text-[#20202c] lg:pt-28 lg:pb-16"
    >
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch">
          <Link
            href="/projects/drdo"
            className="interactive-card premium-sheen motion-press premium-reveal group relative min-h-[30rem] overflow-hidden bg-[#111] lg:min-h-[36rem]"
          >
            <Image
              src="/media/home/proof-section/drdo.png"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover origin-left transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/18 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                DRDO / DEFENSE
              </p>
              <p className="mt-4 max-w-xl text-2xl leading-tight text-white sm:text-3xl">
                {"AI  for defense: from command centers to the field"}
              </p>
            </div>
          </Link>

          <div className="premium-reveal premium-delay-1 flex min-h-[30rem] flex-col justify-center bg-[#f8f8f5] p-8 lg:min-h-[36rem] lg:p-14">
            {/* <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--signal-contrast)]">
              Featured proof
            </p> */}
            <h2 className="mt-6 text-5xl font-normal leading-[1.05] tracking-tight sm:text-6xl lg:text-[5.2rem]">
              Building Where Speed Meets Certainty
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#505057]">
              SketchMonk design and build technology for environments where
              seconds count. AI-powered systems that perform securely without
              compromise.
            </p>
            <div className="premium-stagger mt-10 grid grid-cols-2 border border-[#20202c]/14 sm:grid-cols-4">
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
            <Link
              href="/projects"
              className="interactive-lift motion-press mt-10 inline-flex w-fit border border-[#20202c] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition hover:bg-[#20202c] hover:text-white"
            >
              Explore work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
