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
        <Mouse size={16} strokeWidth={1.6} aria-hidden /> Scroll or choose a chapter
      </span>
      <nav aria-label="Story chapters" className={styles.chapters}>
        {scenes.map(({ slug }, i) => (
          <button
            key={slug}
            ref={(el) => {
              buttonRefs.current[i] = el;
            }}
            type="button"
            aria-current={index === i ? "step" : undefined}
            aria-label={`Page ${i + 1}: ${captions[slug]}`}
            onClick={() => onSelect(i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            data-complete={index > i}
            className={styles.chapterBtn}
          >
            <span className={styles.chapterNum}>{i + 1}</span>
            <span className={styles.chapterLabel}>{captions[slug]}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
