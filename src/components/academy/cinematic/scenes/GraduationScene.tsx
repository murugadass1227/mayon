"use client";

import type { Chapter } from "@/lib/academy/story";
import { AcademyCrestMedallion, useSceneRoom } from "./SceneShared";

export function GraduationScene({ scene }: { scene: Chapter }) {
  const { room, findAnchor } = useSceneRoom(scene);
  const sign = findAnchor("Sign");

  return (
    <>
      <primitive object={room} />
      {sign && (
        <AcademyCrestMedallion
          radius={0.39}
          position={[sign.position.x, Math.max(2.26, sign.position.y), sign.position.z]}
        />
      )}
      {/* Subtle crest on stage podium */}
      <AcademyCrestMedallion radius={0.14} position={[-1.25, 0.72, 0.595]} />
    </>
  );
}
