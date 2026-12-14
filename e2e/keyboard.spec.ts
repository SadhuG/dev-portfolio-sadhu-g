import { expect, test } from "@playwright/test";

// Every Tab stop must show a visible focus ring (cobalt outline from globals.css).
// The last entry is a control that must be reached, so a loop that stops early fails.
for (const [path, width, last] of [
  ["/", 1440, "Terms of service"],
  ["/", 390, "Terms of service"],
  ["/contact", 1440, "Send it over"],
  ["/work/landon-co", 1440, "Terms of service"],
  ["/privacy", 1440, "Terms of service"],
] as const) {
  test(`every Tab stop on ${path} at ${width}px shows a focus ring`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path);
    const seen: string[] = [];
    for (let i = 0; i < 120; i++) {
      await page.keyboard.press("Tab");
      const info = await page.evaluate((n) => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body) return null;
        // Tag each element once, so two look-alike fields never collide.
        const again = el.dataset.kbStop !== undefined;
        if (!again) el.dataset.kbStop = String(n);
        const s = getComputedStyle(el);
        // The phone number draws its ring on the box around it.
        const isPhone = el.getAttribute("type") === "tel";
        const wrap = isPhone
          ? getComputedStyle(el.parentElement!)
          : ({ boxShadow: "none" } as CSSStyleDeclaration);
        const r = el.getBoundingClientRect();
        return {
          again,
          name: (el.getAttribute("aria-label") ?? el.textContent ?? "").trim(),
          ring:
            (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2) ||
            s.boxShadow !== "none" ||
            wrap.boxShadow !== "none",
          visible: r.width > 0 && r.height > 0,
        };
      }, i);
      if (!info || info.again) break;
      seen.push(info.name);
      expect(info.visible, `${info.name} is visible`).toBe(true);
      expect(info.ring, `${info.name} has a focus ring`).toBe(true);
    }
    expect(seen.some((n) => n.startsWith(last))).toBe(true);
  });
}
