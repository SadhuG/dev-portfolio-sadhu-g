import { expect, test } from "@playwright/test";

// Every Tab stop must show a visible focus ring (cobalt outline from globals.css).
for (const [path, width] of [
  ["/", 1440],
  ["/", 390],
  ["/contact", 1440],
  ["/work/landon-co", 1440],
  ["/privacy", 1440],
] as const) {
  test(`every Tab stop on ${path} at ${width}px shows a focus ring`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path);
    const seen = new Set<string>();
    for (let i = 0; i < 80; i++) {
      await page.keyboard.press("Tab");
      const info = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body) return null;
        const s = getComputedStyle(el);
        // The phone field draws its ring on the +91 box around it.
        const isPhone = el.getAttribute("type") === "tel";
        const wrap = isPhone
          ? getComputedStyle(el.parentElement!)
          : ({ boxShadow: "none" } as CSSStyleDeclaration);
        const r = el.getBoundingClientRect();
        return {
          key: `${el.tagName}:${el.textContent?.trim().slice(0, 30)}:${Math.round(r.top + scrollY)}`,
          ring:
            (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2) ||
            s.boxShadow !== "none" ||
            wrap.boxShadow !== "none",
          visible: r.width > 0 && r.height > 0,
        };
      });
      if (!info || seen.has(info.key)) break;
      seen.add(info.key);
      expect(info.visible, `${info.key} is visible`).toBe(true);
      expect(info.ring, `${info.key} has a focus ring`).toBe(true);
    }
    expect(seen.size).toBeGreaterThan(5);
  });
}
