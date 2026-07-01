"use client";

import { animated, useSpring } from "@react-spring/web";
import Image from "next/image";
import Link from "next/link";
import {
  type RefObject,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const SLIDE_DURATION = 5600;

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
    tab: "AI Automation",
    kicker: "AI OPERATIONS",
    title: "Agentic systems that turn operational work into execution loops",
    description:
      "Private AI workflows, human review, reporting, and decision interfaces for teams that need speed without losing control.",
    image: "/media/project-enterprise-platform-photo.png",
    proof: "Automation programs for regulated, multi-step business operations",
  },
  {
    tab: "Defence Systems",
    kicker: "MISSION SOFTWARE",
    title: "High-stakes interfaces for teams working where clarity matters",
    description:
      "Command dashboards, field workflows, and secure product layers shaped for defence, public sector, and critical operations.",
    image: "/media/project-defence-operations.png",
    proof: "Experience across DRDO-linked work and secure operational products",
  },
  {
    tab: "Cyber Platforms",
    kicker: "SECURE PRODUCTS",
    title: "Cyber-resilient platforms for monitoring, response, and governance",
    description:
      "We design and engineer systems that make risk, incidents, approvals, and compliance states visible to the people accountable for them.",
    image: "/media/project-fintech-console-photo.png",
    proof: "Built for auditability, role clarity, and fast incident response",
  },
  {
    tab: "Systems Migration",
    kicker: "ENTERPRISE MODERNIZATION",
    title: "Legacy workflows rebuilt as reliable, scalable product systems",
    description:
      "Data models, permissions, workflow logic, and interface states are mapped before engineering begins, reducing migration risk.",
    image: "/media/project-enterprise-platform-photo.png",
    proof: "From fragmented tools to coherent operating platforms",
  },
  {
    tab: "Interoperability",
    kicker: "CONNECTED OPERATIONS",
    title: "Connect the tools, data, teams, and decision layers already in motion",
    description:
      "Sketchmonk builds integration layers that make existing systems usable together, from internal tools to partner-facing platforms.",
    image: "/media/project-enterprise-platform-photo.png",
    proof: "Useful for multi-vendor, multi-team operating environments",
  },
  {
    tab: "Industrial OS",
    kicker: "MANUFACTURING",
    title: "Operational software for industrial, retail, and consumer systems",
    description:
      "Production workflows, inventory visibility, service operations, and internal automation shaped around the realities of teams on the ground.",
    image: "/media/project-robotics-telemetry-photo.png",
    proof: "Technology experience across manufacturing and consumer retail",
  },
  {
    tab: "AI Programs",
    kicker: "AI CENTERED DELIVERY",
    title: "From AI opportunity maps to deployable automation products",
    description:
      "We identify the workflows worth automating, build the product layer, and ship adoption-ready systems with measurable operating outcomes.",
    image: "/media/project-enterprise-platform-photo.png",
    proof: "Strategy, design, engineering, and iteration under one delivery team",
  },
  {
    tab: "Product Engineering",
    kicker: "FULL STACK TEAMS",
    title: "Serious product engineering from first architecture to release",
    description:
      "Research, product design, frontend, backend, AI integration, QA, and launch support for companies building durable software.",
    image: "/media/project-enterprise-platform-photo.png",
    proof: "Built with the speed of a studio and the rigor of a product team",
  },
];

export function CapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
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
      ? (viewportWidth - slideWidth) / 2 -
        activeIndex * (slideWidth + slideGap)
      : 0;

  const progressSpring = useSpring({
    from: { progress: 0 },
    to: { progress: 1 },
    reset: true,
    immediate: reducedMotion,
    config: { duration: SLIDE_DURATION },
  });
  const trackSpring = useSpring({
    transform: `translate3d(${centeredOffset}px, 0, 0)`,
    immediate: reducedMotion,
    config: {
      mass: 1,
      tension: 170,
      friction: 28,
      clamp: true,
    },
  });

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, SLIDE_DURATION);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <section
      id="capabilities"
      className="bg-[#e8e8e5] py-20 text-[#171717] lg:py-24"
    >
      <div className="site-container">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#6843e6]">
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
        </div>

        <div
          className="flex items-center gap-3 overflow-x-auto pb-2"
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
                onClick={() => setActiveIndex(index)}
                className={`relative h-11 shrink-0 overflow-hidden px-4 text-left text-sm font-medium transition sm:text-base ${
                  isActive
                    ? "bg-[#d2d2ce] text-[#171717]"
                    : "bg-white text-[#9a9a94] hover:text-[#171717]"
                }`}
              >
                <span className="relative z-10">{slide.tab}</span>
                {isActive ? (
                  <animated.span
                    key={slide.tab}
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
            className="ml-auto shrink-0 border border-[#171717] px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] transition hover:bg-[#171717] hover:text-white sm:hidden"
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
                className="w-[86vw] shrink-0 sm:w-[78vw] xl:w-[76vw] 2xl:w-[72vw]"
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
    transform: isActive
      ? "translate3d(0px, 0, 0) scale(1)"
      : "translate3d(0px, 14px, 0) scale(0.985)",
    immediate: reducedMotion,
    config: {
      mass: 0.8,
      tension: 170,
      friction: 24,
      clamp: true,
    },
  });
  const [hoverSpring, hoverApi] = useSpring(() => ({
    from: { hover: 0 },
    to: { hover: 0 },
    immediate: reducedMotion,
    config: { mass: 0.6, tension: 240, friction: 20, clamp: true },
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
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          unoptimized
        />
      </animated.div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/42 to-black/8" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/72 to-transparent" />

      <div
        className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10"
      >
        <div className="max-w-3xl bg-[#1d1d1f]/88 p-6 backdrop-blur-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/78">
            {slide.kicker}
          </p>
          <h3 className="mt-4 text-4xl font-semibold leading-[0.96] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {slide.title}
          </h3>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/78 sm:text-lg">
            {slide.description}
          </p>
        </div>

        <div className="mt-10 grid gap-3 text-sm text-white/80 sm:grid-cols-[1fr_auto] sm:items-end">
          <p className="max-w-xl border-l-2 border-[#6843e6] pl-4">
            {slide.proof}
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center border border-white/70 px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] transition hover:bg-white hover:text-black"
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
      className="signal-scan relative min-h-[34rem] overflow-hidden bg-[#101010] text-white shadow-2xl shadow-black/20 sm:min-h-[38rem] lg:min-h-[42rem]"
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
    () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}
