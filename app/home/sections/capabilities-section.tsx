"use client";

import { animated, useSpring } from "@react-spring/web";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { imageAlt } from "../../content/image-alt";
import Link from "next/link";
import {
  type RefObject,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const SLIDE_DURATION = 7000;

type CapabilitySlide = {
  tab: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  proof: string;
};

const slides: CapabilitySlide[] = [
  {
    tab: "DEFENCE",
    kicker: "AI For Defence",
    title: "Automation Built for the Unforgiving",
    description:
      "Command dashboards, field workflows, and secure product layers shaped for defence, public sector, and critical operations.",
    image: "/media/home/defence.png",
    proof: "Experience across DRDO-linked work and secure operational products",
  },

  {
    tab: "CYBERSECURITY",
    kicker: "Engineering for Cyber security. ",
    title:
      "The decision layer for Cybersecurity companies building mission critical systems.",
    description:
      "We design and engineer systems that make risk, incidents, approvals, and compliance states visible to the people accountable for them.",
    image: "/media/home/cyber-security.png",
    proof: "Built for auditability, role clarity, and fast incident response",
  },
  {
    tab: "AI AUTOMATION",
    kicker: "AI Transformation",
    title:
      "AI powered systems & Agents that turn operational work into execution loops",
    description:
      "Private AI workflows, human review, reporting, and decision interfaces for teams that need speed without losing control.",
    image: "/media/home/ai.png",
    proof: "Automation programs for regulated, multi-step business operations",
  },
  {
    tab: "SECURITY OPERATIONS",
    kicker: "OPERATIONAL SECURITY",
    title: "Operational Intelligence, Fully Automated",
    description:
      "Incident queues, command views, approvals, escalation paths, and audit trails designed for high-pressure operating environments.",
    image: "/media/home/security.png",
    proof: "Response-ready systems for monitoring, governance, and control",
  },
  {
    tab: "ROBOTICS & MANUFACTURING",
    kicker: "Usable Interfaces for Robotics & Manufacturing",
    title: "From Data to dominance, By Design",
    description:
      "Telemetry views, production workflows, inventory visibility, service operations, and automation shaped around teams on the ground.",
    image: "/media/home/robot.png",
    proof:
      "Technology experience across robotics, manufacturing, and industrial automation",
  },
];

export function CapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const { slideWidth, viewportWidth } = useCarouselMetrics(
    viewportRef,
    slideRef,
  );
  const slideGap = viewportWidth >= 640 ? 24 : 16;
  const centeredOffset =
    slideWidth > 0 && viewportWidth > 0
      ? (viewportWidth - slideWidth) / 2 - activeIndex * (slideWidth + slideGap)
      : 0;

  const [progressSpring] = useSpring(
    {
      from: { progress: 0 },
      to: { progress: 1 },
      reset: true,
      immediate: reducedMotion,
      config: { duration: SLIDE_DURATION },
    },
    [activeIndex, timerResetKey, reducedMotion],
  );
  const trackSpring = useSpring({
    transform: `translate3d(${centeredOffset}px, 0, 0)`,
    immediate: reducedMotion,
    config: {
      mass: 1,
      tension: 100,
      friction: 28,
      clamp: true,
    },
  });

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
      setTimerResetKey((current) => current + 1);
    }, SLIDE_DURATION);

    return () => window.clearTimeout(timer);
  }, [activeIndex, timerResetKey, reducedMotion]);

  const selectSlide = (index: number) => {
    setActiveIndex(index);
    setTimerResetKey((current) => current + 1);
  };

  const selectPreviousSlide = () => {
    selectSlide((activeIndex - 1 + slides.length) % slides.length);
  };

  const selectNextSlide = () => {
    selectSlide((activeIndex + 1) % slides.length);
  };

  return (
    <section
      id="capabilities"
      className="bg-[#e8e8e5] py-20 text-[#171717] lg:py-24"
    >
      <div className="site-container">
        {/* <div className="mb-10 flex items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--signal-contrast)]">
              Product systems
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Platforms for critical operations.
            </h2>
          </div>
          <Link
            href="/solutions"
            className="hidden shrink-0 border border-[#171717] px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] transition hover:bg-[#171717] hover:text-white sm:inline-flex"
          >
            See all
          </Link>
        </div> */}

        <div
          className="premium-reveal flex items-center gap-3 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Capability carousel"
        >
          {slides.map((slide, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                type="button"
                key={slide.tab}
                id={`capability-tab-${index}`}
                role="tab"
                aria-selected={isActive}
                aria-controls={`capability-slide-${index}`}
                onClick={() => selectSlide(index)}
                className={`motion-press relative h-11 shrink-0 overflow-hidden px-4 text-left text-sm font-medium transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 sm:text-base ${isActive
                    ? "bg-[#d2d2ce] text-[#171717]"
                    : "bg-white text-[#9a9a94] hover:text-[#171717]"
                  }`}
              >
                <span className="relative z-10">{slide.tab}</span>
                {isActive ? (
                  <animated.span
                    key={`${slide.tab}-${timerResetKey}`}
                    className="tab-progress absolute inset-x-0 bottom-0 h-0.5 bg-[#171717]"
                    style={{
                      transform: progressSpring.progress.to(
                        (value) => `scaleX(${value})`,
                      ),
                    }}
                  />
                ) : null}
              </button>
            );
          })}
          <Link
            href="/solutions"
            className="interactive-lift ml-auto shrink-0 border border-[#171717] px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] transition hover:bg-[#171717] hover:text-white sm:hidden"
          >
            See all
          </Link>
        </div>

        <div
          ref={viewportRef}
          className="relative left-1/2 mt-10 w-screen -translate-x-1/2 overflow-hidden"
        >
          <animated.div
            className="flex gap-4 will-change-transform sm:gap-6"
            style={trackSpring}
            aria-live="polite"
          >
            {slides.map((slide, index) => (
              <div
                key={slide.tab}
                ref={index === 0 ? slideRef : undefined}
                className=" shrink-0  site-container "
              >
                <SlideCard
                  slide={slide}
                  index={index}
                  isActive={activeIndex === index}
                  reducedMotion={reducedMotion}
                />
              </div>
            ))}
          </animated.div>
          <div className="site-container pointer-events-none absolute inset-y-0 left-1/2 z-30 -translate-x-1/2">
            <button
              type="button"
              aria-label="Previous capability slide"
              onClick={selectPreviousSlide}
              className="motion-press pointer-events-auto absolute left-0 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center border border-white/50 bg-black/36 text-white backdrop-blur-md transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:border-white hover:bg-white hover:text-black active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:-translate-x-[calc(100%+0.75rem)]"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next capability slide"
              onClick={selectNextSlide}
              className="motion-press pointer-events-auto absolute right-0 top-1/2 grid h-12 w-12 -translate-y-1/2 translate-x-1/2 place-items-center border border-white/50 bg-black/36 text-white backdrop-blur-md transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:border-white hover:bg-white hover:text-black active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:translate-x-[calc(100%+0.75rem)]"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function SlideCard({
  slide,
  index,
  isActive,
  reducedMotion,
}: {
  slide: CapabilitySlide;
  index: number;
  isActive: boolean;
  reducedMotion: boolean;
}) {
  const cardSpring = useSpring({
    opacity: isActive ? 1 : 0.72,
    transform: isActive ? "scale(1)" : " scale(0.95)",
    immediate: reducedMotion,
    config: {
      mass: 1,
      tension: 140,
      friction: 24,
      clamp: true,
    },
  });
  const [hoverSpring, hoverApi] = useSpring(() => ({
    from: { hover: 0 },
    to: { hover: 0 },
    immediate: reducedMotion,
    config: { mass: 0.6, tension: 100, friction: 20, clamp: true },
  }));
  const animatedImageStyle = {
    transform: hoverSpring.hover.to(
      (value) => `scale(${1.01 + value * 0.012})`,
    ),
  };
  const content = (
    <>
      <animated.div className="absolute inset-0" style={animatedImageStyle}>
        <Image
          src={slide.image}
          alt={imageAlt(slide.image, slide.kicker)}
          fill
          sizes="100vw"
          className="object-cover"
          unoptimized
        />
      </animated.div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/42 to-black/8" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/72 to-transparent" />

      <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
        <div className="max-w-2xl bg-[#1d1d1f]/60 p-6 backdrop-blur-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/78">
            {slide.kicker}
          </p>
          <h3 className="mt-4 text-3xl font-semibold leading-[0.96] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {slide.title}
          </h3>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/78 sm:text-lg">
            {slide.description}
          </p>
        </div>

        <div className="mt-10 grid gap-3 text-sm text-white/80 sm:grid-cols-[1fr_auto] sm:items-end">
          <p className="max-w-xl border-l-2 border-[var(--signal)] pl-4">
            {slide.proof}
          </p>
          <Link
            href="/projects"
            className="interactive-lift motion-press inline-flex items-center justify-center border border-white/70 px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] transition hover:bg-white hover:text-black"
          >
            Explore projects
          </Link>
        </div>
      </div>
    </>
  );

  return (
    <animated.article
      id={`capability-slide-${index}`}
      role="tabpanel"
      aria-labelledby={`capability-tab-${index}`}
      aria-hidden={!isActive}
      onMouseEnter={() => hoverApi.start({ hover: 1 })}
      onMouseLeave={() => hoverApi.start({ hover: 0 })}
      onFocus={() => hoverApi.start({ hover: 1 })}
      onBlur={() => hoverApi.start({ hover: 0 })}
      className="relative min-h-[34rem] overflow-hidden bg-[#101010] text-white shadow-2xl shadow-black/20 sm:min-h-[38rem] lg:min-h-[42rem]"
      style={cardSpring}
    >
      {content}
    </animated.article>
  );
}

function useCarouselMetrics(
  viewportRef: RefObject<HTMLDivElement | null>,
  slideRef: RefObject<HTMLDivElement | null>,
) {
  const [metrics, setMetrics] = useState({
    slideWidth: 0,
    viewportWidth: 0,
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    const slide = slideRef.current;

    if (!viewport || !slide) {
      return;
    }

    let animationFrame = 0;
    const measure = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(() => {
        setMetrics({
          slideWidth: slide.getBoundingClientRect().width,
          viewportWidth: viewport.getBoundingClientRect().width,
        });
      });
    };
    const observer = new ResizeObserver(measure);

    observer.observe(viewport);
    observer.observe(slide);
    measure();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, [slideRef, viewportRef]);

  return metrics;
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
