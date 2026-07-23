import { test, expect } from "@playwright/test";

test("home page loads, styled, with nav", async ({ page }) => {
  await page.goto("/app/");
  await expect(page.getByRole("heading", { name: "The Corner Cup", exact: true })).toBeVisible();
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).not.toBe("rgba(0, 0, 0, 0)");
  await expect(page.getByRole("link", { name: "View the Menu" })).toBeVisible();
});

test("menu page renders real categorized items with photos and prices", async ({ page }) => {
  await page.goto("/app/menu");
  await expect(page.getByRole("heading", { name: "Our Menu" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Coffee" })).toBeVisible();
  await expect(page.getByText("Cappuccino")).toBeVisible();
  await expect(page.getByText(/\$\d+\.\d{2}/).first()).toBeVisible();
  const firstImg = page.locator("article img").first();
  await expect(firstImg).toBeVisible();
});

test("gallery page renders a grid of images", async ({ page }) => {
  await page.goto("/app/gallery");
  await expect(page.getByRole("heading", { name: "Gallery" })).toBeVisible();
  const images = page.locator("main img");
  await expect(images.first()).toBeVisible();
  expect(await images.count()).toBeGreaterThan(3);
});

test("location page renders address, hours, and contact links", async ({ page }) => {
  await page.goto("/app/location");
  await expect(page.getByRole("heading", { name: "Location, Hours & Contact" })).toBeVisible();
  await expect(page.locator("main").getByText("123 Placeholder St").first()).toBeVisible();
  await expect(page.getByRole("link", { name: "(555) 010-0100" })).toBeVisible();
});

test("contact form validates inline and shows the labelled coming-soon notice on valid submit", async ({
  page,
}) => {
  await page.goto("/app/contact");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.getByText("Please tell us your name.")).toBeVisible();

  await page.getByLabel("Name").fill("Ada Lovelace");
  await page.getByLabel("Email").fill("ada@example.test");
  await page.getByLabel("Message").fill("Loved the cappuccino, thank you!");
  await page.getByRole("button", { name: "Send Message" }).click();

  await expect(page.getByText(/not receiving messages yet/i)).toBeVisible();
});

test("mobile viewport renders the menu without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/app/menu");
  await expect(page.getByRole("heading", { name: "Our Menu" })).toBeVisible();
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
});
