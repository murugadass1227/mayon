"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MotionConfig } from "framer-motion";
import { assetUrl, type Story } from "@/lib/academy/story";
import { useScrollController } from "./ScrollController";
import { SkipStoryButton } from "./SkipStoryButton";
import { SceneOverlay } from "./SceneOverlay";
import { StoryProgress } from "./StoryProgress";
import styles from "./story.module.css";

/**
 * Photorealistic 5-chapter human cinematic story for MAP Academy.
 * Replaces the earlier cartoonish 3D doll canvas with high-resolution human
 * photography (or CMS-uploaded MP4 video clips when present) enhanced with
 * smooth scroll-driven Ken Burns motion, crossfades, bottom captions, and
 * clickable 1–5 chapter navigation.
 */
export function AcademyCinematicExperience({ story }: { story: Story }) {
  const rootRef = useRef<HTMLElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 479px)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const mode = reduced ? "static" : "photos";
  const { index, selectChapter } = useScrollController(
    rootRef,
    screenRef,
    reduced,
    story
  );
  const scene = story.scenes[index]!;

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={rootRef}
        aria-label="Student journey at MAP Academy"
        className={styles.story}
        data-mode={mode}
        data-chapter={scene.slug}
        data-rendered="true"
        style={
          {
            "--desktop": `${story.desktopDuration}svh`,
            "--mobile": `${story.mobileDuration}svh`,
          } as CSSProperties
        }
      >
        <div ref={screenRef} className={styles.screen}>
          {/* Stacked photorealistic human frames with smooth cross-dissolve + Ken Burns */}
          <div className={styles.media} aria-hidden>
            {story.scenes.map((chapter, i) => {
              const isActive = i === index;
              const src =
                chapter.poster
                  ? assetUrl(chapter, "poster")!
                  : `/academy-3d/fallback/${chapter.slug}.webp`;
              const videoSrc = chapter.video ? assetUrl(chapter, "video") : undefined;

              return (
                <div
                  key={chapter.slug}
                  className={styles.slide}
                  data-active={isActive}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className={styles.poster}
                    src={src}
                    alt=""
                    fetchPriority={i === 0 ? "high" : "auto"}
                    decoding={i === 0 ? "sync" : "async"}
                    onError={(e) => {
                      const localFallback = `/academy-3d/fallback/${chapter.slug}.webp`;
                      if (e.currentTarget.getAttribute("src") !== localFallback) {
                        e.currentTarget.src = localFallback;
                      }
                    }}
                  />
                  {videoSrc && isActive && !reduced && (
                    <video
                      className={styles.poster}
                      src={videoSrc}
                      poster={src}
                      autoPlay
                      muted
                      playsInline
                      loop
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className={styles.top}>
            <span className={styles.brandBadge}>
              MAP Academy · Student Journey
            </span>
            <SkipStoryButton enabled={story.skip} />
          </div>

          <div className={styles.footerDock}>
            <SceneOverlay scene={scene} index={index} story={story} />
            <StoryProgress
              scenes={story.scenes}
              index={index}
              onSelect={selectChapter}
            />
          </div>
        </div>

        <noscript>
          <style>
            {
              ".academy-page section[data-mode]{height:auto!important}.academy-page [style*='opacity:0']{opacity:1!important;transform:none!important}"
            }
          </style>
          <ol className="sr-only">
            {story.scenes.map((s) => (
              <li key={s.slug}>
                <h2>{s.title}</h2>
                <p>{s.description}</p>
              </li>
            ))}
          </ol>
        </noscript>
      </section>
    </MotionConfig>
  );
}
