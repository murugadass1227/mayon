"use client";

import Lenis from "@studio-freight/lenis";
import { gsap, ScrollTrigger, initGSAP } from "./gsap";

type LenisInstance = Lenis;

let lenis: LenisInstance | null = null;
let rafId = 0;

const luxuryEase = (t: number): number => 1 - Math.pow(1 - t, 4);

/** Lenis breaks Framer `whileInView` on touch / narrow viewports — use native scroll there. */
export const shouldUseLenis = (): boolean => {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.matchMedia("(max-width: 1023px)").matches) return false;
  if (!window.matchMedia("(pointer: fine)").matches) return false;
  return true;
};

export const initLenis = (): LenisInstance | null => {
  if (typeof window === "undefined") return null;
  if (lenis) return lenis;

  if (!shouldUseLenis()) return null;

  initGSAP();

  lenis = new Lenis({
    duration: 1.15,
    easing: luxuryEase,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.1,
    infinite: false,
  });

  document.documentElement.classList.add("lenis", "lenis-smooth");

  lenis.on("scroll", ScrollTrigger.update);

  const raf = (time: number) => {
    lenis?.raf(time);
    rafId = window.requestAnimationFrame(raf);
  };
  rafId = window.requestAnimationFrame(raf);

  ScrollTrigger.refresh();

  return lenis;
};

export const getLenis = (): LenisInstance | null => lenis;

function resolveScrollElement(target: string | number | HTMLElement): HTMLElement | null {
  if (typeof target === "string" && target.startsWith("#")) {
    const el = document.querySelector(target);
    return el instanceof HTMLElement ? el : null;
  }
  if (target instanceof HTMLElement) return target;
  return null;
}

export const scrollToTarget = (
  target: string | number | HTMLElement,
  options?: { offset?: number; duration?: number; immediate?: boolean }
): void => {
  const offset = options?.offset ?? -76;
  const instance = lenis;

  if (!instance) {
    const el = resolveScrollElement(target);
    if (!el) return;

    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: options?.immediate ? "auto" : "smooth",
    });
    return;
  }

  instance.scrollTo(target, {
    offset,
    duration: options?.duration ?? 1.35,
    easing: luxuryEase,
    immediate: options?.immediate ?? false,
  });
};

export const bindLenisAnchorLinks = (): (() => void) => {
  const onClick = (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;

    const href = anchor.getAttribute("href");
    if (!href || href === "#" || href.length < 2) return;

    const id = href.slice(1);
    const section = document.getElementById(id);
    if (!section) return;

    event.preventDefault();
    scrollToTarget(section);
  };

  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
};

export const destroyLenis = (): void => {
  if (rafId) {
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  }

  if (!lenis) return;

  lenis.destroy();
  lenis = null;
  document.documentElement.classList.remove("lenis", "lenis-smooth");
};
