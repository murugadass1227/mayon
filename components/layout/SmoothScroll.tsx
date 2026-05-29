"use client";

import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import { bindLenisAnchorLinks, destroyLenis, initLenis, shouldUseLenis } from "@/lib/lenis";

export default function SmoothScroll() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const syncLenis = () => {
      if (reduceMotion || !shouldUseLenis()) {
        destroyLenis();
        document.documentElement.classList.remove("lenis", "lenis-smooth");
        return null;
      }

      const instance = initLenis();
      return instance;
    };

    let unbindAnchors: (() => void) | undefined;
    if (syncLenis()) {
      unbindAnchors = bindLenisAnchorLinks();
    }

    const onViewportChange = () => {
      unbindAnchors?.();
      unbindAnchors = undefined;
      if (syncLenis()) {
        unbindAnchors = bindLenisAnchorLinks();
      }
    };

    const widthMq = window.matchMedia("(max-width: 1023px)");
    const pointerMq = window.matchMedia("(pointer: fine)");
    widthMq.addEventListener("change", onViewportChange);
    pointerMq.addEventListener("change", onViewportChange);

    return () => {
      widthMq.removeEventListener("change", onViewportChange);
      pointerMq.removeEventListener("change", onViewportChange);
      unbindAnchors?.();
      destroyLenis();
    };
  }, [reduceMotion]);

  return null;
}
