"use client";

import { useTexture } from "@react-three/drei";
import { SRGBColorSpace } from "three";
import type { Chapter } from "@/lib/academy/story";
import { academyManifest } from "../config/asset-manifest";
import { AcademyCrestMedallion, useSceneRoom } from "./SceneShared";

export function ClassroomScene({ scene }: { scene: Chapter }) {
  const { room, findAnchor } = useSceneRoom(scene);
  const screenTex = useTexture(academyManifest.textures.classroomScreen);
  const padTex = useTexture(academyManifest.textures.browPracticeSheet);

  const screenAnchor = findAnchor("Screen");
  const padAnchor = findAnchor("PracticePad");
  const signAnchor = findAnchor("Sign");

  return (
    <>
      <primitive object={room} />
      {screenAnchor && (
        <mesh position={[screenAnchor.position.x, screenAnchor.position.y, screenAnchor.position.z + 0.01]}>
          <planeGeometry args={[2.56, 1.44]} />
          <meshBasicMaterial map={screenTex} map-colorSpace={SRGBColorSpace} />
        </mesh>
      )}
      {!screenAnchor && signAnchor && (
        <AcademyCrestMedallion
          radius={0.42}
          position={[signAnchor.position.x, signAnchor.position.y, signAnchor.position.z]}
        />
      )}
      {padAnchor && (
        <group position={[padAnchor.position.x, padAnchor.position.y, padAnchor.position.z]}>
          {/* Silicone brow practice sheet resting flush on the ivory training desk */}
          <mesh position={[0, -0.002, 0]} receiveShadow>
            <boxGeometry args={[0.3, 0.004, 0.38]} />
            <meshStandardMaterial color="#f2e4cf" roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.001, 0]} rotation={[-Math.PI / 2, 0, -Math.PI / 2]}>
            <planeGeometry args={[0.37, 0.29]} />
            <meshBasicMaterial map={padTex} map-colorSpace={SRGBColorSpace} />
          </mesh>
        </group>
      )}
    </>
  );
}
