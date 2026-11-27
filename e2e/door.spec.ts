import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PHONE = { width: 375, height: 740 };

test("ringing the bell opens the door on someone, and it fits a phone", async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.goto("/sv");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("plingplong");
  await expect(page.getByText("Det är helt tyst där inne.")).toBeVisible();

  // The shared count is there before anyone presses, and one press moves it by one.
  const total = page.getByTestId("total-rings");
  await expect(total).toBeVisible();
  const before = (await page.request.get("/api/ring").then((r) => r.json())).total as number;

  await page.getByRole("button", { name: "Ring på dörrklockan" }).click();
  await expect(page.getByText("Varav 1 gång är din.")).toBeVisible();
  await expect.poll(async () => (await page.request.get("/api/ring").then((r) => r.json())).total).toBe(before + 1);
  await expect(total).toContainText("totalt");
  // Whoever opens has a name and a line; which one is random.
  await expect(page.getByTestId("visitor-line")).toBeVisible();
  await expect(page.getByTestId("visitor-line")).not.toBeEmpty();

  await page.getByRole("button", { name: "Ring på dörrklockan" }).click();
  await expect(page.getByText("Varav 2 gånger är dina.")).toBeVisible();

  // The door, not the door-plus-bell, sits in the middle of the screen.
  const door = await page.getByTestId("door").boundingBox();
  expect(Math.abs(door!.x + door!.width / 2 - PHONE.width / 2)).toBeLessThanOrEqual(1);

  const { scrollWidth, innerWidth } = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth }));
  expect(scrollWidth).toBeLessThanOrEqual(innerWidth + 1);

  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
});

test("the door shuts by itself a few seconds after it opens", async ({ page }) => {
  await page.goto("/sv");
  await page.getByRole("button", { name: "Ring på dörrklockan" }).click();
  await expect(page.getByTestId("visitor-line")).toBeVisible();
  await expect(page.getByTestId("visitor-line")).toBeHidden({ timeout: 8000 });
  await expect(page.getByText("Det är helt tyst där inne.")).toBeVisible();
});

test("the language switch goes to the English door", async ({ page }) => {
  await page.goto("/sv");
  await page.getByRole("button", { name: "en", exact: true }).click();
  await page.waitForURL(/\/en$/);
  await expect(page.getByRole("button", { name: "Ring the doorbell" })).toBeVisible();
});

test("the bare domain lands on a door and unknown addresses are a 404", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/(sv|en)$/);
  const missing = await page.goto("/sv/bostader");
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Gå till dörren" })).toBeVisible();
});
