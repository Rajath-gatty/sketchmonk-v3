import Image from "next/image";
import { trustLogos } from "../content";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate min-h-screen overflow-hidden bg-[#111315] px-4 pb-10 pt-32 sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_35%,rgba(104,67,230,0.18),transparent_26rem),linear-gradient(180deg,#191d20,#070707_72%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.2),transparent_38rem)]" />
      <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col justify-center">
        <div className="relative mx-auto w-full max-w-5xl">
          <div className="relative mx-auto aspect-[16/9] max-h-[32rem] overflow-hidden border border-white/10 bg-[#090b0d] shadow-2xl shadow-black/70">
            <div className="absolute inset-x-[7%] top-[8%] h-[68%] border border-white/10 bg-[#151a22]">
              <Image
                src="/media/project-enterprise-platform-photo.png"
                alt="AI automation console with workflow routing and operational telemetry"
                fill
                priority
                className="object-cover"
              />
            </div>
            <div className="absolute inset-x-[13%] bottom-[8%] h-[13%] rounded-b-[2rem] border border-white/10 bg-gradient-to-b from-[#303030] to-[#101010]" />
            <div className="absolute inset-x-[4%] bottom-[4%] h-[6%] rounded-full bg-black/60 blur-xl" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.45),transparent_28%,transparent_72%,rgba(0,0,0,0.45))]" />
          </div>
          <h1 className="pointer-events-none absolute left-1/2 top-1/2 w-full max-w-5xl -translate-x-1/2 -translate-y-1/2 text-center text-5xl font-semibold leading-[0.92] tracking-normal text-white sm:text-7xl lg:text-8xl">
            Serious technology products for every critical decision.
          </h1>
        </div>
        <div className="mx-auto mt-10 grid w-full max-w-5xl gap-6 text-center">
          <p className="mx-auto max-w-3xl text-lg leading-8 text-zinc-300 sm:text-xl">
            Sketchmonk designs and engineers AI-centered automation, secure
            product platforms, robotics interfaces, and enterprise systems for
            teams operating where reliability matters.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#contact"
              className="border border-white bg-white px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:bg-transparent hover:text-white"
            >
              Get Started
            </a>
            <a
              href="#work"
              className="border border-white/25 px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white hover:text-black"
            >
              Explore impact
            </a>
          </div>
          <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
            {trustLogos.slice(0, 7).map((logo) => (
              <span key={logo}>{logo}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
