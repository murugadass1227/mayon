"use client";

import { useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { DirectionalLight } from "three";
import type { Slug } from "@/lib/academy/story";
import { SCENE_CONFIGS } from "./config/scene-config";

export function SceneLighting({
  slug,
  time,
  low,
}: {
  slug: Slug;
  time: RefObject<number>;
  low: boolean;
}) {
  const keyLight = useRef<DirectionalLight>(null);
  const cfg = SCENE_CONFIGS[slug];

  useFrame(() => {
    if (keyLight.current) {
      keyLight.current.intensity = cfg.keyBaseIntensity + 0.42 * Math.sin(Math.PI * time.current);
    }
  });

  return (
    <>
      <color attach="background" args={[cfg.background]} />
      <fog attach="fog" args={[cfg.fogColor, cfg.fogNear, cfg.fogFar]} />
      <hemisphereLight args={[cfg.hemisphereSky, cfg.hemisphereGround, cfg.hemisphereIntensity]} />
      <directionalLight
        ref={keyLight}
        position={cfg.keyPosition}
        color={cfg.keyColor}
        castShadow={!low}
        shadow-mapSize={[1024, 1024]}
        shadow-normalBias={0.006}
        shadow-bias={-0.00035}
        shadow-camera-left={-3.2}
        shadow-camera-right={3.2}
        shadow-camera-top={3.2}
        shadow-camera-bottom={-3.2}
      />
      {!low && (
        <pointLight
          position={cfg.accentPosition}
          intensity={cfg.accentIntensity}
          distance={cfg.accentDistance}
          decay={1.5}
          color={cfg.accentColor}
        />
      )}
      {cfg.fillPosition && cfg.fillColor && cfg.fillIntensity && (
        <directionalLight
          position={cfg.fillPosition}
          intensity={cfg.fillIntensity}
          color={cfg.fillColor}
        />
      )}
      <directionalLight
        position={cfg.rimPosition}
        intensity={cfg.rimIntensity}
        color={cfg.rimColor}
      />
    </>
  );
}
