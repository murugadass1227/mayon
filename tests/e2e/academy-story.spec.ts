import { expect, test, type Locator, type Page } from "@playwright/test";
import config from "../../playwright.config";

// Exercise all sizes in a single browser so the GLB failure cases don't repeat
// for each emulation project. Keep the configured local Chromium executable.
const launch = config.use?.launchOptions;
test.use({
  launchOptions: { ...launch, args: [...(launch?.args ?? []), "--enable-unsafe-swiftshader"] },
});
test.beforeEach(({ browserName }, info) => {
  test.skip(
    browserName !== "chromium" || info.project.name !== "Desktop Chrome",
    "The desktop project exercises the mobile, tablet and desktop matrix together."
  );
});

const path = "/map-academy";
const chapters = ["home", "chennai", "reception", "classroom", "graduation"];
const sectionIds = [
  "academy-about",
  "academy-programmes",
  "academy-masterclasses",
  "academy-workshops",
  "academy-international",
  "academy-stories",
  "academy-admissions",
];
const sizes = [
  [320, 568],
  [360, 740],
  [375, 812],
  [390, 844],
  [414, 896],
  [430, 932],
  [568, 320],
  [844, 390],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1280, 800],
  [1366, 768],
  [1440, 900],
  [1536, 864],
  [1920, 1080],
  [2560, 1440],
] as const;

async function disableWebGL(page: Page) {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = new Proxy(HTMLCanvasElement.prototype.getContext, {
      apply(target, canvas, args) {
        return args[0] === "webgl2" ? null : Reflect.apply(target, canvas, args);
      },
    });
  });
}

