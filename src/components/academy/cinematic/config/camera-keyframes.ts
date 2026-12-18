import type { Slug } from "@/lib/academy/story";
import type { Vec3 } from "./scene-config";

export type CameraFrame = [eye: Vec3, target: Vec3, fov: number];

export interface SceneCameraSpec {
  frames: CameraFrame[];
  portraitFovBoost: number;
  desktopHorizontalBias: number;
  portraitVerticalBias: number;
  portraitTargetOverride?: Vec3;
}

// Full-bleed centered framing (no left-side text overlay offset needed)
export const CAMERA_KEYFRAMES: Record<Slug, SceneCameraSpec> = {
  home: {
    frames: [
      [[-1.48, 1.44, 2.35], [-0.24, 1.04, 0], 36],
      [[-1.36, 1.33, 1.74], [-0.2, 1.09, 0], 33],
      [[-1.04, 1.49, 1.49], [-0.31, 0.91, 0], 33],
      [[-1.09, 1.48, 2.24], [-0.04, 1.19, 0], 38],
      [[-0.62, 1.42, 3.12], [0.16, 1.12, 0.46], 39],
    ],
    portraitFovBoost: 10,
    desktopHorizontalBias: 0,
    portraitVerticalBias: 0,
  },
  chennai: {
    frames: [
      [[-3.05, 1.24, 3.28], [-1.95, 0.98, -0.35], 38],
      [[0.22, 1.18, 2.86], [0.15, 1.02, -0.35], 39],
      [[3.65, 1.36, 2.75], [2.2, 1.1, -0.45], 36],
    ],
    portraitFovBoost: 12,
    desktopHorizontalBias: 0,
    portraitVerticalBias: 0,
  },
  reception: {
    frames: [
      [[-1.27, 1.66, 6.26], [0, 1.47, 1.71], 44],
      [[-0.61, 1.65, 4.21], [0, 1.37, 0.96], 43],
      [[-0.42, 1.53, 2.28], [0, 1.37, 0.22], 39],
      [[-0.7, 1.56, 0.82], [0.05, 1.38, -0.93], 42],
    ],
    portraitFovBoost: 12,
    desktopHorizontalBias: 0,
    portraitVerticalBias: 0,
  },
  classroom: {
    frames: [
      [[-0.85, 1.42, 2.86], [-0.58, 1.18, -0.05], 39],
      [[-0.42, 1.42, 2.42], [-0.56, 1.18, -0.05], 38],
      [[-0.78, 1.46, 1.56], [-0.48, 0.92, -0.02], 34],
      [[-1.52, 1.65, 2.34], [-0.5, 1.09, -0.05], 38],
    ],
    portraitFovBoost: 20,
    desktopHorizontalBias: 0,
    portraitVerticalBias: 0,
    portraitTargetOverride: [-0.58, 1.16, -0.05],
  },
  graduation: {
    frames: [
      [[1.05, 1.48, 2.32], [-0.26, 1.24, 0], 36],
      [[0.26, 1.38, 2.02], [-0.14, 1.24, 0], 34],
      [[-0.88, 1.46, 3.16], [-0.22, 1.16, 0], 39],
    ],
    portraitFovBoost: 16,
    desktopHorizontalBias: 0,
    portraitVerticalBias: 0,
    portraitTargetOverride: [-0.32, 1.22, 0],
  },
};
