"use client";

import { useRef, type KeyboardEvent } from "react";
import { Mouse } from "lucide-react";
import { captions, type Chapter } from "@/lib/academy/story";
import styles from "./story.module.css";

export function StoryProgress({
  scenes,
  index,
  onSelect,
}: {
  scenes: Chapter[];
  index: number;
  onSelect: (index: number) => void;
}) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    let target = -1;
    if (event.key === "ArrowRight") target = (currentIndex + 1) % scenes.length;
    else if (event.key === "ArrowLeft") target = (currentIndex - 1 + scenes.length) % scenes.length;
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = scenes.length - 1;

    if (target >= 0) {
      event.preventDefault();
      onSelect(target);
      buttonRefs.current[target]?.focus();
    }
  }

  return (
    <div className={styles.bottom}>
      <span className={styles.hint}>
        <Mouse size={21} strokeWidth={1.45} aria-hidden /> Scroll to explore
      </span>
      <nav aria-label="Story chapters">
        {scenes.map(({ slug }, i) => (
          <button
            key={slug}
            ref={(el) => {
              buttonRefs.current[i] = el;
            }}
            type="button"
            aria-current={index === i ? "step" : undefined}
            aria-label={`Chapter ${i + 1}, ${captions[slug]}`}
            onClick={() => onSelect(i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            data-complete={index > i}
          >
            <span>0{i + 1}</span>
            <span>{captions[slug]}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
