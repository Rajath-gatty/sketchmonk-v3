"use client";

import { animated, useSpring } from "@react-spring/web";
import { useState, useSyncExternalStore } from "react";
import { testimonials } from "../content";

const partnerQuotes = [
  {
    name: "Kaushik B, Scientist DRDO- DYSL",
    quote:
      "High-stakes product engineering with public details kept intentionally focused and careful.",
    person: "Defence-sector work",
  },
  ...testimonials.map((testimonial) => ({
    name: testimonial.role,
    quote: testimonial.quote,
    person: testimonial.person,
  })),

  {
    name: "Eventus",
    quote:
      "Enterprise product delivery across scalable workflows and production-ready product systems.",
    person: "Enterprise platform",
  },
] as const;

const partnerSlideStepRem = 19.75;

export function PartnersSection() {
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
    <section className="bg-[#e8e8e5] pt-12 pb-16 text-[#20202c] lg:pt-16 lg:pb-20">
      <div className="site-container">
        <div className="flex flex-col gap-8 border-t border-[#20202c]/32 pt-7 lg:flex-row lg:items-start lg:justify-between">
          <h3 className="premium-reveal max-w-5xl text-[2.6rem] font-normal leading-[1.08] tracking-tight text-[#20202c] sm:text-5xl">
            {/* What our partners say about us */}
            Years, Not Projects
          </h3>

          <div className="premium-reveal premium-delay-1 flex gap-3 lg:pt-2">
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous partner testimonial"
              className="interactive-lift motion-press grid h-11 w-11 place-items-center border border-[#20202c]/45 text-xl text-[#20202c] transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#20202c] hover:text-[#f4f4f1]"
            >
              {"<"}
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next partner testimonial"
              className="interactive-lift motion-press grid h-11 w-11 place-items-center border border-[#20202c]/45 text-xl text-[#20202c] transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#20202c] hover:text-[#f4f4f1]"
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
              className={`h-1.5 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${activeIndex === index
                  ? "w-12 bg-[#20202c]"
                  : "w-6 bg-[#20202c]/24 hover:bg-[#20202c]/50"
                }`}
            />
          ))}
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
      className={`interactive-card premium-sheen motion-press relative flex min-h-[25rem] w-[18rem] shrink-0 flex-col justify-between overflow-hidden bg-[#f0f0ef] p-5 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-[25.25rem] sm:w-[18.25rem] sm:p-6 ${active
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
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}
