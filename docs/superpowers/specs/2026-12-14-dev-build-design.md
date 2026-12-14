# sadhug.in dev build — design

Date: 2026-12-14. Status: approved in conversation.

## Intent

Turn the finished Figma designs for sadhug.in into the real site. The site is
the freelance practice of Sudhansh ("SadhuG"), who designs and builds websites
and internal tools for architecture and interior studios and the agencies that
serve them. Its job is to make a studio that got a cold message or call think
"this person is good" and send an enquiry. The designs are final; this build is
a faithful translation, not a redesign.

## Source of truth

Figma file "SadhuG: Dev Portfolio", page **Design** (`6383:168`):

| Desktop (1440 wide) | Phone (390 wide) |
|---|---|
| Homepage / Desktop D `10287:1773` | Homepage / Phone `10320:847`, Phone menu open `10321:1272` |
| Case study / Landon & Co `10302:7116` | `10322:1313` |
| Case study / Om Jewellers `10307:8323` | `10322:1512` |
| Case study / Octoreal `10308:8530` | `10322:1693` |
| /contact empty `10305:7649`, filled `10304:7333`, Start a project clicked `10304:7442`, Sent `10304:7533` | empty `10322:1991`, filled `10322:2114`, clicked `10322:2237`, Sent `10322:2308` |
| Legal layout `10307:7974`, /privacy `10307:8039`, /how-i-work `10307:8112`, /terms `10307:8187` | `10322:2416`, `10322:2505`, `10322:2602` |
| 404 `10307:8251` | `10322:2679` |

Route slugs come from the **Sitemap** page (`10293:3252`, frame `10293:3253`).
The designs show `sadhug.in/landon`, `/contact`, `/privacy`, `/how-i-work`,
`/terms`. Text in Figma is final copy; use it word for word.

## Goals

- Every designed page and state, at 1440 and 390, matching Figma closely
  (spacing, type, colour, images). Between and beyond those widths the layout
  flexes sensibly (desktop layout from ~1024 up, phone layout below; a tablet
  range that is a reasonable blend, not a separate design).
- Working contact form via Formspree with the designed empty / filled /
  Start-a-project-ring / Sent states.
- All packages on current versions.
- Fast, accessible, good SEO basics (metadata, OG image, sitemap.xml,
  robots.txt, favicons from the brand kit).

## Non-goals

- Dark mode (no dark designs exist). Light/Vellum only.
- A CMS. Content lives in typed files in the repo.
- Deploying. Vercel is assumed host; publishing happens only when the user says.
- Analytics, booking/calendar (explicitly rejected), blog, case-study index page
  (explicitly rejected: cards live on the homepage).

## Anti-goals (would be a failure even if it works)

- Blueprint/drafting motifs, grids, dimension lines (rejected by the user).
- White section backgrounds. Every page is Vellum (`#F3F5F7`) top to bottom;
  white only for cards and inputs.
- Text outside the side margins/rails.
- Default shadcn look leaking through (radii, greys, focus rings) instead of the
  designed one.
- Invented copy, numbers or claims. Claims on project cards must match what the
  screenshots show.
- Blurring/replacing the mock data in Om CRM screens or the Octoreal form
  ("Priya Shah"); show as designed.

## Constraints and fixed decisions

- **Stack:** Next.js (App Router) + React + TypeScript + Tailwind v4 + shadcn,
  pnpm. Upgrade everything to latest (Next 16.x, React 19.x, Tailwind 4.x,
  ESLint, Prettier + `prettier-plugin-tailwindcss` last in `plugins` with
  `tailwindStylesheet` set to the CSS entry). If TypeScript 7 is not yet
  supported by Next's toolchain, use the newest 5.x/6.x that is, and note why.
- **Rebuild in place** in this repo. Remove the old components, assets, Outfit
  and Nyght Serif fonts, next-themes, sonner/vaul if unused.
- **Fonts:** Geist (Regular, Medium) and Geist Mono via the `geist` package or
  `next/font`. The logo is the exported SVG (Bricolage), not live text.
- **Colours:** from the Figma collection "Blueprint A palette" (Light values):
  Ground/Vellum `#F3F5F7`, Ink `#141414`, Graphite `#6B6862`, Rule `#DDE1E6`,
  Cobalt `#2C4BFF`, Marker `#FFC21A` (shade `#D99A00`, tint `#FFDD7A`),
  on-marker Ink, on-cobalt white. Cobalt = clickable; Marker = the one thing
  pointed at; never yellow text on Vellum. Per-project scene background colours
  are per-project constants, not palette tokens. Exception: the cobalt "Done"
  tick on Sent is intended.
