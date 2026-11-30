"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";

function RevealTextSection({ text }: { text: string }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const words = useMemo(() => text.split(" "), [text]);
  const reducedMotion = usePrefersReducedMotion();

  const updateFill = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    const spans = wordRefs.current;

    if (reducedMotion) {
      for (const span of spans) {
        if (span) span.style.backgroundPosition = "0% 0";
      }
      return;
    }

    // Group words by visual line and collect line geometry
    const lineMap = new Map<number, { index: number; left: number; right: number }>();
    let lineCount = 0;
    const wordInfo: { lineIdx: number; startFrac: number; endFrac: number }[] = [];

    for (let i = 0; i < spans.length; i++) {
      const span = spans[i];
      if (!span) {
        wordInfo.push({ lineIdx: 0, startFrac: 0, endFrac: 0 });
        continue;
      }

      const top = span.offsetTop;
      if (!lineMap.has(top)) {
        lineMap.set(top, { index: lineCount++, left: span.offsetLeft, right: span.offsetLeft + span.offsetWidth });
      } else {
        const line = lineMap.get(top)!;
        line.left = Math.min(line.left, span.offsetLeft);
        line.right = Math.max(line.right, span.offsetLeft + span.offsetWidth);
      }
    }

    // Now calculate each word's fractional position within its line
    for (let i = 0; i < spans.length; i++) {
      const span = spans[i];
      if (!span) {
        wordInfo.push({ lineIdx: 0, startFrac: 0, endFrac: 0 });
        continue;
      }

      const line = lineMap.get(span.offsetTop)!;
      const lineWidth = line.right - line.left || 1;
      wordInfo.push({
        lineIdx: line.index,
        startFrac: (span.offsetLeft - line.left) / lineWidth,
        endFrac: (span.offsetLeft + span.offsetWidth - line.left) / lineWidth,
      });
    }

    const totalLines = lineCount || 1;

    const rect = section.getBoundingClientRect();
    const viewportHeight = window.innerHeight || 1;

    // Animation completes early: fill finishes by ~60% of section scroll
    const sectionTravel = viewportHeight + rect.height * 0.5;
    const raw = (viewportHeight - rect.top) / sectionTravel;
    const scrollProgress = clamp(raw, 0, 1);

    // Each line gets an equal share of the scroll range
    const lineWindow = 1 / totalLines;

    for (let i = 0; i < spans.length; i++) {
      const span = spans[i];
      if (!span) continue;

      const info = wordInfo[i];

      // When does this line's sweep happen within the overall scroll
      const lineStart = info.lineIdx * lineWindow * 0.85; // stagger lines over 85% of scroll
      const lineEnd = lineStart + lineWindow;

      // How far through this line's sweep are we (0 = sweep hasn't started, 1 = sweep finished)
      const lineSweep = clamp((scrollProgress - lineStart) / (lineEnd - lineStart), 0, 1);

      // Map the sweep position to this word's position in the line
      // Word starts filling when sweep reaches its left edge, fully filled at right edge
      const wordFill = clamp(
        (lineSweep - info.startFrac) / (info.endFrac - info.startFrac || 0.01),
        0,
        1,
      );

      const position = 100 - wordFill * 100;
      span.style.backgroundPosition = `${position}% 0`;
    }
  }, [reducedMotion, words.length]);



  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateFill);
    };

    updateFill();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateFill]);

  return (
    <section ref={sectionRef} className="bg-[#e8e8e5] text-[#20202c]">
      <div className="site-container border-y border-[#20202c]/28 py-7">
        <h2 className="my-8 max-w-6xl text-4xl font-normal leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          {/* A real space between words, not just margin, so crawlers and
              screen readers read the heading as words */}
          {words.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              {index > 0 ? " " : null}
              <span
                ref={(el) => { wordRefs.current[index] = el; }}
                className="inline-block"
                style={{
                  background:
                    "linear-gradient(to right, rgba(32,32,44,1) 50%, rgba(32,32,44,0.18) 50%)",
                  backgroundSize: "200% 100%",
                  backgroundPosition: "100% 0",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  color: "transparent",
                }}
              >
                {word}
              </span>
            </Fragment>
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
