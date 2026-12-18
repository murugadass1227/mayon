"use client";

import styles from "./story.module.css";

export function LoadingProgress({ live, visible }: { live: boolean; visible: boolean }) {
  const loading = live && !visible;

  return (
    <>
      <span role="status" className="sr-only">
        {loading ? "Loading interactive scene" : ""}
      </span>
      {loading && (
        <span aria-hidden className={styles.loadingPill}>
          <span className={styles.loadingDot} /> Preparing 3D stage
        </span>
      )}
    </>
  );
}