- **Brand:** spelled "SadhuG"; email/web lower case (sadhug.in). Logo, mark and
  icon files in `.claude/brand-kit/` (untracked) are copied into the repo.
- **Legal copy:** /privacy, /how-i-work, /terms use the Figma text, which
  encodes the user's decided terms. Privacy's "Who handles it for me" now names
  Formspree.
- **Git:** planning docs tracked; no AI attribution lines in commits/PRs.

## Contact form

- Fields and labels (exact): Your name, Your email, Your phone (Optional), Your
  studio or company, "Which fits you best?" (single choice), "What can I help
  with? (Choose any)" (multi choice chips, including "I don't know yet"),
  About your project. Nothing preselected. Only a "Send it over" button in the
  submit row; no privacy line, reply-time line or email there.
- Sends via Formspree (`@formspree/react` or a plain `fetch` POST). Endpoint id
  from env `NEXT_PUBLIC_FORMSPREE_FORM_ID`. Sending is isolated in one module so
  it can be swapped later.
- Validation (my call, Figma marks only Phone as optional): every field is
  required except Phone; "Which fits you best?" needs one choice and "What can
  I help with?" at least one ("I don't know yet" counts). Inline errors in the
  designed type and colours; a spam honeypot (`_gotcha`).
- Homepage send (my call, not designed): the homepage contact section swaps in
  place to the same Sent content as /contact (steps, then "What you sent"),
  within the homepage section's layout. No redirect.
- On success the page switches to the Sent state (steps first on phone, then the
  "What you sent" summary card). On failure, an inline error with the email
  address as fallback.
- "Start a project" on /contact scrolls to the form and rings it (the "clicked"
  frames). Elsewhere it links to `/contact`.
- Homepage also contains the contact section; it uses the same form component.

## Structure (builder may refine)

- `src/app/` routes: `/`, case studies (slugs per Sitemap), `/contact`,
  `/privacy`, `/how-i-work`, `/terms`, `not-found.tsx`.
- Shared components: top bar (desktop + phone with Menu left of logo, Start a
  project right), full-screen phone menu (close sits where Menu was), footer D
  (letter sign-off + nav; phone order: socials, legal links stacked, ©), device
  scene (site captures staged on laptop/phone over a colour field), work row,
  services, process / weekly note, about with halftone texture, contact section
  with "What happens next" (3 steps), case-study template (header with Industry,
  What I did per deliverable, Outcome rows Delivered / For the studio / For
  visitors, ending G → next-project scene C → footer; next loops Landon → Om →
  Octoreal), legal layout.
- Content: `src/content/` typed objects per case study and per legal page, so
  one template renders all three case studies.
- shadcn primitives (Button, Input, Textarea, Toggle/Checkbox for chips, Sheet
  or Dialog for the phone menu) restyled to the designs.

## Assets

Export from Figma at 2x (WebP/AVIF via `next/image`): device-scene composites
or their layers, case-study images, halftone textures, 404 art. Logo/mark/icon
as SVG from the brand kit. Builder decides whether scenes are flat images or
layered (device frame + screenshot); flat is fine where nothing is interactive.

## Verification

For every page and state, screenshot the built page at 1440 and 390 and compare
side by side with the Figma frame; show the pairs to the user in chat (saved in
`.claude/previews/build/`). Measure key spacings numerically. Also: `pnpm build`
and lint pass, Lighthouse accessibility/SEO pass on home and contact, form
tested against the real Formspree endpoint once the user provides it.

## Approaches considered

1. **Hand-build from Figma, shared components, content in typed files**
   (chosen): responsive, editable, matches the stack the user asked for.
2. Automatic Figma-to-code export: absolute-positioned output that doesn't
   flex between phone and desktop and is hard to maintain. Rejected.
3. A site builder (Framer/Webflow): not the requested stack. Rejected.

## Needed from the user

- A Formspree account and form; the form's id (the part after `/f/` in its
  endpoint). Optionally set the notification email and enable spam filtering.
- Clicking the Sitemap page in Figma once so the relay can read it.

## Copy not in Figma (my call)

Error messages, the send-failure message, page titles and search descriptions,
image alt text and screen-reader labels aren't designed. The builder drafts
them in the site's voice ("I", plain, never blaming the client) and collects
them in one list for the user to review. They are not treated as final until
the user has reviewed them.

## Left to the builder

Component boundaries, file names, animation (subtle, none required by the
designs), image format/pipeline, tablet-range behaviour, how exports are done.
