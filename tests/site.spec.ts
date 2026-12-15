import { readFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { expect, test as base, type Page } from "@playwright/test";
import { profile } from "../src/content/profile";
import { projects } from "../src/content/projects";

const test = base.extend({
  page: async ({ page }, runTest) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await runTest(page);
    expect(errors, "Uncaught exceptions or browser console errors").toEqual([]);
  },
});

async function checkWidth(page: Page) {
  const overflow = await page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, "Horizontal overflow in CSS pixels").toBeLessThanOrEqual(0);
}

async function checkAccessibility(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  const issues = violations
    .filter(({ impact }) => impact === "critical" || impact === "serious")
    .map(({ id, nodes }) => ({ id, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })) }));
  expect.soft(issues, "Critical or serious WCAG A/AA violations").toEqual([]);
}

const routes = [
  { path: "/", name: profile.name },
  ...projects.map(({ slug, name }) => ({ path: "/projects/" + slug, name })),
];

for (const { path, name } of routes) {
  test(`${path} renders in light and dark themes with accessible content`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(name);
    await expect(page).toHaveTitle(new RegExp(profile.name));
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /^https?:\/\//);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).pathname).toBe(path);

    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    const images = page.locator("main img:visible");
    expect(await images.count()).toBeGreaterThan(0);
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    }

    await page.evaluate(() => window.scrollTo(0, 0));
    for (const theme of ["light", "dark"]) {
      await test.step(theme, async () => {
        if (theme === "dark") await page.getByRole("button", { name: "Switch to dark theme" }).click();
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
        await checkWidth(page);
        await checkAccessibility(page);
      });
    }
  });
}

test("keyboard users can skip navigation, dismiss the menu and follow each section link", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "View projects" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#projects")).toBeInViewport();

  const menu = page.locator('button[aria-controls="main-navigation"]');
  const nav = page.getByRole("navigation", { name: "Main", exact: true });
  if (await menu.isVisible()) {
    await menu.press("Enter");
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await expect(nav).toBeVisible();
    await checkWidth(page);
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(nav).toBeHidden();
  }

  for (const id of ["about", "experience", "home", "projects"]) {
    if (await menu.isVisible()) await menu.press("Space");
    await nav.locator(`a[href="/#${id}"]`).press("Enter");
    await expect(page).toHaveURL(new RegExp("#" + id + "$"));
    await expect(page.locator("#" + id)).toBeInViewport();
    if (await menu.isVisible()) await expect(menu).toHaveAttribute("aria-expanded", "false");
  }
  await page.getByRole("link", { name: "Get in touch" }).click();
  await expect(page.locator("#contact")).toBeInViewport();
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(page.locator("#home")).toBeInViewport();
});

test("project layouts and case study links preserve every project", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#projects");
  const cards = section.getByRole("article");
  await expect(cards).toHaveCount(projects.length);
  await expect(cards.first()).toContainText("FoC-CCMMS");
  for (const name of ["List view", "Grid view"]) {
    const toggle = section.getByRole("button", { name });
    await toggle.press("Space");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(cards).toHaveCount(projects.length);
    await checkWidth(page);
    for (const project of projects) {
      await expect(section.getByRole("link", { name: project.name })).toHaveAttribute("href", "/projects/" + project.slug);
    }
  }

  await section.getByRole("link", { name: projects[0].name }).click();
  for (const [index, project] of projects.entries()) {
    await expect(page).toHaveURL("/projects/" + project.slug);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(project.name);
    if (project.demo) await expect(page.getByRole("link", { name: "Live demo" })).toHaveAttribute("href", project.demo);
    if (project.source) await expect(page.getByRole("link", { name: "Source code" })).toHaveAttribute("href", project.source);
    const next = projects[(index + 1) % projects.length];
    await page.getByRole("navigation", { name: "Next case study" }).getByRole("link", { name: next.name }).click();
  }
  await expect(page).toHaveURL("/projects/" + projects[0].slug);
  await page.getByRole("link", { name: "All projects" }).click();
  await expect(page).toHaveURL("/#projects");
  await expect(section).toBeInViewport();
});

test("theme preference persists, CV downloads as a PDF and contact actions work", async ({ page, context }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light theme" }).press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  const cv = page.getByRole("link", { name: "Download CV" });
  await expect(cv).toHaveCount(2);
  for (const link of await cv.all()) await expect(link).toHaveAttribute("href", profile.cv);
  const pending = page.waitForEvent("download");
  await cv.first().click();
  const download = await pending;
  expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
  const pdf = await readFile(await download.path());
  expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");

  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", profile.github);
  await expect(footer.getByRole("link", { name: profile.email })).toHaveAttribute("href", "mailto:" + profile.email);
  if (profile.linkedin) await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", profile.linkedin);
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.bringToFront();
  await footer.getByRole("button", { name: "Copy email address" }).click();
  await expect(footer.getByRole("status")).toHaveText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(profile.email);
});
