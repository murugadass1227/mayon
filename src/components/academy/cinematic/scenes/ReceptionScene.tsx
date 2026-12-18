"use client";

import type { RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";
import type { Chapter } from "@/lib/academy/story";
import { AcademyCrestMedallion, useSceneRoom } from "./SceneShared";

export function ReceptionScene({ scene, time }: { scene: Chapter; time: RefObject<number> }) {
  const { room, leftDoor, rightDoor, findAnchor } = useSceneRoom(scene);
  const sign = findAnchor("Sign");
  const entrance = findAnchor("Entrance");

  useFrame(() => {
    const distance = 0.5 + 0.97 * MathUtils.smoothstep(time.current, 0.06, 0.42);
    leftDoor?.position.setX(-distance);
    rightDoor?.position.setX(distance);
  });

  return (
    <>
      <primitive object={room} />
      {entrance && (
        <AcademyCrestMedallion
          radius={0.34}
          position={[entrance.position.x, entrance.position.y, entrance.position.z]}
        />
      )}
      {sign && (
        <AcademyCrestMedallion
          radius={0.43}
          position={[sign.position.x, sign.position.y, sign.position.z]}
        />
      )}
    </>
  );
}
