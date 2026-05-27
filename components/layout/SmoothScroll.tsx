"use client";

import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import { bindLenisAnchorLinks, destroyLenis, initLenis } from "@/lib/lenis";

export default function SmoothScroll() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      document.documentElement.classList.remove("lenis", "lenis-smooth");
      return;
    }

    const instance = initLenis();
    if (!instance) return;

    const unbindAnchors = bindLenisAnchorLinks();

    return () => {
      unbindAnchors();
      destroyLenis();
    };
  }, [reduceMotion]);

  return null;
}
