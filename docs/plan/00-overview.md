# sadhug.in dev build — plan overview

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (native, chosen) or superpowers:subagent-driven-development. Load only this file plus the current phase file. Steps use `- [ ]` checkboxes.

**Spec:** [`docs/superpowers/specs/2026-12-14-dev-build-design.md`](../superpowers/specs/2026-12-14-dev-build-design.md) — read it with every phase.

## Project

- **Goal:** rebuild sadhug.in in place so it matches the final Figma designs (Design page `6383:168`) at 1440 and 390, with a working Formspree contact form.
- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · shadcn (restyled) · pnpm · Vitest + Testing Library (logic/components) · Playwright (route smoke + screenshots).
- **Assumptions:** Vercel hosts later (no deploy in this plan); light/Vellum only; content in typed files.

## Cross-cutting decisions

- **Tokens** (in `src/app/globals.css` `@theme`): `--color-vellum #F3F5F7`, `--color-ink #141414`, `--color-graphite #6B6862`, `--color-rule #DDE1E6`, `--color-cobalt #2C4BFF`, `--color-marker #FFC21A`, `--color-marker-shade #D99A00`, `--color-marker-tint #FFDD7A`. Fonts `--font-sans` Geist, `--font-mono` Geist Mono. Type sizes, radii and spacing are read from the Figma frames during Phase 01 and added as tokens there; components never hard-code hex values.
- **Rules:** body background Vellum on every page; white only for cards and inputs. Cobalt = clickable, Marker = pointed-at. Figma text is copied word for word. Copy not in Figma goes in `docs/plan/copy-review.md` for the user.
- **Layout:** desktop layout ≥ 1024 px (`lg:`), phone layout below; phone gutter 20 px, tap targets ≥ 44 px, body ≥ 16 px.
- **Folders:** `src/app/` routes · `src/components/site/` (shell) · `src/components/home/` · `src/components/case-study/` · `src/components/contact/` · `src/components/legal/` · `src/components/ui/` (shadcn) · `src/content/` (typed data) · `src/lib/` (helpers) · `public/images/` (Figma exports) · `tests/` (Vitest), `e2e/` (Playwright).
- **Content model** (`src/content/types.ts`): `CaseStudy { slug; name; label; industry; summary; scene: Scene; deliverables: {title; body}[]; outcome: {delivered; forBusiness; forVisitors}; services: ServiceId[]; images: Img[] }`, `Scene { bg: string; laptop: Img; phone?: Img }`, `Img { src; alt; width; height }`, `LegalPage { slug; title; updated; sections: {heading; body: string[]}[] }`.
- **Routes:** `/`, `/work/landon-co`, `/work/om-jewellers`, `/work/octoreal` (from the Sitemap page; route `src/app/work/[slug]`), `/contact`, `/privacy`, `/how-i-work`, `/terms`, 404.
- **Git:** commit per task on a `dev-build` branch; no attribution lines; plans are tracked.
- **Verification habit:** after each page, save 1440 and 390 screenshots to `.claude/previews/build/` and compare side by side with the Figma frame export.

## Review focus (tests owned by the named phase)

1. Double-clicking "Send it over" must send one enquiry (05).
2. Form id missing or Formspree down: visitor sees the email fallback, never a silent failure (05).
3. Narrow phones (320 px) and long names/emails: no horizontal scroll or clipped text (08).
4. Keyboard and screen-reader use of the phone menu: focus trap, Escape, focus returns (03).
5. Unknown case-study slug: real 404, not a crash (06).

## Phases

| # | Phase | Summary | Status |
|---|---|---|---|
| 01 | [Foundation](01-foundation.md) | Upgrade every package, strip the old site, set tokens, fonts, Prettier, Vitest and Playwright. | done |
| 02 | [Assets](02-assets.md) | Export images, scenes, textures and logos from Figma/brand kit into `public/`. | done |
| 03 | [Site shell](03-site-shell.md) | Top bar, phone menu, footer D, buttons and the shared page frame. | not started |
| 04 | [Homepage](04-homepage.md) | Hero, work rows, services, process, about, contact section. | not started |
| 05 | [Contact form](05-contact-form.md) | Form, validation, Formspree sending, /contact states including Sent and the ring. | not started |
| 06 | [Case studies](06-case-studies.md) | One template, three content files, next-project loop. | not started |
| 07 | [Legal and 404](07-legal-and-404.md) | Legal layout, /privacy, /how-i-work, /terms, not-found page. | not started |
| 08 | [Polish and QA](08-polish-qa.md) | Metadata, OG, sitemap, favicons, a11y/Lighthouse, full visual pass, copy review list. | not started |
