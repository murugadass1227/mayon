"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type MarqueeTextProps = {
  text: string;
  className?: string;
};

export default function MarqueeText({ text, className }: MarqueeTextProps) {
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [duration, setDuration] = useState(72);

  useEffect(() => {
    // Very slow, luxury pace. Slightly slower on wide screens.
    const mq = window.matchMedia("(min-width: 1280px)");
    const update = () => setDuration(mq.matches ? 92 : 72);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const strip = useMemo(() => {
    const base =
      "Dermatologist-Led Care ✦ Premium Aesthetic Centre ✦ Advanced Treatments ✦ Mayon Aesthetic Centre ✦";
    return text?.trim().length ? text : base;
  }, [text]);

  const repeated = useMemo(() => Array.from({ length: 6 }).map(() => strip).join(" \u00A0 \u00A0 "), [strip]);

  return (
    <section
      className={`relative overflow-hidden bg-[color:var(--color-forest)] text-[color:var(--color-cream)] ${className ?? ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0 pointer-events-none opacity-60 bg-[radial-gradient(circle_at_20%_50%,rgba(201,168,76,0.16),transparent_60%)]" />

      <div className="container-luxury py-6">
        <div className="relative flex items-center overflow-hidden">
          {reduceMotion ? (
            <p className="font-body text-[22px] sm:text-[28px] tracking-[0.02em] text-[color:var(--color-cream)]/90">
              {strip}
            </p>
          ) : (
            <motion.div
              className="flex whitespace-nowrap will-change-transform"
              animate={paused ? { x: 0 } : { x: ["0%", "-50%"] }}
              transition={paused ? undefined : { duration, ease: "linear", repeat: Infinity }}
            >
              <p className="font-body text-[22px] sm:text-[32px] tracking-[0.02em] text-[color:var(--color-cream)]/90">
                {repeated}
              </p>
              <p
                aria-hidden
                className="font-body text-[22px] sm:text-[32px] tracking-[0.02em] text-[color:var(--color-cream)]/90"
              >
                {repeated}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

