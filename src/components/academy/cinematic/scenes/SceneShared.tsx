"use client";

import { useEffect, useMemo } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import { Mesh, MeshStandardMaterial, SRGBColorSpace } from "three";
import { assetUrl, type Chapter } from "@/lib/academy/story";
import { academyManifest } from "../config/asset-manifest";

export function useSceneRoom(scene: Chapter) {
  const { scene: source } = useGLTF(
    assetUrl(scene, "model")!,
    scene.model ? "/academy-3d/draco/" : false,
    true
  );

  const set = useMemo(() => {
    const room = source.clone(true);
    let glass: MeshStandardMaterial | undefined;
    room.traverse((node) => {
      if (node instanceof Mesh) {
        node.receiveShadow = true;
        node.castShadow = true;
        if (node.material.name === "#97cada") {
          glass ??= new MeshStandardMaterial({
            color: "#a1d9e3",
            transparent: true,
            opacity: 0.2,
            depthWrite: false,
            roughness: 0.12,
            metalness: 0.08,
          });
          node.material = glass;
          node.castShadow = false;
        }
      }
    });
    return {
      room,
      glass,
      leftDoor: room.getObjectByName("DoorL"),
      rightDoor: room.getObjectByName("DoorR"),
      findAnchor: (name: string) => room.getObjectByName(name),
    };
  }, [source]);

  useEffect(() => () => set.glass?.dispose(), [set]);
  return set;
}

export function AcademyCrestMedallion({
  radius = 0.42,
  position,
}: {
  radius?: number;
  position: [number, number, number];
}) {
  const crest = useTexture(academyManifest.textures.crest);
  return (
    <group position={position}>
      {/* Deep navy backing plate + subtle champagne-gold bezel */}
      <mesh position={[0, 0, -0.008]}>
        <circleGeometry args={[radius * 1.03, 48]} />
        <meshStandardMaterial color="#07284F" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, -0.002]}>
        <torusGeometry args={[radius * 1.01, radius * 0.032, 12, 56]} />
        <meshStandardMaterial color="#c5a45e" roughness={0.28} metalness={0.58} />
      </mesh>
      <mesh position={[0, 0, 0.004]}>
        <circleGeometry args={[radius, 48]} />
        <meshBasicMaterial map={crest} map-colorSpace={SRGBColorSpace} transparent />
      </mesh>
    </group>
  );
}
