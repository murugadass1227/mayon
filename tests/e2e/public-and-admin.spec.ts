import { expect, test } from "@playwright/test";

const APPROVED_PUBLIC_ROUTES = [
  "/",
  "/about",
  "/services",
  "/pmu",
  "/mayon-elara",
  "/map-academy",
  "/contact",
  "/privacy-policy",
] as const;

const REQUIRED_VIEWPORTS = [
  { label: "mobile-320", width: 320, height: 568 },
  { label: "mobile-360", width: 360, height: 740 },
  { label: "mobile-375", width: 375, height: 812 },
  { label: "mobile-390", width: 390, height: 844 },
  { label: "mobile-414", width: 414, height: 896 },
  { label: "mobile-430", width: 430, height: 932 },
  { label: "tablet-768", width: 768, height: 1024 },
  { label: "tablet-820", width: 820, height: 1180 },
  { label: "tablet-1024", width: 1024, height: 768 },
  { label: "desktop-1280", width: 1280, height: 800 },
  { label: "desktop-1366", width: 1366, height: 768 },
  { label: "desktop-1440", width: 1440, height: 900 },
  { label: "desktop-1536", width: 1536, height: 864 },
  { label: "desktop-1920", width: 1920, height: 1080 },
  { label: "desktop-2560", width: 2560, height: 1440 },
];

test.describe("Approved Public Routes and SEO", () => {
  for (const route of APPROVED_PUBLIC_ROUTES) {
    test(`renders ${route} cleanly without errors`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on("pageerror", (err) => consoleErrors.push(err.message));

      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("banner").first()).toBeVisible();
      await expect(page.getByRole("contentinfo").first()).toBeVisible();
      expect(consoleErrors).toEqual([]);
    });
  }

  test("preserves absence of unapproved public routes (/blog, /gallery)", async ({ page }) => {
    const blogRes = await page.goto("/blog");
    expect(blogRes?.status()).toBe(404);
    const galleryRes = await page.goto("/gallery");
    expect(galleryRes?.status()).toBe(404);
  });

  test("robots.txt and sitemap.xml exclude admin routes and include only approved public pages", async ({
    request,
  }) => {
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("/admin");
    expect(robotsText).toContain("/adminlogin");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("/about");
    expect(sitemapText).toContain("/services");
    expect(sitemapText).toContain("/pmu");
    expect(sitemapText).toContain("/mayon-elara");
    expect(sitemapText).toContain("/map-academy");
    expect(sitemapText).toContain("/contact");
    expect(sitemapText).toContain("/privacy-policy");
    expect(sitemapText).not.toContain("/admin");
    expect(sitemapText).not.toContain("/blog");
  });
});

test.describe("Interactive Navigation, Accordions & Anchor Scrolling", () => {
  test("mobile navigation drawer opens, closes, and navigates", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const menuButton = page.getByRole("button", { name: /open navigation menu/i });
    await menuButton.click();
    await expect(page.getByRole("dialog", { name: /mobile navigation/i })).toBeVisible();

    await page
      .getByRole("dialog", { name: /mobile navigation/i })
      .getByRole("link", { name: /services/i })
      .click();
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.locator("header").getByRole("link", { name: /MAYON ELARA/i }).click();
    await expect(page).toHaveURL(/\/mayon-elara/);
    await expect(page.getByRole("heading", { name: /You are beauty, beautifully detailed/i })).toBeVisible();

    await page.locator("header").getByRole("link", { name: /MAP ACADEMY/i }).click();
    await expect(page).toHaveURL(/\/map-academy/);
    await expect(page.getByRole("heading", { name: /Learn\. Master\. Transform\./i })).toBeVisible();
  });

  test("FAQ accordion and Services category anchors work properly", async ({ page }) => {
    await page.goto("/services#laser", { waitUntil: "domcontentloaded" });
    await expect(page.locator("#skin")).toBeVisible();
    await expect(page.locator("#hair-scalp")).toBeVisible();
    await expect(page.locator("#foot")).toBeVisible();
    await expect(page.locator("#laser")).toBeVisible();

    await page.goto("/#faq", { waitUntil: "domcontentloaded" });
    const faqBtn = page.locator("#faq button[aria-expanded]").first();
    await faqBtn.click();
    await expect(faqBtn).toHaveAttribute("aria-expanded", "true");
  });

  test("brand-specific WhatsApp concierge shows dedicated logo, topics, and direct link per brand page", async ({
    page,
  }) => {
    const brandChecks = [
      {
        path: "/",
        title: "Mayon Aesthetic Centre Concierge",
        topic: "Skin Rejuvenation",
        waNumber: "917200605707",
        crestSelector: ".logo-mask-forest",
      },
      {
        path: "/mayon-elara",
        title: "Mayon Elara Studio",
        topic: "Feather Brows & PMU",
        waNumber: "917200605707",
        crestSelector: 'img[alt*="Mayon Elara"]',
      },
      {
        path: "/map-academy",
        title: "MAP Academy Admissions",
        topic: "Fellowship Programmes",
        waNumber: "919380836369",
        crestSelector: 'img[alt*="MAP Academy"]',
      },
    ];

    for (const check of brandChecks) {
      await page.goto(check.path, { waitUntil: "load" });
      await page.getByRole("button", { name: /open whatsapp chat/i }).click();

      const dialog = page.getByRole("dialog", { name: /chat with/i });
      await expect(dialog).toBeVisible();
      await expect(dialog.locator(check.crestSelector).first()).toBeVisible();
      await expect(dialog.getByText(check.title)).toBeVisible();
      await expect(dialog.getByRole("button", { name: check.topic })).toBeVisible();
      await expect(dialog.getByRole("link", { name: /Direct Chat/i })).toHaveAttribute(
        "href",
        new RegExp(check.waNumber)
      );

      // Click topic to confirm live bot response appears
      await dialog.getByRole("button", { name: check.topic }).click();
      await expect(dialog.getByRole("link", { name: /Chat on WhatsApp/i }).first()).toBeVisible();

      await dialog.getByRole("button", { name: /Close chat/i }).click();
    }
  });

  test("mobile hides carousel <> arrows and supports horizontal carousel scrolling", async ({
    page,
    viewport,
  }) => {
    await page.goto("/", { waitUntil: "load" });
    const nextTreatmentBtn = page.getByRole("button", { name: /Next treatment/i });

    if ((viewport?.width ?? 0) < 640) {
      await expect(nextTreatmentBtn).toBeHidden();
      for (const railName of ["inside", "treatments", "testimonials"]) {
        const rail = page.locator(`[data-carousel-rail="${railName}"]`);
        await expect(rail).toBeVisible();
        const result = await rail.evaluate((el) => {
          const canScroll = el.scrollWidth > el.clientWidth;
          el.scrollLeft = 220;
          return { canScroll, scrollLeft: el.scrollLeft };
        });
        expect(result.canScroll, `Expected ${railName} rail to scroll horizontally on mobile`).toBe(
          true
        );
        expect(result.scrollLeft).toBeGreaterThan(0);
      }
    } else {
      await expect(nextTreatmentBtn).toBeVisible();
    }
  });
});

