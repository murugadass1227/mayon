import { mkdirSync } from "node:fs";
import sharp from "sharp";

const TEXTURE_DIR = "public/academy-3d/textures";
mkdirSync(TEXTURE_DIR, { recursive: true });
mkdirSync("public/academy-3d/environments", { recursive: true });
mkdirSync("public/academy-3d/fallback", { recursive: true });
mkdirSync("assets-source/blender/animations", { recursive: true });
mkdirSync("assets-source/blender/master-scenes", { recursive: true });

// 1. Extract circular MAP Academy crest cleanly from the approved brand asset.
const crestBuffer = await sharp("public/images/branding/map-academy-logo.jpg")
  .extract({ left: 180, top: 444, width: 676, height: 676 })
  .resize(512, 512, { fit: "cover" })
  .ensureAlpha()
  .composite([
    {
      input: Buffer.from(
        `<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
          <circle cx="256" cy="256" r="250" fill="white" />
        </svg>`
      ),
      blend: "dest-in",
    },
    {
      input: Buffer.from(
        `<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
          <circle cx="256" cy="256" r="249" fill="none" stroke="#C5A45E" stroke-width="6" />
        </svg>`
      ),
      blend: "over",
    },
  ])
  .webp({ quality: 92, alphaQuality: 95 })
  .toBuffer();

await sharp(crestBuffer).toFile(`${TEXTURE_DIR}/map-academy-crest.webp`);

const smallCrest = await sharp(crestBuffer).resize(128, 128).png().toBuffer();

// 2. Classroom digital board texture: navy + gold editorial educational visual.
const screenSvg = Buffer.from(`
<svg width="1024" height="576" viewBox="0 0 1024 576" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#07284F" />
      <stop offset="55%" stop-color="#0B3B73" />
      <stop offset="100%" stop-color="#061D39" />
    </linearGradient>
    <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#C5A45E" stop-opacity="0.2" />
      <stop offset="50%" stop-color="#F1CF8D" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#C5A45E" stop-opacity="0.2" />
    </linearGradient>
  </defs>
  <rect width="1024" height="576" fill="url(#bg)" />
  <rect x="24" y="24" width="976" height="528" rx="18" fill="none" stroke="#C5A45E" stroke-opacity="0.45" stroke-width="2" />
  <text x="208" y="96" fill="#F1CF8D" font-family="Georgia, serif" font-size="34" font-weight="700" letter-spacing="3">MAP ACADEMY</text>
  <text x="208" y="132" fill="#D5E3F5" font-family="Arial, sans-serif" font-size="16" letter-spacing="5">FELLOWSHIP &amp; MASTERCLASS STUDIO</text>
  <line x1="60" y1="184" x2="964" y2="184" stroke="url(#goldLine)" stroke-width="1.5" />

  <!-- Left panel: Proportion & Symmetry Geometry -->
  <rect x="60" y="216" width="430" height="296" rx="16" fill="#051B36" fill-opacity="0.72" stroke="#C5A45E" stroke-opacity="0.3" />
  <text x="90" y="258" fill="#F1CF8D" font-family="Arial, sans-serif" font-size="14" letter-spacing="3">FACIAL PROPORTION &amp; SYMMETRY</text>
  <line x1="275" y1="286" x2="275" y2="480" stroke="#C5A45E" stroke-opacity="0.35" stroke-dasharray="5 5" />
  <line x1="120" y1="365" x2="430" y2="365" stroke="#C5A45E" stroke-opacity="0.28" stroke-dasharray="4 6" />
  <path d="M135 370 Q198 318 258 346" fill="none" stroke="#F8EAD0" stroke-width="3.5" stroke-linecap="round" />
  <path d="M415 370 Q352 318 292 346" fill="none" stroke="#F8EAD0" stroke-width="3.5" stroke-linecap="round" />
  <circle cx="198" cy="336" r="5" fill="#C5A45E" />
  <circle cx="352" cy="336" r="5" fill="#C5A45E" />
  <circle cx="258" cy="346" r="4" fill="#93C5FD" />
  <circle cx="292" cy="346" r="4" fill="#93C5FD" />
  <path d="M168 424 Q275 452 382 424" fill="none" stroke="#C5A45E" stroke-opacity="0.45" stroke-width="2" />
  <text x="90" y="492" fill="#B6CAE4" font-family="Arial, sans-serif" font-size="13">Guided brow calibration &amp; Golden Ratio mapping</text>

  <!-- Right panel: Colour Theory & Pigment Harmony -->
  <rect x="534" y="216" width="430" height="296" rx="16" fill="#051B36" fill-opacity="0.72" stroke="#C5A45E" stroke-opacity="0.3" />
  <text x="564" y="258" fill="#F1CF8D" font-family="Arial, sans-serif" font-size="14" letter-spacing="3">COLOUR THEORY &amp; UNDERTONES</text>
  <circle cx="749" cy="368" r="68" fill="none" stroke="#C5A45E" stroke-opacity="0.35" stroke-width="2" />
  <circle cx="678" cy="368" r="22" fill="#8C513A" stroke="#F1CF8D" stroke-opacity="0.55" />
  <circle cx="725" cy="332" r="22" fill="#5B3729" stroke="#F1CF8D" stroke-opacity="0.55" />
  <circle cx="773" cy="332" r="22" fill="#A95C4C" stroke="#F1CF8D" stroke-opacity="0.55" />
  <circle cx="820" cy="368" r="22" fill="#B97B57" stroke="#F1CF8D" stroke-opacity="0.55" />
  <circle cx="749" cy="408" r="22" fill="#3B2521" stroke="#F1CF8D" stroke-opacity="0.55" />
  <text x="564" y="492" fill="#B6CAE4" font-family="Arial, sans-serif" font-size="13">Undertone balance, blending &amp; supervised practice</text>
</svg>`);

