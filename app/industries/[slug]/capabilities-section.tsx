"use client";

import { useRef, useState, useCallback, useEffect } from "react";

import type { IndustrySystem } from "../../content/industries";

type CapabilitiesSectionProps = {
  systems: IndustrySystem[];
};

export function CapabilitiesSection({ systems }: CapabilitiesSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.querySelector<HTMLElement>(
      "[data-capability-card]"
    )?.offsetWidth;
    const amount = cardWidth ? cardWidth + 1 : 340;
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden bg-[#161621] text-[#f4f4f1]">
      {/* Subtle background texture */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 20% 60%, rgba(40, 70, 90, 0.35) 0%, transparent 70%), radial-gradient(ellipse 80% 60% at 80% 30%, rgba(30, 50, 70, 0.2) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10">
        {/* Description block */}
        <div className="site-container py-12 lg:py-16">
          <h2 className="premium-reveal max-w-5xl text-[clamp(1.6rem,4vw,2.8rem)] font-light leading-[1.25] tracking-tight text-white/90">
            Common systems we build
          </h2>
        </div>

        {/* Divider + Capabilities header */}
        <div className="site-container">
          <div className="flex items-center justify-between border-t border-white/16 pt-6 pb-6">
            <p className="premium-reveal text-xs font-semibold uppercase tracking-[0.28em] text-white/50">
              Capabilities
            </p>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Scroll left"
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                className="flex h-10 w-10 items-center justify-center border border-white/16 text-white/60 transition duration-300 hover:border-white/40 hover:text-white disabled:cursor-default disabled:border-white/8 disabled:text-white/20"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.25 4.5L6.75 9L11.25 13.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Scroll right"
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                className="flex h-10 w-10 items-center justify-center border border-white/16 text-white/60 transition duration-300 hover:border-white/40 hover:text-white disabled:cursor-default disabled:border-white/8 disabled:text-white/20"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.75 4.5L11.25 9L6.75 13.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable cards — bleed to the right */}
        <div className="bleed-container-start pb-16 lg:pb-20">
          <div
            ref={scrollRef}
            className="scrollbar-hide flex gap-3 overflow-x-auto"
            style={{ scrollbarWidth: "none" }}
          >
            {systems.map((system, index) => (
              <article
                key={system.title}
                data-capability-card
                className="signal-tile group relative flex min-h-[10rem] w-[clamp(17rem,30vw,22rem)] shrink-0 flex-col justify-between border border-white/10 bg-white/[0.04] p-6 transition duration-500 hover:bg-white/[0.08] border-b-4 border-b-[#535362]"
              >
                <p className="text-sm tabular-nums text-white/30 transition duration-300 group-hover:text-white/50">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-10 text-lg font-normal leading-snug text-white/85 transition duration-300 group-hover:text-white mb-4">
                  {system.title}
                </h3>
                <p className="mt-2 text-sm font-normal text-white/85 transition duration-300 group-hover:text-white">
                  {system.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
