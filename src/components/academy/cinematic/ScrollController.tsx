"use client";

import type { RefObject } from "react";
import type { Story } from "@/lib/academy/story";
import { useAcademyScroll } from "./hooks/useAcademyScroll";

export function useScrollController(
  rootRef: RefObject<HTMLElement | null>,
  screenRef: RefObject<HTMLDivElement | null>,
  reduced: boolean,
  story: Story
) {
  return useAcademyScroll(rootRef, screenRef, reduced, story);
}
