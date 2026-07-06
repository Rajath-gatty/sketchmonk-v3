"use client";

import { animated, useTransition } from "@react-spring/web";
import {
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/utils";

type InViewOptions = {
  once?: boolean;
  rootMargin?: string;
  threshold?: number;
};

type InViewSectionTransitionProps = InViewOptions & {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  delay?: number;
  distance?: number;
};

type InViewTextTransitionProps = InViewOptions & {
  text: string;
  className?: string;
  wordClassName?: string;
  trail?: number;
  distance?: number;
};

export function InViewSectionTransition({
  children,
  className,
  contentClassName,
  delay = 0,
  distance = 28,
  once = true,
  rootMargin = "0px 0px -18% 0px",
  threshold = 0.12,
}: InViewSectionTransitionProps) {
  const { ref, inView } = useInView({ once, rootMargin, threshold });
  const reducedMotion = usePrefersReducedMotion();
  const transitions = useTransition(inView || reducedMotion ? ["visible"] : [], {
    keys: (item) => item,
    from: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : distance },
    enter: { opacity: 1, y: 0 },
    leave: {
      opacity: once || reducedMotion ? 1 : 0,
      y: once || reducedMotion ? 0 : distance * 0.45,
    },
    delay: reducedMotion ? 0 : delay,
    immediate: reducedMotion,
    config: {
      mass: 0.8,
      tension: 170,
      friction: 24,
      clamp: true,
    },
  });

  return (
    <div
      ref={(node) => {
        ref.current = node;
      }}
      className={className}
    >
      {transitions((style) => (
        <animated.div
          className={cn("will-change-transform", contentClassName)}
          style={{
            opacity: style.opacity,
            transform: style.y.to((value) => `translate3d(0, ${value}px, 0)`),
          }}
        >
          {children}
        </animated.div>
      ))}
    </div>
  );
}

export function InViewTextTransition({
  text,
  className,
  wordClassName,
  trail = 36,
  distance = 18,
  once = true,
  rootMargin = "0px 0px -20% 0px",
  threshold = 0.2,
}: InViewTextTransitionProps) {
  const { ref, inView } = useInView({ once, rootMargin, threshold });
  const reducedMotion = usePrefersReducedMotion();
  const words = useMemo(
    () =>
      text
        .trim()
        .split(/\s+/)
        .map((word, index) => ({ id: `${word}-${index}`, word })),
    [text],
  );
  const transitions = useTransition(inView || reducedMotion ? words : [], {
    keys: (item) => item.id,
    from: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : distance },
    enter: { opacity: 1, y: 0 },
    leave: {
      opacity: once || reducedMotion ? 1 : 0,
      y: once || reducedMotion ? 0 : distance * 0.45,
    },
    trail: reducedMotion ? 0 : trail,
    immediate: reducedMotion,
    config: {
      mass: 0.7,
      tension: 180,
      friction: 24,
      clamp: true,
    },
  });

  return (
    <span
      ref={(node) => {
        ref.current = node;
      }}
      className={className}
      aria-label={text}
    >
      {transitions((style, item) => (
        <animated.span
          aria-hidden="true"
          className={cn(
            "mr-[0.22em] inline-block will-change-transform",
            wordClassName,
          )}
          style={{
            opacity: style.opacity,
            transform: style.y.to((value) => `translate3d(0, ${value}px, 0)`),
          }}
        >
          {item.word}
        </animated.span>
      ))}
    </span>
  );
}

function useInView({
  once = true,
  rootMargin = "0px",
  threshold = 0,
}: InViewOptions) {
  const elementRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);

          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [once, rootMargin, threshold]);

  return { ref: elementRef, inView };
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
