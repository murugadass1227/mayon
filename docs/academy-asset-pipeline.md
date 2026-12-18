# MAP Academy 3D Asset Pipeline

## Directory Structure

### Source Assets (`assets-source/blender/`)
- `characters/`: Rigged Blender source files (`student.blend`, `mentor.blend`) with Armature + vertex-weighted meshes and fake-user animation actions.
- `environments/`: Five Blender scene files (`home.blend`, `chennai.blend`, `reception.blend`, `classroom.blend`, `graduation.blend`) with studio lighting and bevel finishes.
- `animations/`: Shared skeletal animation library (`academy_actions.blend`).
- `materials/`: Reusable MAP Academy material palette (`academy_materials.blend`) and editorial poster prompts (`poster-prompts.json`).
- `master-scenes/`: Master scene files (`*_master.blend`) pairing camera rigs and 3-point studio lighting.
- `scripts/`: Reproducible generation & export pipeline:
  - `studio.mjs`, `characters.mjs`, `sets.mjs`, `textures.mjs`, `export.mjs`
  - `academy_blender_utils.py`
  - `create_animation_actions.py`
  - `create_student.py`, `create_mentor.py`
  - `create_home_scene.py`, `create_chennai_scene.py`, `create_academy_exterior.py`, `create_training_classroom.py`, `create_graduation_scene.py`
  - `build_academy.py`, `export_optimized_glb.py`

### Web Runtime Assets (`public/academy-3d/`)
- `models/`: Meshopt-compressed GLB files (`student.glb`, `mentor.glb`, `home.glb`, `chennai.glb`, `reception.glb`, `classroom.glb`, `graduation.glb`).
- `posters/`: Preserved editorial WebP stills (`home.webp`, `chennai.webp`, `reception.webp`, `classroom.webp`, `graduation.webp`).
- `textures/`: Lightweight WebP signage and educational prop textures (`map-academy-crest.webp`, `classroom-screen.webp`, `brow-practice-sheet.webp`, `sketchbook-page.webp`, `chennai-signboard.webp`).
- `environments/` & `fallback/`: Scene & fallback metadata manifests.
- `manifest.json`: Central asset registry consumed by R3F loaders, preloading, and upload tests.

## Rebuilding Assets Locally

```powershell
# 1. Regenerate 3D signage & prop textures (does not overwrite public/academy-3d/posters/)
node assets-source/blender/scripts/textures.mjs

# 2. Prepare staging GLBs and 12 skeletal animation clips
node assets-source/blender/scripts/export.mjs --prepare

# 3. Process rigs, bevels, and master scenes in Blender 5.3
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --python assets-source/blender/scripts/build_academy.py

# 4. Optimize with Meshopt and update manifest.json
node assets-source/blender/scripts/export.mjs
```

## Skeletal Animation Clips (`student.glb` & `mentor.glb`)

All 12 clips are baked into the Blender armatures (`32 FPS`, `LINEAR` interpolation) and exported into the GLB files:
`idle`, `breathing`, `walk`, `look-around`, `sit`, `study`, `write-notes`, `hold-notebook`, `stand-up`, `receive-certificate`, `celebrate-subtle`, `demonstrate`.

## Remaining Manual 3D Artist Enhancements (Optional Post-Staging)

- High-polygon facial blendshapes and cloth simulation for bespoke photorealistic human characters if desired beyond the stylized Blender rigs.
- Custom physical photography reference alignment if exterior architectural renovation photos become available.
