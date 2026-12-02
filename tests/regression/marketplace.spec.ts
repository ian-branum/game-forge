/**
 * Regression — Marketplace (authenticated)
 * Verifies the Buy tab marketplace renders, filters, and search work.
 */

import { test, expect } from "../../tests/fixtures";

test.describe("Marketplace — Buy tab", () => {
  test.beforeEach(async ({ dashboard }) => {
    await dashboard.goto();
    await dashboard.switchTo("buy");
  });

  test("renders game type chips", async ({ page }) => {
    await expect(page.getByRole("button", { name: /games & puzzles/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /ww2 tactical/i })).toBeVisible();
    const adventure = page.getByRole("button", { name: /adventure/i });
    await expect(adventure).toBeVisible();
    await expect(adventure).toBeDisabled();
  });

  test("renders sort dropdown", async ({ page }) => {
    await expect(page.getByRole("combobox")).toHaveCount(1); // only sort now
  });

  test("renders search input", async ({ page }) => {
    const searchInput = page.getByPlaceholder(/search games/i);
    await expect(searchInput).toBeVisible();
  });

  test("search input is typeable", async ({ page }) => {
    const searchInput = page.getByPlaceholder(/search games/i);
    await searchInput.fill("chess");
    await expect(searchInput).toHaveValue("chess");
  });

  test("changing game type chip does not crash page", async ({ page }) => {
    await page.getByRole("button", { name: /ww2 tactical/i }).click();
    await page.waitForTimeout(500); // debounce
    await expect(page).not.toHaveURL(/error/);
  });

  test("changing sort does not crash page", async ({ page }) => {
    const sortSelect = page.getByRole("combobox");
    await sortSelect.selectOption("popular");
    await page.waitForTimeout(500);
    await expect(page).not.toHaveURL(/error/);
  });
});
