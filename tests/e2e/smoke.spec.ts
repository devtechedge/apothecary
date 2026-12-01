import { test, expect } from "@playwright/test";

test("home first screen", async ({ page }) => {
  await page.goto("http://localhost:3000/");
  await expect(page.getByRole("heading", { name: "APOTHECARY" })).toBeVisible();
  await expect(page.getByText(/sells nothing/i).first()).toBeVisible();
  await expect(page.getByText(/not medical advice/i).first()).toBeVisible();
});

test("supplements search + monograph", async ({ page }) => {
  await page.goto("http://localhost:3000/supplements");
  await page.getByLabel("Search supplements").fill("zinc picolinate");
  await expect(page.getByText("Zinc Picolinate").first()).toBeVisible();
  await page.getByText("Zinc Picolinate").first().click();
  await expect(page).toHaveURL(/\/supplements\/zinc-picolinate/);
  await expect(page.getByRole("heading", { name: "Zinc Picolinate" })).toBeVisible();
});

test("unknown slug 404", async ({ page }) => {
  const resp = await page.goto("http://localhost:3000/supplements/not-a-real-slug");
  expect(resp?.status()).toBe(404);
});

test("api unknown slug 404", async ({ request }) => {
  const r = await request.get("http://localhost:3000/api/supplements/not-a-real-slug");
  expect(r.status()).toBe(404);
});

test("day/night toggle", async ({ page }) => {
  await page.goto("http://localhost:3000/");
  const before = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
  await page.getByRole("button", { name: /switch to/i }).click();
  const after = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
  expect(after).not.toBe(before);
});

test("protocol audit runs", async ({ page }) => {
  await page.goto("http://localhost:3000/protocol");
  await page.getByRole("button", { name: "Audit protocol" }).click();
  await expect(page.getByText(/Audit:/)).toBeVisible();
});

test("no horizontal overflow at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("http://localhost:3000/supplements");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  );
  expect(overflow).toBe(false);
});
