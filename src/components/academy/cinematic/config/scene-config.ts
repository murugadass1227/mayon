import type { Slug } from "@/lib/academy/story";

export type Vec3 = [number, number, number];

export interface SceneEnvironmentConfig {
  slug: Slug;
  warm: boolean;
  background: string;
  fogColor: string;
  fogNear: number;
  fogFar: number;
  hemisphereSky: string;
  hemisphereGround: string;
  hemisphereIntensity: number;
  keyColor: string;
  keyPosition: Vec3;
  keyBaseIntensity: number;
  rimColor: string;
  rimPosition: Vec3;
  rimIntensity: number;
  fillColor?: string;
  fillPosition?: Vec3;
  fillIntensity?: number;
  accentPosition: Vec3;
  accentColor: string;
  accentIntensity: number;
  accentDistance: number;
}

export const SCENE_CONFIGS: Record<Slug, SceneEnvironmentConfig> = {
  home: {
    slug: "home",
    warm: true,
    background: "#ffe3ae",
    fogColor: "#ffe3ae",
    fogNear: 2.9,
    fogFar: 8.5,
    hemisphereSky: "#ffebda",
    hemisphereGround: "#ac8e87",
    hemisphereIntensity: 1.28,
    keyColor: "#ffe0aa",
    keyPosition: [-4, 3, 2],
    keyBaseIntensity: 2.05,
    rimColor: "#ffbf69",
    rimPosition: [-1, 2, -3],
    rimIntensity: 3.3,
    fillColor: "#ffe9cc",
    fillPosition: [-1.4, 1.5, 2.2],
    fillIntensity: 0.45,
    accentPosition: [-0.91, 1.72, -0.4],
    accentColor: "#ffd38e",
    accentIntensity: 0.85,
    accentDistance: 3.8,
  },
  chennai: {
    slug: "chennai",
    warm: false,
    background: "#dbe9f0",
    fogColor: "#e6d5be",
    fogNear: 3.2,
    fogFar: 15,
    hemisphereSky: "#ebf6ff",
    hemisphereGround: "#ac8e87",
    hemisphereIntensity: 1.32,
    keyColor: "#fff6e4",
    keyPosition: [-4, 3.4, 2.5],
    keyBaseIntensity: 2.0,
    rimColor: "#fff1d6",
    rimPosition: [-1, 2.2, -3],
    rimIntensity: 2.1,
    fillColor: "#fff4df",
    fillPosition: [1.8, 1.6, 3.1],
    fillIntensity: 0.55,
    accentPosition: [1.68, 1.85, -0.4],
    accentColor: "#ffdd9f",
    accentIntensity: 0.9,
    accentDistance: 4.5,
  },
  reception: {
    slug: "reception",
    warm: false,
    background: "#d8e8ef",
    fogColor: "#e5d7c4",
    fogNear: 3.1,
    fogFar: 14,
    hemisphereSky: "#ebf6ff",
    hemisphereGround: "#a88f88",
    hemisphereIntensity: 1.3,
    keyColor: "#fff6e4",
    keyPosition: [-3.6, 3, 2.4],
    keyBaseIntensity: 2.0,
    rimColor: "#fff3df",
    rimPosition: [-1, 2, -3],
    rimIntensity: 2.15,
    fillColor: "#fff0d6",
    fillPosition: [0.9, 1.9, 2.4],
    fillIntensity: 0.55,
    accentPosition: [0.74, 2.02, -0.8],
    accentColor: "#ffdca4",
    accentIntensity: 0.9,
    accentDistance: 4.2,
  },
  classroom: {
    slug: "classroom",
    warm: false,
    background: "#d8e8ef",
    fogColor: "#e2d5c4",
    fogNear: 3.2,
    fogFar: 14,
    hemisphereSky: "#eef7ff",
    hemisphereGround: "#ae928b",
    hemisphereIntensity: 1.34,
    keyColor: "#fff6e6",
    keyPosition: [-3.5, 3.2, 2.6],
    keyBaseIntensity: 2.0,
    rimColor: "#fff3df",
    rimPosition: [-1, 2, -3],
    rimIntensity: 2.15,
    // Dedicated warm front-left fill so both mentor and student read crisply
    fillColor: "#ffe9cb",
    fillPosition: [-1.45, 1.85, 2.35],
    fillIntensity: 0.95,
    accentPosition: [-0.6, 1.95, 0.3],
    accentColor: "#fff2dd",
    accentIntensity: 0.95,
    accentDistance: 4.2,
  },
  graduation: {
    slug: "graduation",
    warm: true,
    background: "#0d223f",
    fogColor: "#142a4a",
    fogNear: 3.4,
    fogFar: 13.5,
    hemisphereSky: "#ffebda",
    hemisphereGround: "#6f5b62",
    hemisphereIntensity: 1.24,
    keyColor: "#ffe4b5",
    keyPosition: [-3.2, 3.2, 2.6],
    keyBaseIntensity: 2.1,
    rimColor: "#ffbf69",
    rimPosition: [-1, 2.3, -2.5],
    rimIntensity: 3.2,
    // Dedicated warm front fill for mentor and graduate faces
    fillColor: "#ffebd0",
    fillPosition: [0.35, 1.75, 2.65],
    fillIntensity: 1.05,
    accentPosition: [0, 2.05, -0.4],
    accentColor: "#ffd38e",
    accentIntensity: 1.15,
    accentDistance: 4.6,
  },
};
