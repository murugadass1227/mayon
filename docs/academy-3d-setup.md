# MAP Academy 3D Setup & Staging Checklist

## Implementation Status

- [x] Audit `/map-academy`, section defaults, local brand crest, navigation, animations, admission enquiry flow, admin guard, database schema, and Next.js 16 conventions.
- [x] Generate modular Blender 5.3 character armatures (`student.blend`, `mentor.blend`), 12 skeletal animation clips (`academy_actions.blend`), material library (`academy_materials.blend`), 5 scene `.blend` files, and Meshopt-compressed GLBs.
- [x] Render matching 3D fallback stills in `public/academy-3d/fallback/*.webp` and build crisp 3D signage/practice textures in `public/academy-3d/textures/*.webp`.
- [x] Implement modular React Three Fiber architecture (`AcademyCinematicExperience`, `AcademyCanvas`, `AcademySceneManager`, `CameraRig`, `ScrollController`, `SceneLighting`, `SceneTransition`, `SceneOverlay`, `StoryProgress`, `LoadingProgress`, `SkipStoryButton`, `StoryFallback`).
- [x] Implement adaptive WebGL capability detection, reduced-motion mode, dip-to-navy poster/3D transitions, loading timeout fallback, and no-JS semantic HTML narrative.
- [x] Integrate Supabase CMS (`004_academy_story.sql`), RLS policies, signed storage URLs (`/api/academy-assets/[id]`), admin upload validation (`/api/admin/academy-assets`), and `/admin/map-academy/story` editor + preview modal.
- [ ] Run migration `004_academy_story.sql` in target staging/production Supabase environment after explicit approval.
- [ ] Perform final manual 3D character artist polish pass (optional photorealistic human sculpt replacement) and real-device mobile GPU validation before production cutover.

## Local Architecture Overview

- Public route: `src/app/(website)/map-academy/page.tsx` (`loading.tsx`, `error.tsx`)
- Cinematic experience: `src/components/academy/cinematic/AcademyCinematicExperience.tsx`
- Existing academy catalogue & admissions: `src/components/brands/AcademyExperience.tsx`
- Admin story manager: `src/app/admin/map-academy/story/page.tsx` (`StoryEditor.tsx`, `StoryPreview.tsx`)
- Blender pipeline: `assets-source/blender/`
- Web production assets: `public/academy-3d/`

## Honest Asset Classification

- **Fallback Stills (`public/academy-3d/fallback/*.webp`)**: 3D-rendered WebP stills captured directly from each of the five chapters, used strictly as non-WebGL / reduced-motion / timeout / context-loss fallback frames and admin thumbnails (never flashed during WebGL scrolling).
- **3D Models (`public/academy-3d/models/**/*.glb`)**: Original stylized Blender-rigged characters (`student.glb`, `mentor.glb`) and architectural 3D environments (`home.glb`, `chennai.glb`, `reception.glb`, `classroom.glb`, `graduation.glb`) compressed with Meshopt (`@gltf-transform/functions`). While cleanly sculpted, rigged, and animated for interactive 60 FPS WebGL storytelling, replacing the stylized human rigs with bespoke high-detail artist character sculpts remains a clean drop-in upgrade via `manifest.json` or the Admin Story Editor.