async function openStory(page: Page) {
  const response = await page.goto(path, { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  const story = page.locator("section[data-chapter]");
  await expect(story).toBeVisible();
  return story;
}

async function expectPoster(story: Locator) {
  await expect(story.locator("canvas")).toHaveCount(0);
  await expect
    .poll(() =>
      story
        .locator("img")
        .first()
        .evaluate((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0)
    )
    .toBe(true);
  await expect(story.getByRole("status")).toBeEmpty();
}

async function followStoryLink(page: Page, locator: Locator, hash: string) {
  await locator.focus();
  await locator.press("Enter");
  await expect(page).toHaveURL((url) => url.hash === hash);
  await expect
    .poll(() =>
      page.locator(hash).evaluate((target) => {
        const top = target.getBoundingClientRect().top;
        const header = document.querySelector("header")!.getBoundingClientRect().bottom;
        return top >= header - 2 && top <= innerHeight / 3;
      })
    )
    .toBe(true);
}

test("all requested viewport sizes keep photorealistic stage, 1-5 chapters, and skip control clean", async ({ page }) => {
  test.setTimeout(60000);
  await disableWebGL(page);
  const story = await openStory(page);
  await expect(story).toHaveAttribute("data-mode", "photos");
  await expectPoster(story);
  // Bottom 1–5 chapter navigation buttons and caption bar are visible on the photorealistic stage.
  await expect(story.getByRole("button")).toHaveCount(5);
  await expect(story.locator("a")).toHaveCount(1);
  await page.evaluate(() => document.fonts.ready);

  for (const [width, height] of sizes) {
    await test.step(`${width} x ${height}`, async () => {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await expect(story).toHaveAttribute("data-mode", height < 480 ? "static" : "photos");
      const problems = await story.evaluate((root) => {
        const viewport = document.documentElement;
        const failures: string[] = [];
        if (viewport.scrollWidth > viewport.clientWidth) failures.push("document overflow");
        if (root.scrollWidth > root.clientWidth) failures.push("story overflow");
        const skip = root.querySelector('a[href="#academy-intro"]');
        if (!skip) failures.push("missing skip link");
        else {
          const rect = skip.getBoundingClientRect();
          const chat = document.querySelector('button[aria-label^="Open WhatsApp"]')?.getBoundingClientRect();
          if (rect.width < 1 || rect.height < 1 || rect.left < 0 || rect.right > innerWidth + 1) {
            failures.push("skip clipped");
          }
          if (
            chat &&
            rect.right > chat.left &&
            rect.left < chat.right &&
            rect.bottom > chat.top &&
            rect.top < chat.bottom
          ) {
            failures.push("skip overlaps chat");
          }
          const y = rect.top + rect.height / 2;
          if (y < innerHeight && !skip.contains(document.elementFromPoint(rect.left + rect.width / 2, y))) {
            failures.push("skip obstructed");
          }
        }
        return failures;
      });
      expect(problems).toEqual([]);
    });
  }
});

test("skip story, academy navigation anchors, and admissions enquiry flow work cleanly", async ({ page }) => {
  await disableWebGL(page);
  await page.addInitScript(() => {
    window.open = () => null;
  });
  let submission: unknown;
  await page.route("**/api/appointments", async (route) => {
    submission = route.request().postDataJSON();
    await route.fulfill({ status: 201, json: { referenceCode: "LOCAL-ACADEMY" } });
  });

  const story = await openStory(page);
  await expect(story).toHaveAttribute("data-mode", "photos");

  await followStoryLink(page, story.locator('a[href="#academy-intro"]'), "#academy-intro");

  const nav = page.getByRole("navigation", { name: "MAP Academy sections" });
  for (const id of sectionIds) {
    await expect(nav.locator(`a[href="#${id}"]`)).toHaveCount(1);
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }

  await followStoryLink(
    page,
    page.locator('#academy-intro a[href="#academy-programmes"]'),
    "#academy-programmes"
  );
  await expect(page.locator('#academy-programmes a[href*="wa.me/919380836369"]').first()).toBeVisible();
  await followStoryLink(
    page,
    page.locator('#academy-intro a[href="#academy-admissions"]'),
    "#academy-admissions"
  );
  await page.locator('#academy-admissions a[href="#booking"]').click();
  await expect(page).toHaveURL(/#booking$/);
  await expect(page.locator("#booking-enquiry-type")).toHaveValue("admission");
  await page.locator("#booking-name").fill("Local Test");
  await page.locator("#booking-phone").fill("9876543210");
  await page.locator("#booking-date").fill("2099-05-20");
  await page.locator("#booking-category").selectOption({ index: 1 });
  await page.locator('#booking [type="submit"]').click();
  await expect(page.locator("#booking").getByRole("status")).toContainText("LOCAL-ACADEMY");
  expect(submission).toMatchObject({ brandKey: "academy", enquiryType: "admission", sourcePage: path });
  await expect(page.locator("#booking").getByRole("link", { name: /open whatsapp message/i })).toHaveAttribute(
    "href",
    /^https:\/\/wa\.me\/919380836369\?text=.*LOCAL-ACADEMY/
  );
});

test("reduced motion uses poster still without downloading GLBs", async ({ page }) => {
  const models: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes(".glb")) models.push(request.url());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const story = await openStory(page);
  await expect(story).toHaveAttribute("data-mode", "static");
  await expectPoster(story);
  expect(models).toEqual([]);
});

test.describe("server-rendered story", () => {
  test.use({ javaScriptEnabled: false });
  test("semantic narrative and catalogue links remain available without scripts", async ({ page }) => {
    const story = await openStory(page);
    await expect(story.locator("noscript")).toBeAttached();
    await expect(story.locator("canvas")).toHaveCount(0);
    await story.locator('a[href="#academy-intro"]').click();
    await expect(page.locator("#academy-intro")).toBeInViewport();
    await expect(page.locator("#academy-programmes")).toBeAttached();
    await expect(page.locator("#booking")).toBeAttached();
  });
});

test.describe("Photorealistic chapter navigation", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("clicking 1-5 chapter buttons updates active caption and frame cleanly without WebGL", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const story = await openStory(page);
    await expect(story).toHaveAttribute("data-mode", "photos");
    await expect(story.locator("canvas")).toHaveCount(0);
    await expect(story.getByRole("button")).toHaveCount(5);

    for (let i = 0; i < chapters.length; i++) {
      await story.getByRole("button").nth(i).click();
      await expect(story).toHaveAttribute("data-chapter", chapters[i]!);
    }
    expect(errors).toEqual([]);
  });
});

test("anonymous visitors cannot preview drafts, open the editor or upload files", async ({ page, request }) => {
  const editor = await request.get("/admin/map-academy/story", { maxRedirects: 0 });
  expect([307, 308]).toContain(editor.status());
  expect(editor.headers().location).toContain("/adminlogin");
  await page.goto(`${path}?storyPreview=10000000-0000-4000-8000-000000000001`, { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/\/adminlogin/);
  const upload = await request.post("/api/admin/academy-assets");
  expect(upload.status()).toBe(401);
});
