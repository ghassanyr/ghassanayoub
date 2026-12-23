import { expect, test, type Page } from "@playwright/test";

/** Collects console and page errors, including hydration mismatches. */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

test("pages, feed and sitemap respond; unknown paths 404", async ({ request }) => {
  for (const path of ["/", "/projects", "/about", "/feed.xml", "/sitemap.xml", "/robots.txt", "/opengraph-image"]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
  expect((await request.get("/projects/nope")).status()).toBe(404);
});

test("the highlight follows the mouse and fades when it leaves", async ({ page }) => {
  await page.goto("/");
  const mark = page.locator("main .glide-mark").first();
  const card = page.locator("main a[href^='/projects/']").nth(1);

  await card.hover();
  await expect(mark).toHaveAttribute("data-on", "");
  await expect.poll(async () => (await mark.boundingBox())?.x).toBeCloseTo((await card.boundingBox())!.x, 0);

  await page.mouse.move(0, 0);
  await expect(mark).not.toHaveAttribute("data-on", "");
});

test("keyboard focus moves the highlight", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /All (\d+ )?projects/ }).focus();
  await page.keyboard.press("Tab");
  await expect(page.locator("main .glide-mark").first()).toHaveAttribute("data-on", "");
});

test("a card opens its case study with a view transition and no errors", async ({ page }) => {
  const errors = watchErrors(page);
  await page.addInitScript(() => {
    const original = document.startViewTransition?.bind(document);
    const counter = window as unknown as { transitions: number };
    counter.transitions = 0;
    if (original) {
      document.startViewTransition = (...args: Parameters<typeof original>) => {
        counter.transitions++;
        return original(...args);
      };
    }
  });
  await page.goto("/");
  const card = page.locator("main a[href^='/projects/']").nth(1);
  const href = (await card.getAttribute("href"))!;
  const title = await card.getByRole("heading").innerText();
  await card.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { transitions: number }).transitions)).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test("status filters narrow the list", async ({ page }) => {
  await page.goto("/projects");
  const cards = page.locator("main a[href^='/projects/']");
  const total = await cards.count();
  const building = page.getByRole("button", { name: /building/ });
  const expected = Number((await building.innerText()).match(/\d+/)![0]);
  await building.click();
  await expect(cards).toHaveCount(expected);
  await page.getByRole("button", { name: /^all/ }).click();
  await expect(cards).toHaveCount(total);
});

test("the theme choice survives a reload", async ({ page }) => {
  const errors = watchErrors(page);
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: /theme/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(errors).toEqual([]);
});

test("reduced motion holds everything still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.locator("h1").evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
  expect(await page.locator(".glide-mark").first().evaluate((el) => getComputedStyle(el).transitionDuration)).toBe("0s");
});

test("nothing scrolls sideways on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ["/", "/projects", "/about"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test("each page names its own canonical address and keeps the feed link", async ({ page }) => {
  for (const path of ["/", "/projects", "/about", "/projects/doochy"]) {
    await page.goto(path);
    const canonical = await page.locator("link[rel='canonical']").getAttribute("href");
    expect(new URL(canonical!).pathname, path).toBe(path);
    await expect(page.locator("link[type='application/rss+xml']"), path).toHaveCount(1);
  }
});

test("the home page describes its owner to search engines", async ({ page }) => {
  await page.goto("/");
  const data = JSON.parse(await page.locator("script[type='application/ld+json']").innerText());
  expect(data["@type"]).toBe("Person");
  expect(data.sameAs.length).toBeGreaterThan(0);
});

test("every certificate file linked from About exists", async ({ page, request }) => {
  await page.goto("/about");
  for (const link of await page.locator("section[aria-labelledby='certificates'] a[href^='/']").all()) {
    const href = (await link.getAttribute("href"))!;
    expect((await request.get(href)).status(), href).toBe(200);
  }
});

test("dots light up around the mouse and fade when it leaves", async ({ page }) => {
  await page.goto("/");
  const glow = page.locator(".dot-glow");
  await expect(glow).not.toHaveAttribute("data-on", "");

  // Retried, as the listener only exists once the page has hydrated.
  await expect(async () => {
    await page.mouse.move(200, 300);
    await page.mouse.move(400, 320);
    await expect(glow).toHaveAttribute("data-on", "", { timeout: 500 });
  }).toPass();
  const centre = async () => {
    const box = (await glow.boundingBox())!;
    return [Math.round(box.x + box.width / 2), Math.round(box.y + box.height / 2)];
  };
  await expect.poll(centre).toEqual([400, 320]);

  await page.locator("html").dispatchEvent("pointerleave");
  await expect(glow).not.toHaveAttribute("data-on", "");
});

test("the CV downloads and is kept out of search results", async ({ page, request }) => {
  await page.goto("/about");
  const href = (await page.getByRole("link", { name: /Download CV/ }).getAttribute("href"))!;
  const response = await request.get(href);
  expect(response.status()).toBe(200);
  expect(response.headers()["x-robots-tag"]).toBe("noindex");
});

test("a timeline entry opens its project from anywhere on its row", async ({ page, request }) => {
  await page.goto("/about");
  const rows = page.locator("section[aria-labelledby='timeline'] li:has(a[href^='/projects/'])");
  expect(await rows.count()).toBeGreaterThan(0);
  for (const link of await rows.locator("a[href^='/projects/']").all()) {
    const href = (await link.getAttribute("href"))!;
    expect((await request.get(href)).status(), href).toBe(200);
  }
  const href = (await rows.first().locator("a[href^='/projects/']").getAttribute("href"))!;
  await rows.first().click({ position: { x: 20, y: 20 } });
  await expect(page).toHaveURL(new RegExp(`${href}$`));
});

test("a project that stops answering says so", async ({ page }) => {
  await page.route("**/status.json", (route) =>
    route.fulfill({ json: { "https://doochy.net": { ok: false, answeredAgo: 1200 } } }),
  );
  await page.goto("/projects/doochy");
  await expect(page.getByText("not answering")).toBeVisible();
  await expect(page.getByText("last answered 20 min ago")).toBeVisible();
});

test("each page seen is reported once, including in-site clicks", async ({ page }) => {
  const seen: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname === "/hit") seen.push(url.searchParams.get("p")!);
  });
  await page.goto("/");
  await expect.poll(() => seen).toEqual(["/"]);
  await page.locator("header a[href='/about']").click();
  await expect.poll(() => seen).toEqual(["/", "/about"]);
});

test("a screenshot opens at full size and closes again", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/projects/doochy");
  const viewer = page.getByRole("dialog");
  await page.getByRole("button", { name: /^Enlarge/ }).first().click();
  await expect(viewer.getByRole("img")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await page.getByRole("button", { name: /^Enlarge/ }).nth(1).click();
  await viewer.click();
  await expect(viewer).toBeHidden();
  expect(errors).toEqual([]);
});
