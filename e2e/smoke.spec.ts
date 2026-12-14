import { expect, test } from "@playwright/test";

test("home responds with the Vellum background", async ({ page }) => {
  const res = await page.goto("/");
  expect(res?.status()).toBe(200);
  const bg = await page.evaluate(
    () => getComputedStyle(document.body).backgroundColor,
  );
  expect(bg).toBe("rgb(243, 245, 247)");
});
