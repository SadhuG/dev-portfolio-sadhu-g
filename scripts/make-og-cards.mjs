// Makes the 1200×630 share card for each case study:
// public/images/work/<slug>/main-desktop.webp → public/images/work/<slug>/og.jpg
//
// The scene is scaled down and its own background stretched outward to fill
// the card, so nothing is cropped. The logo sits top left at the same size and
// position as on the site card (src/app/opengraph-image.png).
//
// Run: node scripts/make-og-cards.mjs

import { readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const workDir = path.join(root, "public/images/work");
const logo = path.join(root, "public/brand/sadhug-logo-cobalt.svg");

const W = 1200;
const H = 630;
const LOGO = { left: 84, top: 32, width: 182 };
const SCENE_TOP = 54; // clear band above the scene for the logo
const sceneH = H - SCENE_TOP;
const sceneW = Math.round((sceneH * 16) / 9);
const side = (W - sceneW) / 2;

const logoPng = await sharp(logo, { density: 300 })
  .resize({ width: LOGO.width })
  .png()
  .toBuffer();

for (const slug of readdirSync(workDir)) {
  const src = path.join(workDir, slug, "main-desktop.webp");
  const scene = await sharp(src)
    .resize(sceneW, sceneH)
    .removeAlpha()
    .png()
    .toBuffer();
  const out = path.join(workDir, slug, "og.jpg");
  const filled = await sharp(scene)
    .extend({
      top: SCENE_TOP,
      left: Math.floor(side),
      right: Math.ceil(side),
      extendWith: "copy",
    })
    .png()
    .toBuffer();
  const info = await sharp(filled)
    .composite([{ input: logoPng, left: LOGO.left, top: LOGO.top }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(out);
  console.log(`${slug}: ${info.width}×${info.height}, ${info.size} bytes`);
}
