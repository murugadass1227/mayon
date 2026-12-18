"use client";

import { ChevronsDown } from "lucide-react";

export function SkipStoryButton({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  return (
    <a href="#academy-intro">
      Skip Story <ChevronsDown size={17} aria-hidden />
    </a>
  );
}
