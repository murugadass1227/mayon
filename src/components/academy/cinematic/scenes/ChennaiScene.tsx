"use client";

import { useTexture } from "@react-three/drei";
import { SRGBColorSpace } from "three";
import type { Chapter } from "@/lib/academy/story";
import { academyManifest } from "../config/asset-manifest";
import { useSceneRoom } from "./SceneShared";

export function ChennaiScene({ scene }: { scene: Chapter }) {
  const { room, findAnchor } = useSceneRoom(scene);
  const signboardTex = useTexture(academyManifest.textures.chennaiSignboard);
  const direction = findAnchor("Direction");

  return (
    <>
      <primitive object={room} />
      {direction && (
        <mesh position={[direction.position.x, direction.position.y, direction.position.z + 0.005]}>
          <planeGeometry args={[1.0, 0.48]} />
          <meshBasicMaterial map={signboardTex} map-colorSpace={SRGBColorSpace} />
        </mesh>
      )}
    </>
  );
}
