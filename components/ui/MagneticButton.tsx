"use client";

import { Slot } from "@radix-ui/react-slot";
import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";

type MagneticButtonProps = {
  children: React.ReactNode;
  className?: string;
  asChild?: boolean;
  strength?: number; // 0..1
};

export default function MagneticButton({ children, className, asChild, strength = 0.22 }: MagneticButtonProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [xy, setXy] = useState({ x: 0, y: 0 });
  const Comp = asChild ? Slot : "div";

  const onMove = (e: React.MouseEvent) => {
    if (reduceMotion) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    setXy({ x: dx * strength * 0.18, y: dy * strength * 0.18 });
  };

  const onLeave = () => setXy({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={{ x: xy.x, y: xy.y }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="inline-block"
    >
      <Comp className={className}>{children}</Comp>
    </motion.div>
  );
}

