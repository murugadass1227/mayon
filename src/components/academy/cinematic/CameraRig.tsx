"use client";

import { useMemo, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils, PerspectiveCamera, Vector3 } from "three";
import type { Slug } from "@/lib/academy/story";
import { CAMERA_KEYFRAMES } from "./config/camera-keyframes";

export function AcademyCameraRig({ slug, time }: { slug: Slug; time: RefObject<number> }) {
  const [eye, target, portraitVec] = useMemo(
    () => [new Vector3(), new Vector3(), new Vector3()] as const,
    []
  );

  useFrame(({ camera, size }) => {
    if (!(camera instanceof PerspectiveCamera)) return;
    const spec = CAMERA_KEYFRAMES[slug];
    const path = spec.frames;
    const portrait = size.width / size.height < 1.1;

    const t = time.current * (path.length - 1);
    const i = Math.min(path.length - 2, Math.floor(t));
    const a = path[i]!;
    const b = path[i + 1]!;
    const blend = MathUtils.smoothstep(t - i, 0, 1);

    target.fromArray(a[1]).lerp(eye.fromArray(b[1]), blend);
    if (portrait && spec.portraitTargetOverride) {
      target.lerp(portraitVec.fromArray(spec.portraitTargetOverride), 0.72);
    }

    camera.position.fromArray(a[0]).lerp(eye.fromArray(b[0]), blend);
    camera.fov = MathUtils.lerp(a[2], b[2], blend) + (portrait ? spec.portraitFovBoost : 0);
    camera.setViewOffset(
      size.width,
      size.height,
      portrait ? 0 : spec.desktopHorizontalBias * size.width,
      portrait ? spec.portraitVerticalBias * size.height : 0,
      size.width,
      size.height
    );
    camera.lookAt(target);
  });

  return null;
}

export { AcademyCameraRig as CameraRig };
