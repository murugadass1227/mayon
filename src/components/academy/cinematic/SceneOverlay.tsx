"use client";

import { motion } from "framer-motion";
import type { Chapter, Story } from "@/lib/academy/story";
import styles from "./story.module.css";

export function SceneOverlay({
  scene,
  index,
}: {
  scene: Chapter;
  index: number;
  story: Story;
}) {
  return (
    <div className={styles.overlay} aria-live="polite" aria-atomic="true">
      <motion.div
        key={scene.slug}
        initial={index === 0 ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={styles.captionBox}
      >
        <p className={styles.chapterTag}>
          Page {index + 1} / 5
        </p>
        <h2 className={styles.captionTitle}>{scene.title}</h2>
        <p className={styles.captionCopy}>{scene.description}</p>
      </motion.div>
    </div>
  );
}
