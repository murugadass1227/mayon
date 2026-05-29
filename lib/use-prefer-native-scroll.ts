"use client";

import { useEffect, useState } from "react";

/** True on mobile / touch — native scroll + immediate section visibility. */
export function usePreferNativeScroll(): boolean {
  const [prefer, setPrefer] = useState(true);

  useEffect(() => {
    const update = () => {
      const narrow = window.matchMedia("(max-width: 1023px)").matches;
      const coarse = !window.matchMedia("(pointer: fine)").matches;
      setPrefer(narrow || coarse);
    };

    update();
    const widthMq = window.matchMedia("(max-width: 1023px)");
    const pointerMq = window.matchMedia("(pointer: fine)");
    widthMq.addEventListener("change", update);
    pointerMq.addEventListener("change", update);
    return () => {
      widthMq.removeEventListener("change", update);
      pointerMq.removeEventListener("change", update);
    };
  }, []);

  return prefer;
}
