"use client";

import { assetUrl, type Chapter } from "@/lib/academy/story";
import { academyManifest } from "./config/asset-manifest";
import styles from "./story.module.css";

export function FallbackExperience({ scene, video }: { scene: Chapter; video: boolean }) {
  const poster = assetUrl(scene, "poster")!;

  return (
    <>
      {/* Local WebP in /academy-3d/posters or a same-origin, expiring storage redirect. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={styles.poster}
        alt=""
        src={poster}
        fetchPriority="high"
        onError={(e) => {
          const fallback = academyManifest.posters[scene.slug];
          if (e.currentTarget.getAttribute("src") !== fallback) {
            e.currentTarget.src = fallback;
          }
        }}
      />
      {video && scene.video && (
        <video
          className={styles.poster}
          src={assetUrl(scene, "video")}
          poster={poster}
          autoPlay
          muted
          playsInline
          loop
        />
      )}
    </>
  );
}

export { FallbackExperience as StoryFallback };
