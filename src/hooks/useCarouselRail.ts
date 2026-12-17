"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function useCarouselRail(
  itemCount: number,
  options?: { autoplayMs?: number }
) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const getStepWidth = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return 320;
    const track = rail.firstElementChild as HTMLElement | null;
    const firstSlide = track?.firstElementChild as HTMLElement | null;
    if (!firstSlide) return Math.max(260, rail.clientWidth * 0.8);
    const style = track ? window.getComputedStyle(track) : null;
    const gap = style ? parseFloat(style.columnGap || style.gap || "0") || 0 : 0;
    return firstSlide.getBoundingClientRect().width + gap;
  }, []);

  const syncActiveIndex = useCallback(() => {
    const rail = railRef.current;
    if (!rail || itemCount <= 1) return;
    const step = getStepWidth();
    if (step <= 0) return;
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    if (maxScroll > 0 && rail.scrollLeft >= maxScroll - 12) {
      setActiveIndex(itemCount - 1);
      return;
    }
    const idx = Math.min(itemCount - 1, Math.max(0, Math.round(rail.scrollLeft / step)));
    setActiveIndex(idx);
  }, [getStepWidth, itemCount]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const rail = railRef.current;
      if (!rail) return;
      const safeIndex = Math.min(Math.max(0, index), Math.max(0, itemCount - 1));
      const step = getStepWidth();
      rail.scrollTo({
        left: safeIndex * step,
        behavior: reduceMotion ? "auto" : "smooth",
      });
      setActiveIndex(safeIndex);
    },
    [getStepWidth, itemCount, reduceMotion]
  );

  const scrollByDirection = useCallback(
    (dir: -1 | 1) => {
      const rail = railRef.current;
      if (!rail || itemCount <= 1) return;
      const step = getStepWidth();
      const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
      if (dir === 1 && rail.scrollLeft >= maxScroll - 16) {
        scrollToIndex(0);
        return;
      }
      if (dir === -1 && rail.scrollLeft <= 16) {
        rail.scrollTo({ left: maxScroll, behavior: reduceMotion ? "auto" : "smooth" });
        return;
      }
      rail.scrollBy({
        left: dir * step,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    },
    [getStepWidth, itemCount, reduceMotion, scrollToIndex]
  );

  const onPrev = useCallback(() => {
    setIsPaused(true);
    scrollByDirection(-1);
  }, [scrollByDirection]);

  const onNext = useCallback(() => {
    setIsPaused(true);
    scrollByDirection(1);
  }, [scrollByDirection]);

  useEffect(() => {
    const ms = options?.autoplayMs;
    if (!ms || reduceMotion || isPaused || itemCount <= 1) return;
    const timer = window.setInterval(() => {
      scrollByDirection(1);
    }, ms);
    return () => window.clearInterval(timer);
  }, [options?.autoplayMs, reduceMotion, isPaused, itemCount, scrollByDirection]);

  const onMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("a, button, input, select, textarea, video")) return;
    const rail = railRef.current;
    if (!rail) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: rail.scrollLeft,
      moved: false,
    };
    setIsPaused(true);
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const st = dragState.current;
    if (!st.active) return;
    const rail = railRef.current;
    if (!rail) return;
    const delta = e.clientX - st.startX;
    if (Math.abs(delta) > 5) st.moved = true;
    if (st.moved) {
      rail.scrollLeft = st.startScrollLeft - delta;
    }
  }, []);

  const endDrag = useCallback(() => {
    dragState.current.active = false;
  }, []);

  const onClickCapture = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragState.current.moved = false;
    }
  }, []);

  return {
    railRef,
    activeIndex,
    onPrev,
    onNext,
    scrollToIndex,
    pauseAutoplay: () => setIsPaused(true),
    resumeAutoplay: () => setIsPaused(false),
    railProps: {
      onScroll: syncActiveIndex,
      onMouseDown,
      onMouseMove,
      onMouseUp: endDrag,
      onMouseLeave: endDrag,
      onClickCapture,
      onTouchStart: () => setIsPaused(true),
    },
  };
}
