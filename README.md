# sadhug.in

The website of Sudhansh Singh (SadhuG): websites, landing pages and custom tools for studios and agencies. Built from the Figma file "SadhuG: Dev Portfolio" (Design page).

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · shadcn (restyled) · Formspree for the contact form · Vercel Analytics (cookieless).

## Run it

Needs Node 22+ and pnpm 12 (`corepack enable` sets pnpm up from `package.json`). npm and yarn installs are refused on purpose.

```sh
pnpm install
cp .env.example .env.local   # then fill in the Formspree values
pnpm dev                     # http://localhost:3000
```

| Command                     | What it does                                                               |
| --------------------------- | -------------------------------------------------------------------------- |
| `pnpm dev`                  | Local site with live reload                                                |
| `pnpm build` / `pnpm start` | Production build, then serve it                                            |
| `pnpm lint`                 | ESLint                                                                     |
| `pnpm format`               | Prettier, with Tailwind class sorting                                      |
| `pnpm test`                 | Unit and component tests (Vitest)                                          |
| `pnpm test:e2e`             | Browser tests on the production build (Playwright; run `pnpm build` first) |

## Contact form

Enquiries go to Formspree. The form is defined in `formspree.json` (form key `contact`, field rules, email notification) and deployed with the Formspree CLI:

```sh
npx @formspree/cli deploy -k <deploy key>   # never commit the key
```

The site needs these public values, in `.env.local` locally and in the Vercel project settings for production:

| Variable                           | Value                        |
| ---------------------------------- | ---------------------------- |
| `NEXT_PUBLIC_FORMSPREE_PROJECT_ID` | The Formspree CLI project id |
| `NEXT_PUBLIC_FORMSPREE_FORM_KEY`   | `contact`                    |

Without them the form still works as a page, but sending shows the email fallback instead.

`FORMSPREE_NOTIFY_EMAIL` (in `.env`, read only by `formspree deploy`) is where enquiry emails go.

## Where things live

| Path               | Contents                                                                                                           |
| ------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `src/content/`     | All copy, word for word from Figma: home, contact, legal, one file per case study                                  |
| `src/components/`  | `site/` shell (top bar, phone menu, footer), `home/`, `contact/`, `case-study/`, `legal/`, `ui/` (restyled shadcn) |
| `src/lib/contact/` | Form validation and the one module that sends enquiries (swap it to change provider)                               |
| `public/images/`   | Figma exports at 2×, a `-desktop` and a `-phone` crop of each                                                      |
| `docs/plan/`       | The build plan, phase by phase, and the copy review                                                                |
