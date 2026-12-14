import { expect, test } from "@playwright/test";

const pages: [string, string][] = [
  ["/", "A website as good as"],
  ["/contact", ""],
  ["/work/landon-co", "Landon & Co"],
  ["/work/om-jewellers", "Om Jewellers"],
  ["/work/octoreal", "Octoreal"],
  ["/privacy", "Privacy policy"],
  ["/how-i-work", "Terms of business"],
  ["/terms", "Terms of service"],
];

for (const [path, h1] of pages) {
  test(`${path} responds 200 with one h1`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    const headings = page.getByRole("heading", { level: 1 });
    await expect(headings).toHaveCount(1);
    if (h1) await expect(headings).toContainText(h1);
  });
}

for (const path of ["/work/nope", "/some/old/link"]) {
  test(`${path} shows the 404 page`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "This page isn’t here.",
    );
  });
}

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`no sideways scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [...pages.map(([p]) => p), "/some/old/link"]) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test("Start a project on /contact rings the form instead of reloading", async ({
  page,
}) => {
  await page.goto("/contact");
  const url = page.url();
  await page
    .getByRole("banner")
    .getByRole("link", { name: "Start a project" })
    .click();
  expect(page.url()).toBe(url);
  await expect(page.locator("#contact-form")).toHaveAttribute(
    "data-ringing",
    "true",
  );
});

test("phone menu closes when the visitor goes Back", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.goto("/privacy");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("the logo scrolls back to the top on the homepage", async ({ page }) => {
  await page.goto("/#process");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(500);
  await page
    .locator("header")
    .getByRole("link", { name: "SadhuG, home" })
    .click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page).toHaveURL(/\/$/);

  // Same from the phone menu, which closes on the way.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => scrollTo({ top: 2000, behavior: "instant" }));
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("dialog", { name: "Menu" })
    .getByRole("link", { name: "SadhuG, home" })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test("the country code can be changed and searched", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Country code: India +91" }).click();
  await page.keyboard.type("+44");
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("button", { name: "Country code: United Kingdom +44" }),
  ).toBeVisible();
  await expect(page.locator('input[type="tel"]')).toBeFocused();
});
