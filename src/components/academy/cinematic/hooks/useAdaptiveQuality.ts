"use client";

import { useCallback, useEffect, useState } from "react";
import type { Story } from "@/lib/academy/story";
import { detectWebGL2 } from "./useWebGLSupport";

export type ExperienceMode = "initial" | "static" | "posters" | "webgl";

export function useAdaptiveQuality(story: Story) {
  const [mode, setMode] = useState<ExperienceMode>("initial");
  const [low, setLow] = useState(false);

  const fallbackToPosters = useCallback(() => setMode("posters"), []);
  const degradeQuality = useCallback(() => setLow(true), []);

  useEffect(() => {
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const breakpointQuery = window.matchMedia("(width < 1024px)");
    const shortQuery = window.matchMedia("(height < 480px)");

    function evaluate() {
      if (reducedQuery.matches || shortQuery.matches) {
        setMode("static");
        return;
      }

      const mobile = window.innerWidth < 1024;
      const preset = mobile ? story.mobile : story.desktop;
      const webgl = detectWebGL2();

      if (!webgl.supported) {
        setMode("posters");
        return;
      }

      const lowCpu = typeof navigator !== "undefined" && navigator.hardwareConcurrency <= 4;
      const lowMemory =
        typeof navigator !== "undefined" &&
        "deviceMemory" in navigator &&
        Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;

      setLow(preset === "low" || (preset === "auto" && (mobile || lowCpu || lowMemory)));
      setMode("webgl");
    }

    evaluate();
    reducedQuery.addEventListener("change", evaluate);
    shortQuery.addEventListener("change", evaluate);
    breakpointQuery.addEventListener("change", evaluate);
    return () => {
      reducedQuery.removeEventListener("change", evaluate);
      shortQuery.removeEventListener("change", evaluate);
      breakpointQuery.removeEventListener("change", evaluate);
    };
  }, [story]);

  return { mode, low, fallbackToPosters, degradeQuality };
}
