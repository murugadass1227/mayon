import { describe, expect, it } from "vitest";
import { computeChapterVisuals } from "@/components/academy/cinematic/hooks/useAcademyScroll";
import { assetUrl, chapterAt, defaults } from "@/lib/academy/story";
import manifest from "../../public/academy-3d/manifest.json";

describe("Academy scroll visuals and chapter mapping", () => {
  it("keeps live 3D continuous across all chapters without poster interruptions", () => {
    for (let chapter = 0; chapter < 5; chapter++) {
      for (const local of [0, 0.1, 0.5, 0.9, 1]) {
        const frame = computeChapterVisuals(chapter, local);
        expect(frame.cinema).toBe(1);
        expect(frame.time).toBe(local);
      }
    }
    expect(computeChapterVisuals(0, 0).curtain).toBe(0);
    expect(computeChapterVisuals(4, 1).curtain).toBe(0);
    expect(computeChapterVisuals(1, 0.5).curtain).toBe(0);
    expect(computeChapterVisuals(1, 0).curtain).toBeGreaterThan(0.8);
  });

  it("maps scroll progress cleanly across five contiguous chapters", () => {
    expect(chapterAt(0)).toEqual({ index: 0, local: 0 });
    expect(chapterAt(0.5)).toMatchObject({ index: 2 });
    expect(chapterAt(1)).toEqual({ index: 4, local: 1 });
    for (const scene of defaults.scenes) {
      expect(assetUrl(scene, "poster")).toBe(manifest.posters[scene.slug]);
      expect(assetUrl(scene, "model")).toBe(manifest.models[scene.slug]);
    }
  });
});
