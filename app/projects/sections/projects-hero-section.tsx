import Image from "next/image";

export function ProjectsHeroSection() {
  return (
    <section className="relative isolate -mt-24 min-h-screen overflow-hidden bg-[#05070a] text-[#f4f4f1]">
      <Image
        src="/media/products/hero-bg.avif"
        alt=""
        fill
        sizes="100vw"
        quality={98}
        className="object-cover object-center"
        priority
        unoptimized
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,4,5,0.9)_0%,rgba(3,4,5,0.66)_38%,rgba(3,4,5,0.22)_72%,rgba(3,4,5,0.72)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,4,5,0.2)_0%,rgba(3,4,5,0)_42%,rgba(3,4,5,0.86)_100%)]" />
      <div className="site-container relative z-10 flex min-h-screen flex-col justify-end border-t border-white/24 pb-14 pt-32 sm:pb-18 lg:pb-20">
        {/* <p className="premium-reveal text-xs font-semibold uppercase tracking-[0.32em] text-[var(--signal)]">
          Projects
        </p> */}
        <h1 className="premium-reveal premium-delay-1 mt-6 max-w-5xl text-5xl font-normal leading-[0.98] tracking-tight text-[#f4f4f1] sm:text-7xl lg:text-[6.4rem]">
          The Work We Ship To Critical Missions
        </h1>
        <p className="premium-reveal premium-delay-2 mt-8 max-w-3xl text-lg leading-8 text-[#d7d7d2] sm:text-xl">
          {` Selected client work that shows Sketchmonk's range across high-stakes and enterprise product engineering`}
        </p>
      </div>
    </section>
  );
}
