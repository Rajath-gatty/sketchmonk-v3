import Image from "next/image";
import Link from "next/link";
import { company } from "../../content/site";
import { HeroNote } from "./hero-note";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate min-h-screen overflow-hidden bg-[#111315] px-4 pb-10 pt-24 text-white sm:px-6 lg:px-8"
    >
      <Image
        src="/media/hero-bg.png"
        alt="Mission-grade defence operator with tactical equipment"
        fill
        priority
        sizes="100vw"
        className="-z-30 object-cover object-center"
      />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(0,0,0,0.86),rgba(0,0,0,0.38)_45%,rgba(0,0,0,0.78)),linear-gradient(180deg,rgba(8,10,12,0.74),rgba(8,10,12,0.16)_38%,rgba(8,10,12,0.88))]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_52%_46%,rgba(228,219,255,0.24),transparent_30rem)]" />
      <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col justify-center">
        <div className="relative mx-auto w-full max-w-6xl pt-20 text-center">
          <h1 className="premium-reveal mx-auto max-w-6xl text-4xl font-semibold leading-[0.92] tracking-normal text-white sm:text-5xl lg:text-6xl">
            Mission-Grade AI for Every Decision
          </h1>
        </div>
        <div className="mx-auto mt-10 grid w-full max-w-5xl gap-6 text-center">
          <p className="premium-reveal premium-delay-1 mx-auto max-w-3xl text-lg leading-8 text-zinc-300 sm:text-xl">
            Intelligence, Engineered for Consequence
          </p>
          <div className="premium-reveal premium-delay-2 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact-us"
              className="interactive-lift motion-press border border-white bg-white px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:bg-transparent hover:text-white"
            >
              Get Started
            </Link>
            <a
              href="#work"
              className="interactive-lift motion-press border border-white/25 px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white hover:text-black"
            >
              Explore impact
            </a>
          </div>
          {/* <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
            {trustLogos.slice(0, 7).map((logo) => (
              <span key={logo}>{logo}</span>
            ))}
          </div> */}
        </div>
      </div>
      <HeroNote text={company.description} />
    </section>
  );
}
