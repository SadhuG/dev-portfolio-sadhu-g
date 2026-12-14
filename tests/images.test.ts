import { existsSync } from "node:fs";
import path from "node:path";
import { imageSizes, img } from "@/content/images";

describe("design assets", () => {
  it("lists 80 exports", () => {
    expect(Object.keys(imageSizes)).toHaveLength(80);
  });

  it.each(Object.entries(imageSizes))(
    "%s exists with a real size",
    (src, size) => {
      expect(existsSync(path.join(process.cwd(), "public", src))).toBe(true);
      expect(size.width).toBeGreaterThan(0);
      expect(size.height).toBeGreaterThan(0);
    },
  );

  it("img() carries alt text and the pixel size", () => {
    expect(img("/images/404/shadow-desktop.webp", "x")).toEqual({
      src: "/images/404/shadow-desktop.webp",
      alt: "x",
      width: 1088,
      height: 540,
    });
  });
});
