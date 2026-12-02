import { expect, test } from "@playwright/test";

test("requires a name and persists a saved blueprint", async ({ page }) => {
  await page.goto("/");
  await page.locator("#saveTrain").click();
  await expect(page.locator("#toast")).toContainText("Give your train a name first!");
  await expect(page.locator("#trainName")).toBeFocused();

  await page.locator("#trainName").fill("Blue Comet");
  await page.locator("#coachCount").selectOption("5");
  await page.locator("#saveTrain").click();
  await expect(page.locator("#toast")).toContainText("Blueprint saved!");

  await page.locator('[data-tab="collection"]').click();
  await expect(page.locator("#savedGrid")).toContainText("Blue Comet");
  await expect(page.locator("#savedGrid")).toContainText("5 passenger coaches");

  await page.reload();
  await page.locator('[data-tab="collection"]').click();
  await expect(page.locator("#savedGrid")).toContainText("Blue Comet");
});

test("colouring controls update an SVG part and its feedback", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-tab="colouring"]').click();

  const firstPart = page.locator("#colourTrainSvg .paint-part").first();
  await expect(firstPart).toHaveAttribute("tabindex", "0");
  await page.locator('#colourChoices [data-paint="#347eae"]').click();
  await firstPart.focus();
  await page.keyboard.press("Enter");

  await expect(firstPart).toHaveAttribute("fill", "#347eae");
  await expect(page.locator("#paintMessage")).toContainText("Keep colouring");
});

test("the cached app shell opens offline after first install", async ({ page, context }) => {
  await page.goto("/");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await context.setOffline(true);
  await page.reload();

  await expect(page.getByRole("heading", { name: "My Little Railway" }).first()).toBeVisible();
  await page.locator("#trainName").fill("Offline Express");
  await page.locator("#saveTrain").click();
  await page.locator('[data-tab="collection"]').click();
  await expect(page.locator("#savedGrid")).toContainText("Offline Express");
});
