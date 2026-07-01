"use client";

import { animated, useSpring } from "@react-spring/web";
import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { proofCards, testimonials } from "../content";

const partnerQuotes = [
  ...testimonials.map((testimonial) => ({
    name: testimonial.role,
    quote: testimonial.quote,
    person: testimonial.person,
  })),
  {
    name: "DRDO",
    quote:
      "High-stakes product engineering with public details kept intentionally focused and careful.",
    person: "Defence-sector work",
  },
  {
    name: "Eventus",
    quote:
      "Enterprise product delivery across scalable workflows and production-ready product systems.",
    person: "Enterprise platform",
  },
] as const;

const partnerSlideStepRem = 19.75;

export function ProofSection() {
  const [featured] = proofCards;
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const maxIndex = partnerQuotes.length - 1;
  const trackSpring = useSpring({
    transform: `translate3d(${-activeIndex * partnerSlideStepRem}rem, 0, 0)`,
    immediate: reducedMotion,
    config: {
      mass: 1,
      tension: 170,
      friction: 28,
      clamp: true,
    },
  });

  const goToPrevious = () => {
    setActiveIndex((current) => (current === 0 ? maxIndex : current - 1));
  };

  const goToNext = () => {
    setActiveIndex((current) => (current === maxIndex ? 0 : current + 1));
  };

  return (
    <section id="work" className="bg-[#e8e8e5] py-20 text-[#20202c] lg:py-28">
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch">
          <Link
            href="/projects/drdo"
            className="group relative min-h-[30rem] overflow-hidden bg-[#111] lg:min-h-[36rem]"
          >
            <Image
              src="/media/sketchmonk-field-operations.svg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/18 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                {featured.client} / {featured.sector}
              </p>
              <p className="mt-4 max-w-xl text-2xl leading-tight text-white sm:text-3xl">
                {featured.title}
              </p>
            </div>
          </Link>

          <div className="flex min-h-[30rem] flex-col justify-center bg-[#f8f8f5] p-8 lg:min-h-[36rem] lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#6843e6]">
              Featured proof
            </p>
            <h2 className="mt-6 text-5xl font-normal leading-[1.05] tracking-tight sm:text-6xl lg:text-[5.2rem]">
              There is serious technology left to build.
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#505057]">
              Sketchmonk helps teams turn high-stakes workflows into secure,
              usable product systems across defence, AI automation, robotics,
              industrial operations, and enterprise platforms.
            </p>
            <Link
              href="/projects"
              className="mt-10 inline-flex w-fit border border-[#20202c] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition hover:bg-[#20202c] hover:text-white"
            >
              Explore work
            </Link>
          </div>
        </div>

        <div className="mt-28 lg:mt-32">
          <div className="flex flex-col gap-8 border-t border-[#20202c]/32 pt-7 lg:flex-row lg:items-start lg:justify-between">
            <h3 className="max-w-5xl text-[2.6rem] font-normal leading-[1.08] tracking-tight text-[#20202c] sm:text-5xl">
              What our partners say about us
            </h3>

            <div className="flex gap-3 lg:pt-2">
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Previous partner testimonial"
                className="grid h-11 w-11 place-items-center border border-[#20202c]/45 text-xl text-[#20202c] transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#20202c] hover:text-[#f4f4f1]"
              >
                {"<"}
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next partner testimonial"
                className="grid h-11 w-11 place-items-center border border-[#20202c]/45 text-xl text-[#20202c] transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#20202c] hover:text-[#f4f4f1]"
              >
                {">"}
              </button>
            </div>
          </div>

          <div className="relative left-1/2 mt-24 w-screen -translate-x-1/2 overflow-hidden sm:mt-28">
            <animated.div
              className="bleed-container-start flex gap-5 will-change-transform sm:gap-6"
              style={trackSpring}
              aria-live="polite"
            >
              {partnerQuotes.map((quote, index) => (
                <PartnerSlide
                  key={`${quote.name}-${quote.person}`}
                  quote={quote}
                  index={index}
                  active={activeIndex === index}
                />
              ))}
            </animated.div>
          </div>

          <div className="mt-8 flex gap-2">
            {partnerQuotes.map((quote, index) => (
              <button
                type="button"
                key={quote.name}
                aria-label={`Show ${quote.name} testimonial`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 transition-all duration-300 ${
                  activeIndex === index
                    ? "w-12 bg-[#20202c]"
                    : "w-6 bg-[#20202c]/24 hover:bg-[#20202c]/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PartnerSlide({
  quote,
  index,
  active,
}: {
  quote: (typeof partnerQuotes)[number];
  index: number;
  active: boolean;
}) {
  return (
    <article
      className={`relative flex min-h-[25rem] w-[18rem] shrink-0 flex-col justify-between overflow-hidden bg-[#f0f0ef] p-5 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-[25.25rem] sm:w-[18.25rem] sm:p-6 ${
        active
          ? "opacity-100"
          : "opacity-65 grayscale-[0.15] hover:opacity-100 hover:grayscale-0"
      }`}
      style={{
        clipPath:
          "polygon(0 0, calc(100% - 3rem) 0, 100% 3rem, 100% 100%, 0 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute right-0 top-0 h-12 w-12 bg-[#e8e8e5]"
        style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
      />
      <div>
        <p className="max-w-[13rem] text-lg font-normal uppercase leading-tight tracking-wide text-[#4a4a4f]">
          {quote.name}
        </p>
        <span className="mt-5 block text-sm text-[#20202c]/42">
          /0.{index + 1}
        </span>
      </div>

      <div>
        <blockquote className="text-[1.08rem] font-normal leading-6 text-[#7a7a7d]">
          &ldquo;{quote.quote}&rdquo;
        </blockquote>
        <p className="mt-5 text-sm text-[#20202c]/48">{quote.person}</p>
      </div>
    </article>
  );
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      mediaQuery.addEventListener("change", onStoreChange);

      return () => mediaQuery.removeEventListener("change", onStoreChange);
    },
    () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}