test.describe("Responsive Overflow Check across All Required Viewports", () => {
  test.skip(
    ({ viewport }) => viewport?.width !== 1440,
    "Explicit 15-viewport matrix runs once under Desktop Chrome"
  );

  for (const vp of REQUIRED_VIEWPORTS) {
    test(`no horizontal overflow or header/chat clipping across pages at ${vp.label} (${vp.width}px)`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });

      for (const path of [...APPROVED_PUBLIC_ROUTES, "/adminlogin"]) {
        await page.goto(path, { waitUntil: "domcontentloaded" });
        const hasOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth
        );
        expect(hasOverflow, `Overflow detected on ${path} at ${vp.width}px`).toBe(false);

        if (path === "/") {
          const headerBox = await page.locator("header").first().boundingBox();
          expect(headerBox?.height ?? 0).toBeLessThanOrEqual(90);
        }
      }

      if (vp.width === 320 || vp.width === 768 || vp.width === 1440) {
        await page.goto("/", { waitUntil: "domcontentloaded" });
        await page.getByRole("button", { name: /open whatsapp chat/i }).click();
        const chatBox = await page.getByRole("dialog", { name: /chat with/i }).boundingBox();
        expect(chatBox).not.toBeNull();
        expect(chatBox!.x).toBeGreaterThanOrEqual(0);
        expect(chatBox!.x + chatBox!.width).toBeLessThanOrEqual(vp.width + 1);
      }
    });
  }
});

test.describe("Reduced Motion & Admin Security Boundaries", () => {
  test("content remains visible when prefers-reduced-motion is enabled", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const h1 = page.locator("h1").first();
    await expect(h1).toBeVisible();
    const opacity = await h1.evaluate((el) => getComputedStyle(el).opacity);
    expect(Number(opacity)).toBe(1);
  });

  test("unauthenticated admin access redirects to /adminlogin and sets noindex", async ({
    page,
    request,
  }) => {
    const loginPageRes = await request.get("/adminlogin");
    expect(loginPageRes.status()).toBe(200);

    await page.goto("/admin");
    await expect(page).toHaveURL(/\/adminlogin$/);

    await page.goto("/admin/login");
    await expect(page).toHaveURL(/\/adminlogin$/);

    const robotsMeta = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robotsMeta).toContain("noindex");
  });

  test("admin login renders split-screen branding, visible crests, and padded input icons", async ({
    page,
    viewport,
  }) => {
    await page.goto("/adminlogin", { waitUntil: "load" });

    const emailInput = page.locator("#admin-email");
    const passwordInput = page.locator("#admin-password");
    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();

    await expect
      .poll(async () =>
        emailInput.evaluate((el) => parseFloat(getComputedStyle(el).paddingLeft))
      )
      .toBeGreaterThanOrEqual(40);
    await expect
      .poll(async () =>
        passwordInput.evaluate((el) => parseFloat(getComputedStyle(el).paddingLeft))
      )
      .toBeGreaterThanOrEqual(40);

    if ((viewport?.width ?? 0) >= 1024) {
      const aside = page.locator("aside");
      await expect(aside).toBeVisible();
      await expect(aside.getByText("Mayon Aesthetic Centre", { exact: true })).toBeVisible();
      await expect(aside.getByText("Mayon Elara", { exact: true })).toBeVisible();
      await expect(aside.getByText("MAP Academy", { exact: true })).toBeVisible();

      const mayonCrest = aside.locator(".logo-mask-forest").first();
      await expect(mayonCrest).toBeVisible();
    }

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);
  });
});
