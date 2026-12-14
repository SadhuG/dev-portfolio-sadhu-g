# Phase 03 — Site shell

[← Overview](00-overview.md)

**Goal:** the frame every page shares: top bar, phone menu, footer D, buttons/links.
**Out:** page content.

## Requirements

- **Top bar desktop:** logo, nav, "Start a project" CTA (as Homepage D). **Phone:** `[Menu] [logo] … [Start a project]`, Menu on the left.
- **Phone menu:** full screen, large link rows; "Start a project", email and socials at the bottom; Close sits exactly where Menu was. Focus trapped, Escape closes, body scroll locked, closes on route change.
- **Footer D:** letter sign-off with nav menu. Phone order below the divider: socials, legal links stacked, ©.
- `Button` variants restyled: `primary` (cobalt), `secondary`/`ghost` as Figma; focus ring cobalt, 44 px minimum on phone.
- "Start a project" component: on `/contact` it scrolls to `#contact-form` and triggers the ring (Phase 05 provides `ringForm()`); elsewhere a link to `/contact`.

## Tasks

- [ ] `src/components/ui/button.tsx` restyle (shadcn CVA); test variants render the cobalt class.
- [ ] `src/components/site/logo.tsx`, `top-bar.tsx`, `phone-menu.tsx` (shadcn Sheet/Dialog full-screen), `footer.tsx`, `start-project-link.tsx`, `page-shell.tsx`.
- [ ] Nav items in `src/content/site.ts`: `nav`, `socials`, `legalLinks`, `email`.
- [ ] Tests (`tests/site/phone-menu.test.tsx`): opening shows links; Escape closes and returns focus to the Menu button; Close has the accessible name "Close menu".
- [ ] Wire `page-shell` into `layout.tsx`.
- [ ] Screenshots of shell at 1440/390 and menu open vs Figma `10321:1272`.
- [ ] Commit: `feat: site shell`.

## Depends on

01, 02.

## Acceptance

Tests pass; side-by-side previews match the top bar, menu and footer in the Figma frames.
