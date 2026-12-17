"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils/cn";

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

let gsapRegistered = false;
function ensureGsapRegistered() {
  if (typeof window === "undefined" || gsapRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  gsapRegistered = true;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.55,
  y = 18,
  immediate = false,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  immediate?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={immediate ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 } })}
      transition={{ duration, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function RevealText({
  children,
  delay = 0,
  immediate = false,
  className,
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        initial={immediate ? { y: 0, opacity: 1 } : { y: "18%", opacity: 0 }}
        {...(immediate
          ? { animate: { y: 0, opacity: 1 } }
          : { whileInView: { y: 0, opacity: 1 }, viewport: { once: true, amount: 0.2 } })}
        transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function RevealImage({
  children,
  delay = 0,
  immediate = false,
  className,
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={immediate ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.03 }}
      {...(immediate
        ? { animate: { opacity: 1, scale: 1 } }
        : { whileInView: { opacity: 1, scale: 1 }, viewport: { once: true, amount: 0.15 } })}
      transition={{ duration: 0.75, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  stagger = 0.07,
  delay = 0.04,
  immediate = false,
  className,
}: {
  children: ReactNode;
  stagger?: number;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={immediate ? "show" : "hidden"}
      {...(immediate
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, amount: 0.12 } })}
      variants={{
        hidden: {},
        show: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 18 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: LUXURY_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();

  const match = value.match(/^([^\d]*)(\d[\d,]*)(.*)$/);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduceMotion || !match) return;
    const prefix = match[1] ?? "";
    const numStr = match[2] ?? "";
    const suffix = match[3] ?? "";
    const target = Number(numStr.replace(/,/g, ""));
    if (!Number.isFinite(target) || target <= 0) return;

    const hasCommas = numStr.includes(",");
    const durationMs = 950;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      const formatted = hasCommas ? current.toLocaleString("en-IN") : String(current);
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

export function AnimatedSection({
  children,
  id,
  className,
  "aria-label": ariaLabel,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  "aria-label"?: string;
}) {
  return (
    <section id={id} aria-label={ariaLabel} className={className}>
      {children}
    </section>
  );
}

export function MotionCard({
  children,
  className,
  ...props
}: HTMLMotionProps<"div"> & { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3, ease: LUXURY_EASE }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function MotionButton({
  children,
  className,
  ...props
}: HTMLMotionProps<"button"> & { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      className={className}
      whileHover={reduceMotion ? undefined : { scale: 1.015 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.25, ease: LUXURY_EASE }}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/**
 * GSAP ScrollTrigger wrapper for subtle scroll-linked elevation/opacity without scroll hijacking.
 * Cleans up automatically on route change / unmount and skips on prefers-reduced-motion.
 */
export function ScrollReveal({
  children,
  className,
  y = 22,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y, opacity: 0.92 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reduceMotion, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Lightweight GSAP ScrollTrigger parallax container for desktop viewports only.
 * Disabled on mobile (< 1024px) and when prefers-reduced-motion is active.
 */
export function ParallaxImage({
  children,
  className,
  offset = 24,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner || reduceMotion) return;
    if (window.matchMedia("(max-width: 1023px)").matches) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { y: -offset / 2 },
        {
          y: offset / 2,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [offset, reduceMotion]);

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