await sharp(screenSvg)
  .composite([{ input: smallCrest, top: 44, left: 60 }])
  .webp({ quality: 90 })
  .toFile(`${TEXTURE_DIR}/classroom-screen.webp`);

// 3. Ivory silicone brow practice sheet for classroom desk.
const browPracticeSvg = Buffer.from(`
<svg width="512" height="384" viewBox="0 0 512 384" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="384" rx="14" fill="#F3E6D3" />
  <rect x="16" y="16" width="480" height="352" rx="10" fill="none" stroke="#C5A45E" stroke-opacity="0.55" stroke-width="2" />
  <line x1="256" y1="28" x2="256" y2="356" stroke="#C5A45E" stroke-opacity="0.45" stroke-dasharray="4 4" />
  ${[96, 192, 288].map((y) => `
    <line x1="48" y1="${y}" x2="464" y2="${y}" stroke="#C5A45E" stroke-opacity="0.3" />
    <path d="M84 ${y + 12} Q142 ${y - 26} 214 ${y - 8}" fill="none" stroke="#4D352B" stroke-width="4" stroke-linecap="round" />
    <path d="M98 ${y + 6} Q145 ${y - 18} 204 ${y - 4}" fill="none" stroke="#6E4E3E" stroke-width="1.8" stroke-dasharray="3 3" />
    <path d="M428 ${y + 12} Q370 ${y - 26} 298 ${y - 8}" fill="none" stroke="#4D352B" stroke-width="4" stroke-linecap="round" />
    <path d="M414 ${y + 6} Q367 ${y - 18} 308 ${y - 4}" fill="none" stroke="#6E4E3E" stroke-width="1.8" stroke-dasharray="3 3" />
  `).join("")}
</svg>`);

await sharp(browPracticeSvg)
  .webp({ quality: 90 })
  .toFile(`${TEXTURE_DIR}/brow-practice-sheet.webp`);

// 4. Open sketchbook page for home study desk.
const sketchbookSvg = Buffer.from(`
<svg width="512" height="384" viewBox="0 0 512 384" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="384" fill="#FAF0DE" />
  <rect x="248" y="0" width="16" height="384" fill="#E6D2B5" />
  <line x1="256" y1="0" x2="256" y2="384" stroke="#B69268" stroke-width="2" />
  <g stroke="#554B43" fill="none" stroke-linecap="round">
    <path d="M128 196 C92 148 112 96 150 132 C170 92 214 114 182 162 C222 178 202 224 162 206 C174 248 122 256 128 196 Z" stroke-width="2.4" />
    <path d="M128 196 Q142 250 118 296" stroke-width="2.2" />
    <path d="M122 246 Q88 232 96 266 Q116 262 122 246 Z" stroke-width="1.8" />
    <path d="M312 138 Q358 102 418 126" stroke-width="2.6" />
    <path d="M312 202 Q364 164 424 188" stroke-width="2.2" stroke-dasharray="4 4" />
    <ellipse cx="368" cy="282" rx="46" ry="26" stroke-width="1.8" />
    <line x1="310" y1="282" x2="426" y2="282" stroke="#B69268" stroke-width="1.2" />
  </g>
</svg>`);

await sharp(sketchbookSvg)
  .webp({ quality: 90 })
  .toFile(`${TEXTURE_DIR}/sketchbook-page.webp`);

// 5. Chennai street directional signboard texture.
const signboardSvg = Buffer.from(`
<svg width="512" height="256" viewBox="0 0 512 256" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="256" rx="18" fill="#07284F" />
  <rect x="10" y="10" width="492" height="236" rx="14" fill="none" stroke="#C5A45E" stroke-width="3" />
  <text x="174" y="102" fill="#FFFFFF" font-family="Georgia, serif" font-size="30" font-weight="700" letter-spacing="1.5">MAP ACADEMY</text>
  <text x="174" y="138" fill="#F1CF8D" font-family="Arial, sans-serif" font-size="14" letter-spacing="3">CHENNAI STUDIO</text>
  <path d="M178 182 H390 M368 162 L394 182 L368 202" fill="none" stroke="#F1CF8D" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
</svg>`);

await sharp(signboardSvg)
  .composite([{ input: await sharp(crestBuffer).resize(112, 112).png().toBuffer(), top: 72, left: 36 }])
  .webp({ quality: 90 })
  .toFile(`${TEXTURE_DIR}/chennai-signboard.webp`);

console.log("Generated academy 3D textures in", TEXTURE_DIR);
