# Phase 01 — Foundation

[← Overview](00-overview.md)

**Goal:** a clean, current Next.js project with the SadhuG tokens and fonts, and test tooling, rendering a blank Vellum page.
**In:** package upgrades, removal of the old site, tokens, fonts, Prettier, Vitest, Playwright, branch.
**Out:** any designed UI.

## Requirements

- Every dependency on its latest version (`pnpm up --latest`); Next 16.x, React 19.x, Tailwind 4.x, ESLint 9/10 flat config via `eslint-config-next`. If the latest TypeScript breaks `next build` or type-checking, pin the newest working major and note why in the commit message.
- Removed: old `src/components/*` (except `ui/`), `src/assets/*`, `public/font/*`, Outfit/Nyght fonts, `next-themes`, `sonner`, `vaul`, any unused deps.
- `next lint` was removed in Next 16: `lint` script becomes `eslint .`.
- Prettier with `prettier-plugin-tailwindcss` last in `plugins`, `tailwindStylesheet: "./src/app/globals.css"`.

## Tasks

- [ ] Create branch `dev-build` from `main`.
- [ ] Upgrade packages; run `pnpm dlx @next/codemod@latest upgrade latest` if it helps; fix breaking changes.
- [ ] Delete old components/assets/fonts; replace `src/app/page.tsx` with an empty `<main>`.
- [ ] Rewrite `globals.css`: `@import "tailwindcss"`, `@theme` tokens from the overview, base `body { background: var(--color-vellum); color: var(--color-ink) }`, shadcn variables mapped onto the tokens (`--background` = vellum, `--primary` = cobalt, `--ring` = cobalt, `--radius` from Figma). Delete the `dark` variant.
- [ ] Read type scale, radii, section paddings and content width from Homepage / Desktop D and phone frames; add them as `@theme` tokens (`--text-display`, `--text-h2` …, `--radius-card`, etc.).
- [ ] `layout.tsx`: Geist + Geist Mono via the `geist` package, `lang="en"`, `color-scheme: light`, theme colour `#F3F5F7`, base metadata (`metadataBase: https://sadhug.in`).
- [ ] Vitest + `@testing-library/react` + jsdom, `tests/smoke.test.tsx` renders `<Home/>` without throwing. Scripts: `test`, `test:e2e`.
- [ ] Playwright with a `webServer` on `pnpm dev`; `e2e/smoke.spec.ts` asserts `/` returns 200 and the body background is `rgb(243, 245, 247)`.
- [ ] Prettier config; run `pnpm format`.
- [ ] Commit: `chore: upgrade to Next 16 and reset to SadhuG foundation`.

## Notes

Files: `package.json`, `pnpm-lock.yaml`, `eslint.config.mjs`, `.prettierrc`, `postcss.config.mjs`, `next.config.ts`, `components.json`, `src/app/{layout,page,globals}`, `vitest.config.ts`, `playwright.config.ts`. Check Next 16 upgrade notes via Context7 before fixing breakages.

## Depends on

Nothing.

## Acceptance

`pnpm build`, `pnpm lint`, `pnpm test`, `pnpm test:e2e` all pass; `pnpm outdated` lists nothing (or only the noted pin).
