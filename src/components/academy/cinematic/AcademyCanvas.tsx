"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { AcademySceneManager, type CanvasProps } from "./AcademySceneManager";

export type { CanvasProps };

export default function AcademyCanvas(props: CanvasProps) {
  return (
    <Canvas
      dpr={props.low ? 1 : [1, 1.5]}
      shadows={props.low ? false : "percentage"}
      frameloop={props.active ? "always" : "demand"}
      camera={{ near: 0.04, far: 35 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      fallback={<span>Illustrated student journey</span>}
    >
      <Suspense fallback={<color attach="background" args={["#061d39"]} />}>
        <AcademySceneManager key={props.scene.slug} {...props} />
      </Suspense>
    </Canvas>
  );
}
