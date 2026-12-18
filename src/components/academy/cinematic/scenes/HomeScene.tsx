"use client";

import type { Chapter } from "@/lib/academy/story";
import { useSceneRoom } from "./SceneShared";

export function HomeScene({ scene }: { scene: Chapter }) {
  const { room } = useSceneRoom(scene);
  return <primitive object={room} />;
}
