# Phase 07 — Legal pages and 404

[← Overview](00-overview.md)

**Goal:** `/privacy`, `/how-i-work`, `/terms` on the shared legal layout, and the 404 page.

## Requirements

- Copy verbatim from Figma frames (it encodes the user's decided terms; see memory "legal terms"). Privacy's "Who handles it for me" names Formspree; draft that sentence and add it to `copy-review.md`.
- Don't call /how-i-work non-binding; no "Not final legal wording" note.
- Every page fills at least one 1440×900 screen in the designed way.
- 404 shows "404" and the halftone art (with cobalt and yellow dots).

## Tasks

- [ ] `src/content/legal/{privacy,how-i-work,terms}.ts` as `LegalPage`.
- [ ] `src/components/legal/legal-layout.tsx` (matches `10307:7974`); three routes.
- [ ] `src/app/not-found.tsx`.
- [ ] Playwright: the three routes return 200 and show their h1; a random path shows "404".
- [ ] Previews at 1440/390.
- [ ] Commit: `feat: legal pages and 404`.

## Depends on

02, 03.

## Acceptance

Tests pass; previews match.
