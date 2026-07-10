"use client";

import { animated, useTrail } from "@react-spring/web";
import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";

function RevealTextSection({ text }: { text: string }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const words = useMemo(() => text.split(" "), [text]);
  const reducedMotion = usePrefersReducedMotion();
  const [trails, api] = useTrail(words.length, () => ({
    opacity: reducedMotion ? 1 : 0.18,
    y: reducedMotion ? 0 : 18,
    colorProgress: reducedMotion ? 1 : 0,
    config: {
      mass: 0.7,
      tension: 170,
      friction: 26,
    },
  }));

  useEffect(() => {
    if (reducedMotion) {
      api.start(() => ({ opacity: 1, y: 0, colorProgress: 1 }));
      return;
    }

    let frame = 0;

    const updateFromScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const section = sectionRef.current;

        if (!section) {
          return;
        }

        const rect = section.getBoundingClientRect();
        const viewportHeight = window.innerHeight || 1;
        const sectionTravel = viewportHeight + rect.height;
        const scrollProgress = clamp(
          (viewportHeight - rect.top) / sectionTravel,
          0,
          1,
        );

        api.start((index) => {
          const threshold = words.length <= 1 ? 0 : index / (words.length - 1);
          const wordProgress = clamp(
            (scrollProgress - threshold * 0.82) / 0.18,
            0,
            1,
          );

          return {
            opacity: 0.18 + wordProgress * 0.82,
            y: (1 - wordProgress) * 18,
            colorProgress: wordProgress,
          };
        });
      });
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, [api, reducedMotion, words.length]);

  return (
    <section ref={sectionRef} className="bg-[#e8e8e5]  text-[#20202c] ">
      <div className="site-container border-y border-[#20202c]/28 py-7">
        {/* <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--signal-contrast)]">
          Operating thesis
        </p> */}
        <h2 className="my-8 max-w-6xl text-4xl font-normal leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          {trails.map((style, index) => (
            <animated.span
              key={`${words[index]}-${index}`}
              className="mr-[0.22em] inline-block will-change-transform"
              style={{
                opacity: style.opacity,
                transform: style.y.to(
                  (value) => `translate3d(0, ${value}px, 0)`,
                ),
                color: style.colorProgress.to({
                  range: [0, 1],
                  output: ["rgba(32,32,44,0.24)", "rgba(32,32,44,1)"],
                }),
              }}
            >
              {words[index]}
            </animated.span>
          ))}
        </h2>
      </div>
    </section>
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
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

export default RevealTextSection;
