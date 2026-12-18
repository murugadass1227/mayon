"use client";

import type { RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";
import type { Slug } from "@/lib/academy/story";
import { useAcademyActor } from "./useAcademyActor";

const smooth = MathUtils.smoothstep;

export function MentorCharacter({ time, slug }: { slug: Slug; time: RefObject<number> }) {
  const teacher = useAcademyActor(true, false);
  const graduation = slug === "graduation";

  useFrame(({ clock }) => {
    const t = time.current;
    if (graduation) {
      const handedOver = smooth(t, 0.36, 0.72);
      teacher.pose("demonstrate", 1 - smooth(t, 0, 0.45), 1 - handedOver);
      teacher.pose("idle", (t * 0.6) % 1, handedOver);
      teacher.update();
      teacher.root.position.set(-0.79, 0, -0.31);
      teacher.root.rotation.set(0, 1.05 - 0.15 * handedOver, 0);
      // Warm attentive gaze toward graduate instead of looking down at floor
      teacher.head.rotateX(-0.08);
      teacher.head.rotateY(-0.18 * handedOver);
    } else {
      teacher.pose("demonstrate", t, 1);
      teacher.update();
      teacher.root.position.set(-1.22, 0, -0.14);
      teacher.root.rotation.set(0, 1.28, 0);
      teacher.head.rotateZ(-0.12 + 0.14 * Math.sin(t * 5.5));
      teacher.spine.rotateX(Math.sin(clock.elapsedTime * 1.5) * 0.006);
    }
  });

  return <primitive object={teacher.root} />;
}
