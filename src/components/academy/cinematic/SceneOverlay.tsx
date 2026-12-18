"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Chapter, Story } from "@/lib/academy/story";
import styles from "./story.module.css";

export function SceneOverlay({
  scene,
  index,
  story,
}: {
  scene: Chapter;
  index: number;
  story: Story;
}) {
  const words = scene.title.split(" ");
  const last = words.pop();

  return (
    <div className={styles.overlay}>
      <p className={styles.chapter}>
        Chapter 0{index + 1} <span>/ 05</span>
      </p>
      <div aria-live="polite" aria-atomic="true">
        <motion.div
          key={scene.slug}
          initial={index === 0 ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36 }}
        >
          <h2 className={scene.title.length > 16 ? styles.long : ""}>
            {words.join(" ")} <em>{last}</em>
          </h2>
          <p className={styles.copy}>{scene.description}</p>
        </motion.div>
      </div>
      <div className={styles.actions}>
        {[story.primary, story.secondary].map(({ label, href }, i) => (
          <motion.a
            whileTap={{ scale: 0.97 }}
            whileHover={{ y: -2 }}
            href={href}
            key={i}
          >
            {label}
            {!i && <ArrowRight size={17} aria-hidden />}
          </motion.a>
        ))}
      </div>
    </div>
  );
}
