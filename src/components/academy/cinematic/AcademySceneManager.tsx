"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { Chapter } from "@/lib/academy/story";
import { preloadChapterAssets } from "./config/asset-manifest";
import { AcademyCameraRig } from "./CameraRig";
import { SceneLighting } from "./SceneLighting";
import { StudentCharacter } from "./characters/StudentCharacter";
import { MentorCharacter } from "./characters/MentorCharacter";
import { HomeScene } from "./scenes/HomeScene";
import { ChennaiScene } from "./scenes/ChennaiScene";
import { ReceptionScene } from "./scenes/ReceptionScene";
import { ClassroomScene } from "./scenes/ClassroomScene";
import { GraduationScene } from "./scenes/GraduationScene";

export type CanvasProps = {
  scene: Chapter;
  time: RefObject<number>;
  active: boolean;
  low: boolean;
  ready: () => void;
  degrade: () => void;
  failed: () => void;
};

export function AcademySceneManager(props: CanvasProps) {
  const { scene, time, low, active, ready, degrade, failed } = props;
  const slug = scene.slug;
  const gl = useThree((s) => s.gl);

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", failed);
    const id = requestAnimationFrame(() => {
      ready();
      preloadChapterAssets(slug);
    });
    return () => {
      cancelAnimationFrame(id);
      canvas.removeEventListener("webglcontextlost", failed);
    };
  }, [gl, ready, failed, slug]);

  const stats = useRef({ seconds: 0, count: 0 });
  useEffect(() => {
    stats.current = { seconds: 0, count: 0 };
  }, [active, low]);

  useFrame((_, dt) => {
    if (!active || document.hidden || dt > 1) return;
    const s = stats.current;
    s.seconds += dt;
    s.count += 1;
    if (s.seconds >= 3) {
      const fps = s.count / s.seconds;
      if (!low && fps < 23) degrade();
      if (low && fps < 10) failed();
      s.seconds = 0;
      s.count = 0;
    }
  });

  return (
    <>
      <SceneLighting slug={slug} time={time} low={low} />
      <AcademyCameraRig slug={slug} time={time} />
      {slug === "home" && <HomeScene scene={scene} />}
      {slug === "chennai" && <ChennaiScene scene={scene} />}
      {slug === "reception" && <ReceptionScene scene={scene} time={time} />}
      {slug === "classroom" && <ClassroomScene scene={scene} />}
      {slug === "graduation" && <GraduationScene scene={scene} />}
      <StudentCharacter slug={slug} time={time} />
      {(slug === "classroom" || slug === "graduation") && <MentorCharacter slug={slug} time={time} />}
    </>
  );
}
