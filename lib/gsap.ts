"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let initialized = false;

export const initGSAP = (): void => {
  if (initialized || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  initialized = true;
};

export { gsap, ScrollTrigger };
