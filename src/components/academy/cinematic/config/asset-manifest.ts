import { useGLTF, useTexture } from "@react-three/drei";
import type { Slug } from "@/lib/academy/story";
import manifest from "../../../../../public/academy-3d/manifest.json";

export const academyManifest = manifest;

const preloaded = new Set<string>();

export function preloadModel(url: string, useDraco: boolean | string = false) {
  if (typeof window === "undefined" || preloaded.has(url)) return;
  preloaded.add(url);
  useGLTF.preload(url, useDraco, true);
}

const ALL_SLUGS: Slug[] = ["home", "chennai", "reception", "classroom", "graduation"];

export function preloadChapterAssets(slug: Slug, customModels?: Partial<Record<Slug, string>>) {
  preloadModel(academyManifest.models.student, false);
  preloadModel(academyManifest.models.mentor, false);

  const currentUrl = customModels?.[slug] ?? academyManifest.models[slug];
  preloadModel(currentUrl, customModels?.[slug] ? "/academy-3d/draco/" : false);

  // Warm the remaining chapter scenes immediately so forward/reverse scrolling never stalls
  for (const s of ALL_SLUGS) {
    const url = customModels?.[s] ?? academyManifest.models[s];
    preloadModel(url, customModels?.[s] ? "/academy-3d/draco/" : false);
  }

  if (typeof window !== "undefined") {
    for (const tex of Object.values(academyManifest.textures)) {
      if (!preloaded.has(tex)) {
        preloaded.add(tex);
        useTexture.preload(tex);
      }
    }
  }
}
