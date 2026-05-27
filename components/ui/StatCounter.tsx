"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

type StatCounterProps = {
  label: string;
  value: number;
  suffix?: string;
  className?: string;
};

function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-IN").format(n);
}

export default function StatCounter({ label, value, suffix, className }: StatCounterProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.3, once: true });
  const [display, setDisplay] = useState(0);

  const target = useMemo(() => Math.max(0, Math.round(value)), [value]);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setDisplay(target);
      return;
    }

    const start = performance.now();
    const durationMs = 1100;

    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(target * eased));
      if (p < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, reduceMotion, target]);

  return (
    <div ref={ref} className={`glass-luxury rounded-2xl px-5 py-4 ${className ?? ""}`}>
      <p className="label-luxury text-[color:var(--color-sage)]">{label}</p>
      <motion.p
        className="mt-2 font-heading text-[32px] sm:text-[40px] font-[700] tracking-[-0.02em] text-[color:var(--color-charcoal)]"
        initial={{ opacity: 0, y: 8 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {formatNumber(display)}
        {suffix ?? ""}
      </motion.p>
    </div>
  );
}

