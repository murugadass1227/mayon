"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { MotionConfig } from "framer-motion";
import type { Story } from "@/lib/academy/story";
import { useAdaptiveQuality } from "./hooks/useAdaptiveQuality";
import { useScrollController } from "./ScrollController";
import { SkipStoryButton } from "./SkipStoryButton";
import { LoadingProgress } from "./LoadingProgress";
import { FallbackExperience } from "./StoryFallback";
import { SceneBoundary, SceneTransition } from "./SceneTransition";
import styles from "./story.module.css";

const AcademyCanvas = dynamic(() => import("./AcademyCanvas"), { ssr: false });

export function AcademyCinematicExperience({ story }: { story: Story }) {
  const rootRef = useRef<HTMLElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);

  const { mode, low, fallbackToPosters, degradeQuality } = useAdaptiveQuality(story);
  const live = mode === "webgl";
  const reduced = mode === "static";
  const showFallback = mode === "posters" || mode === "static";

  const { index, timeRef, animating } = useScrollController(
    rootRef,
    screenRef,
    reduced,
    story
  );
  const scene = story.scenes[index]!;

  const [loadedSlug, setLoadedSlug] = useState("");
  const [hasRendered, setHasRendered] = useState(false);
  const [active, setActive] = useState(true);
  const sceneReady = live && loadedSlug === scene.slug;
  // Once WebGL renders its first frame, keep the 3D stage continuous so posters never flash mid-scroll.
  const visible = live && hasRendered;

  const ready = useCallback(() => {
    setLoadedSlug(scene.slug);
    setHasRendered(true);
  }, [scene.slug]);

  useEffect(() => {
    if (!screenRef.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setActive(Boolean(entry?.isIntersecting));
    });
    observer.observe(screenRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!live || sceneReady || !active) return;
    const timeout = setTimeout(fallbackToPosters, 9000);
    return () => clearTimeout(timeout);
  }, [live, sceneReady, active, scene, fallbackToPosters]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={rootRef}
        aria-label="An illustrated student journey at MAP Academy"
        className={styles.story}
        data-mode={mode}
        data-chapter={scene.slug}
        data-rendered={sceneReady}
        style={
          {
            "--desktop": `${story.desktopDuration}svh`,
            "--mobile": `${story.mobileDuration}svh`,
          } as CSSProperties
        }
      >
        <div ref={screenRef} className={styles.screen}>
          <div className={styles.media} aria-hidden>
            {showFallback && (
              <FallbackExperience
                key={scene.slug}
                scene={scene}
                video={mode === "posters" && story.fallback === "video" && active}
              />
            )}
            <noscript>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={styles.poster}
                alt=""
                src={story.scenes[0] ? `/academy-3d/fallback/${story.scenes[0].slug}.webp` : "/academy-3d/fallback/home.webp"}
              />
            </noscript>
            {live && (
              <SceneTransition visible={visible}>
                <SceneBoundary failed={fallbackToPosters}>
                  <AcademyCanvas
                    time={timeRef}
                    scene={scene}
                    active={active && animating}
                    low={low}
                    failed={fallbackToPosters}
                    ready={ready}
                    degrade={degradeQuality}
                  />
                </SceneBoundary>
              </SceneTransition>
            )}
          </div>

          <div className={styles.top}>
            <LoadingProgress live={live} visible={sceneReady} />
            <SkipStoryButton enabled={story.skip} />
          </div>

          <div className="sr-only" aria-live="polite" aria-atomic="true">
            <h2>{scene.title}</h2>
            <p>{scene.description}</p>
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
