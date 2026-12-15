# Phase 04 — Homepage

[← Overview](00-overview.md)

**Goal:** `/` matches Homepage / Desktop D (`10287:1773`) and Homepage / Phone (`10320:847`).
**Out:** the form internals (Phase 05 — use a placeholder slot here).

## Requirements

- Sections in Figma order: hero ("A website as good as the work behind it." + subtitle), work (alternating scene rows, each card's label, line and Marker "how leads arrive" line exactly as designed; Landon label "Self-initiated, fictional studio"; Om "With Octoreal, as white-label partner"; Octoreal "Partner agency"), services, process / weekly note, about with halftone texture, contact section (heading, intro, form, "What happens next" 3 steps; phone order heading → intro → form → steps), footer.
- Work rows link to their case studies. Long phone page is intentional: no carousels.
- Text copied verbatim from Figma (extract with a script into `src/content/home.ts`).

## Tasks

- [x] Extract homepage copy into `src/content/home.ts` (typed).
- [x] `src/components/home/{hero,work-row,services,process,about,contact-section}.tsx`; shared `device-scene.tsx` in `src/components/site/`.
- [x] Compose `src/app/page.tsx`.
- [x] Test `tests/home.test.tsx`: three work rows render, in order Landon → Om → Octoreal, each linking to its slug.
- [x] Previews at 1440/390 vs Figma; fix differences over ~4 px.
- [x] Commit: `feat: homepage`.

## Depends on

02, 03.

## Acceptance

Test passes; previews reviewed section by section.
