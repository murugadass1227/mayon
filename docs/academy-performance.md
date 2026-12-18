# MAP Academy 3D Performance & Fallback Engineering

## Measured Bundle & Asset Budgets

- `student.glb`: ~741 KB (1 joined skinned mesh, 12 animation clips, Meshopt compressed)
- `mentor.glb`: ~635 KB (1 joined skinned mesh, 12 animation clips, Meshopt compressed)
- `home.glb`: ~428 KB (opening Chapter 1 set)
- `chennai.glb`: ~561 KB
- `reception.glb`: ~280 KB
- `classroom.glb`: ~291 KB
- `graduation.glb`: ~195 KB
- Total initial Chapter 1 WebGL download (`home.glb` + `student.glb` + sketchbook texture): **~1.18 MB** (within the < 2 MB mobile and < 3–5 MB desktop target).

## Runtime Optimization Techniques

1. **Single WebGL Context & Lazy Dynamic Import**: `AcademyCanvas` is loaded via `next/dynamic(..., { ssr: false })` inside a single `<Canvas>` element—zero SSR WebGL execution or duplicate contexts.
2. **Progressive Preloading**: After Chapter 1 settles, `preloadChapterAssets` silently warms `mentor.glb` and the upcoming chapter GLB via `useGLTF.preload` so chapter transitions do not stall mid-scroll.
3. **Zero React State Updates per Frame**: `AcademyCameraRig`, `StudentCharacter`, `MentorCharacter`, `ReceptionScene`, and `SceneLighting` read `timeRef.current` directly inside `useFrame` and write CSS custom properties (`--cinema`, `--curtain`, `--fraction`) directly from GSAP `ScrollTrigger.onUpdate`.
4. **Adaptive Quality & On-Demand Framing**:
   - Low preset (or `hardwareConcurrency <= 4`, `deviceMemory <= 4`, mobile `< 1024px` under `auto`) clamps `dpr={1}`, disables dynamic shadow maps (`shadows={false}`), and omits secondary accent point lights.
   - `IntersectionObserver` pauses `frameloop` (`"demand"`) when the hero stage leaves the viewport.
   - Runtime frame-time monitor degrades high -> low below 23 FPS and automatically switches to poster fallback below 10 FPS.
5. **Mandatory Fallback Paths**:
   - Unsupported WebGL 2 or `MAX_TEXTURE_SIZE < 2048` -> immediate poster (or video if configured) fallback.
   - Model load/runtime error (`SceneBoundary`) or 9s load timeout -> automatic poster fallback without blocking page content or CTAs.
   - `prefers-reduced-motion: reduce` or short landscape viewports (`height < 480px`) -> static keyboard-selectable chapter stills with zero GLB downloads.
   - JavaScript disabled (`<noscript>`) -> full semantic chapter list and functional anchor links rendered in HTML.
