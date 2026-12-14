# Phase 02 — Assets

[← Overview](00-overview.md)

**Goal:** every image the pages need is in `public/images/` at 2x, named predictably, plus brand files.
**In:** exports from the Figma Design page and `.claude/brand-kit/`. **Out:** using them in pages.

## Requirements

- Logo (cobalt S + ink, and white for the cobalt footer if used), mark and favicons copied from `.claude/brand-kit/` (SVG preferred).
- Device scenes: per project, export the scene as one flat 2x PNG per breakpoint where the composition differs (desktop vs phone), unless a scene has text that must stay live — then export only the image layers.
- Case-study images, halftone About texture, 404 halftone art, Octoreal brand-kit visual, Sent/weekly-note visuals if they are images.
- Names: `public/images/<area>/<thing>-<desktop|phone>.png`, e.g. `work/landon-scene-desktop.png`. Converted to WebP is optional; `next/image` handles formats.
- Record each export's pixel size in `src/content/images.ts` as typed `Img` objects (see overview content model) with drafted alt text (added to `copy-review.md`).

## Tasks

- [ ] Ask the user to click the **Sitemap** page in Figma once; read slugs from frame `10293:3253`; write them into the overview's Routes line.
- [ ] List the image-bearing nodes in each Design frame (script: find nodes with IMAGE fills or groups named scene/device).
- [ ] Export with `save_screenshots`/`exportAsync` at scale 2 into `public/images/…`.
- [ ] Copy brand files into `public/brand/` and `src/app/` (favicon.ico, icon.svg, apple-icon.png).
- [ ] Write `src/content/images.ts`; test `tests/images.test.ts`: every `Img.src` file exists in `public/` and `width`/`height` are > 0.
- [ ] Commit: `feat: add design assets`.

## Depends on

01.

## Acceptance

Test passes; image folder reviewed for blurry or cropped exports (open a few at 100%).
