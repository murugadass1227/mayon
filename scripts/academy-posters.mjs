import { existsSync, mkdirSync, readdirSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "@playwright/test";
import sharp from "sharp";

function resolveChromium() {
  if (process.env.ACADEMY_CHROME && existsSync(process.env.ACADEMY_CHROME)) {
    return process.env.ACADEMY_CHROME;
  }
  const def = chromium.executablePath();
  if (existsSync(def)) return def;
  const cacheDir =
    process.env.PLAYWRIGHT_BROWSERS_PATH || path.join(os.homedir(), "AppData", "Local", "ms-playwright");
  if (existsSync(cacheDir)) {
    for (const dir of readdirSync(cacheDir).filter((d) => d.startsWith("chromium-")).sort().reverse()) {
      const candidate = path.join(cacheDir, dir, "chrome-win64", "chrome.exe");
      if (existsSync(candidate)) return candidate;
    }
  }
  return undefined;
}

const executablePath = resolveChromium();
const browser = await chromium.launch({
  ...(executablePath ? { executablePath } : {}),
  args: ["--enable-unsafe-swiftshader"],
});

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", (err) => errors.push(err));
  page.on("console", (msg) => {
    if (msg.type() === "error" && !msg.text().includes("resource")) {
      console.log(msg.text().slice(0, 400));
    }
  });

  await page.goto((process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3100") + "/map-academy", {
    waitUntil: "domcontentloaded",
    timeout: 120000,
  });
  const story = page.locator("[data-chapter]");
  await story.waitFor({ timeout: 30000 });
  await page.addStyleTag({
    content: `
      [data-chapter] [aria-hidden]:has(canvas)::after,
      [data-chapter] [aria-hidden]:has(canvas)::before,
      [data-chapter] > div > :not([aria-hidden]),
      header,
      body button[class*="fixed"],
      nextjs-portal { visibility: hidden !important; }
      [data-chapter] { --cinema: 1 !important; --curtain: 0 !important; }
      [data-chapter] canvas { visibility: visible !important; }
    `,
  });

  mkdirSync("public/academy-3d/fallback", { recursive: true });
  mkdirSync("test-results/academy-renders", { recursive: true });

  for (const [slug, p] of Object.entries({
    home: 0.05,
    chennai: 0.29,
    reception: 0.495,
    classroom: 0.675,
    graduation: 0.91,
  })) {
    await story.evaluate(
      (el, progress) =>
        window.scrollTo({
          top: (el.offsetHeight - el.firstElementChild.offsetHeight) * progress,
          behavior: "instant",
        }),
      p
    );
    await page.waitForSelector(`[data-chapter="${slug}"][data-rendered="true"]`, { timeout: 20000 });
    await page.waitForTimeout(550);
    const shot = await page.locator("[data-chapter] canvas").screenshot({ animations: "disabled" });
    await sharp(shot).webp({ quality: 88 }).toFile(`public/academy-3d/fallback/${slug}.webp`);
    await sharp(shot).webp({ quality: 88 }).toFile(`test-results/academy-renders/${slug}.webp`);
    if (errors.length) throw errors[0];
    console.log("Captured 3D fallback frame:", slug);
  }

  // Also capture full viewport screenshots (with Skip Story pill + WhatsApp) for home, classroom, graduation, mobile
  await page.addStyleTag({
    content: `
      [data-chapter] [aria-hidden]:has(canvas)::after,
      [data-chapter] [aria-hidden]:has(canvas)::before,
      [data-chapter] > div > :not([aria-hidden]),
      header,
      body button[class*="fixed"] { visibility: visible !important; }
    `,
  });
  for (const [slug, p, w, h, out] of [
    ["home", 0.05, 1440, 900, "verify-home-1440"],
    ["chennai", 0.29, 1440, 900, "verify-chennai-1440"],
    ["reception", 0.495, 1440, 900, "verify-reception-1440"],
    ["classroom", 0.675, 1440, 900, "verify-classroom-1440"],
    ["graduation", 0.91, 1440, 900, "verify-graduation-1440"],
    ["classroom", 0.675, 390, 844, "verify-classroom-390"],
  ]) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(200);
    await story.evaluate(
      (el, progress) =>
        window.scrollTo({
          top: (el.offsetHeight - el.firstElementChild.offsetHeight) * progress,
          behavior: "instant",
        }),
      p
    );
    await page.waitForTimeout(600);
    await page.screenshot({ path: `test-results/${out}.jpg`, quality: 85 });
    console.log("Captured viewport shot:", out);
  }
} finally {
  await browser.close();
}
