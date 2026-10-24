"use client";

import { animated, useSpring } from "@react-spring/web";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { testimonials } from "../content";

const partnerQuotes = [

  ...testimonials.map((testimonial) => ({
    name: testimonial.role,
    quote: testimonial.quote,
    person: testimonial.person,
  })),
] as const;

type TrackMetrics = {
  /** Distance in px between the start of two consecutive cards. */
  step: number;
  /** How far (px) the track must move for the last card to be fully visible. */
  overflow: number;
};

export function PartnersSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [metrics, setMetrics] = useState<TrackMetrics | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  // Measure how many scroll positions are actually needed so the carousel
  // stops once the last card is in view (no empty space on the right).
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const cards = track.children;
      if (cards.length === 0) return;
      const first = cards[0] as HTMLElement;
      const last = cards[cards.length - 1] as HTMLElement;
      const second = cards[1] as HTMLElement | undefined;
      const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;

      const step = second ? second.offsetLeft - first.offsetLeft : 0;
      // Keep the same gutter on the right as the track has on the left.
      const lastCardRight =
        padLeft + (last.offsetLeft - first.offsetLeft) + last.offsetWidth;
      const overflow = Math.max(0, lastCardRight - (viewport.clientWidth - padLeft));

      setMetrics((prev) =>
        prev && prev.step === step && prev.overflow === overflow
          ? prev
          : { step, overflow },
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const maxIndex = !metrics
    ? partnerQuotes.length - 1
    : metrics.overflow <= 1 || metrics.step <= 0
      ? 0
      : Math.ceil((metrics.overflow - 1) / metrics.step);
  const canScroll = maxIndex > 0;
  const currentIndex = Math.min(activeIndex, maxIndex);
  const offset = metrics
    ? Math.min(currentIndex * metrics.step, metrics.overflow)
    : 0;

  const trackSpring = useSpring({
    transform: `translate3d(${-offset}px, 0, 0)`,
    immediate: reducedMotion,
    config: {
      mass: 1,
      tension: 170,
      friction: 28,
      clamp: true,
    },
  });

  const goToPrevious = () => {
    if (!canScroll) return;
    setActiveIndex(currentIndex === 0 ? maxIndex : currentIndex - 1);
  };

  const goToNext = () => {
    if (!canScroll) return;
    setActiveIndex(currentIndex === maxIndex ? 0 : currentIndex + 1);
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
              disabled={!canScroll}
              aria-label="Previous partner testimonial"
              className="interactive-lift motion-press grid h-11 w-11 place-items-center border border-[#20202c]/45 text-xl text-[#20202c] transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#20202c] hover:text-[#f4f4f1] disabled:pointer-events-none disabled:opacity-30"
            >
              {"<"}
            </button>
            <button
              type="button"
              onClick={goToNext}
              disabled={!canScroll}
              aria-label="Next partner testimonial"
              className="interactive-lift motion-press grid h-11 w-11 place-items-center border border-[#20202c]/45 text-xl text-[#20202c] transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#20202c] hover:text-[#f4f4f1] disabled:pointer-events-none disabled:opacity-30"
            >
              {">"}
            </button>
          </div>
        </div>

        <div
          ref={viewportRef}
          className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden mt-10 sm:mt-14"
        >
          <animated.div
            ref={trackRef}
            className="bleed-container-start flex gap-5 will-change-transform sm:gap-6"
            style={trackSpring}
            aria-live="polite"
          >
            {partnerQuotes.map((quote, index) => (
              <PartnerSlide
                key={`${quote.name}-${quote.person}`}
                quote={quote}
                index={index}
                active={!canScroll || currentIndex === index}
              />
            ))}
          </animated.div>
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
