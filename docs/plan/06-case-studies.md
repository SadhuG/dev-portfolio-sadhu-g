# Phase 06 — Case studies

[← Overview](00-overview.md)

**Goal:** one template renders Landon & Co, Om Jewellers and Octoreal matching their desktop and phone frames.

## Requirements

- Header shows Industry (not Year); label is plain mono, no dot or pill.
- "What I did" listed per deliverable; Outcome rows: Delivered, For the studio/business, For visitors — no numbers.
- Ending: G ("Running a studio like X?" + services tagged "Used in this project" + Start a project) → C (next-project scene) → footer. Next loops Landon → Om → Octoreal → Landon.
- No credits section. Landon is marked fictional; its invented quote never appears as real. Mock CRM data shown as designed.
- Static generation via `generateStaticParams`; unknown slug → 404.

## Tasks

- [x] `src/content/case-studies/{landon,om-jewellers,octoreal}.ts` (copy extracted from frames) + `index.ts` with `caseStudies`, `getCaseStudy(slug)`, `nextCaseStudy(slug)`.
- [x] Tests `tests/case-studies.test.ts`: `nextCaseStudy` loops through all three and back; every slug is unique and matches the Sitemap; `getCaseStudy('nope')` is undefined.
- [x] `src/components/case-study/{header,deliverables,outcome,ending,next-project}.tsx`; route `src/app/work/[slug]/page.tsx` with `generateMetadata`.
- [x] Playwright: each slug returns 200; `/nope` returns 404.
- [x] Previews for all three at 1440/390.
- [x] Commit: `feat: case studies`.

## Depends on

02, 03 (and 05's form is not needed).

## Acceptance

Tests pass; previews match.
