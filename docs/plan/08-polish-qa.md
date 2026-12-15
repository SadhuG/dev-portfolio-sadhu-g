# Phase 08 — Polish and QA

[← Overview](00-overview.md)

**Goal:** ready to deploy once the user says so.

## Requirements

- Per-page `title`/`description`, OG image (`.claude/brand-kit/social/sadhug-link-preview-1200x630.png`), `sitemap.ts`, `robots.ts`, favicons.
- Lighthouse on `/` and `/contact` (mobile): Accessibility and SEO ≥ 95, Performance ≥ 90.
- Keyboard: every interactive element reachable, visible cobalt focus ring.
- Tablet range (768–1023) checked by eye; nothing overflows at 320.
- `docs/plan/copy-review.md` complete: every piece of copy not taken from Figma, for the user to approve.

## Tasks

- [x] Metadata, sitemap, robots, OG.
- [x] Lighthouse runs; fix findings.
- [x] Playwright: no horizontal scroll at 320, 390, 768, 1024, 1440 on every route.
- [x] Final side-by-side preview set; share with the user.
- [x] README rewritten for the new site (how to run, env var).
- [x] Commit: `chore: polish and QA`; update overview statuses.

## Depends on

All earlier phases.

## Acceptance

All tests, build and lint pass; Lighthouse targets met; user has the preview set and copy-review list.
