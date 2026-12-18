"use client";

import { useCallback, useRef, useState, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { chapterAt, type Story } from "@/lib/academy/story";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

/**
 * Maps local chapter progress [0..1] to continuous 3D playback with brief
 * dip-to-navy inter-chapter transitions. Never drops back to posters mid-scroll.
 */
export function computeChapterVisuals(chapterIndex: number, local: number) {
  const entryDip = chapterIndex === 0 ? 0 : gsap.utils.clamp(0, 1, 1 - local / 0.045);
  const exitDip = chapterIndex === 4 ? 0 : gsap.utils.clamp(0, 1, (local - 0.955) / 0.045);

  const curtain = 0.88 * Math.max(entryDip, exitDip);
  return {
    cinema: 1,
    curtain,
    time: gsap.utils.clamp(0, 1, local),
  };
}

export function useAcademyScroll(
  rootRef: RefObject<HTMLElement | null>,
  screenRef: RefObject<HTMLDivElement | null>,
  reduced: boolean,
  story: Story
) {
  const timeRef = useRef(0);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [index, setIndex] = useState(0);
  const [animating, setAnimating] = useState(true);

  useGSAP(
    () => {
      if (reduced || !rootRef.current || !screenRef.current) return;
      const node = rootRef.current;
      const stage = screenRef.current;
      let chapter = -1;

      const update = (self: ScrollTrigger) => {
        const { index: i, local } = chapterAt(self.progress);
        const { cinema, curtain, time } = computeChapterVisuals(i, local);

        stage.style.setProperty("--cinema", String(cinema));
        stage.style.setProperty("--curtain", String(curtain));
        stage.style.setProperty("--fraction", String(local));
        timeRef.current = time;

        setAnimating(true);
        if (chapter !== i) {
          chapter = i;
          setIndex(i);
        }
      };

      const trigger = ScrollTrigger.create({
        trigger: node,
        start: () => "top top+=" + parseFloat(getComputedStyle(stage).top),
        end: () => "+=" + (node.offsetHeight - stage.offsetHeight),
        onUpdate: update,
        onRefresh: update,
      });

      triggerRef.current = trigger;
      return () => {
        trigger.kill();
        triggerRef.current = null;
        stage.style.removeProperty("--curtain");
        stage.style.removeProperty("--fraction");
        stage.style.removeProperty("--cinema");
      };
    },
    { scope: rootRef, dependencies: [reduced, story], revertOnUpdate: true }
  );

  const selectChapter = useCallback(
    (targetIndex: number) => {
      const trigger = triggerRef.current;
      if (!trigger || reduced) {
        setIndex(targetIndex);
        return;
      }
      const progress = targetIndex === 0 ? 0 : (targetIndex + 0.08) / 5;
      window.scrollTo({
        top: trigger.start + (trigger.end - trigger.start) * progress,
        behavior: "instant",
      });
    },
    [reduced]
  );

  return { index, setIndex, timeRef, animating, selectChapter };
}
