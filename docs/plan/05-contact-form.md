# Phase 05 — Contact form and /contact

[← Overview](00-overview.md)

**Goal:** a working form (Formspree) in its designed states on `/contact` and in the homepage section.
**Out:** other pages.

## Requirements (spec "Contact form" section)

- Fields, labels and chip options exactly as Figma. Nothing preselected. Submit row = "Send it over" only (full width on phone).
- Required: all but Phone; one choice for "Which fits you best?"; ≥ 1 for "What can I help with?".
- Honeypot `_gotcha`. Endpoint `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID}`; `.env.example` documents the variable.
- Sent: steps first, then "What you sent" summary card (white card); cobalt "Done" tick as designed. Homepage swaps in place to the same Sent content.
- Failure: inline message with `hello@sadhug.in` as fallback (draft wording → `copy-review.md`).
- `/contact` "Start a project" → smooth scroll to `#contact-form` and play the ring (frames `10304:7442`/`10322:2237`); respects `prefers-reduced-motion`.

## Tasks

- [ ] `src/lib/contact/schema.ts`: `validateEnquiry(values: EnquiryInput): { ok: true } | { ok: false; errors: Partial<Record<keyof EnquiryInput, string>> }`. Tests: empty form → errors for name, email, studio, fit, services, message, none for phone; bad email → email error; "I don't know yet" alone satisfies services.
- [ ] `src/lib/contact/send.ts`: `sendEnquiry(values: EnquiryInput, fetchImpl = fetch): Promise<{ ok: true } | { ok: false; reason: 'network' | 'rejected' | 'not-configured' }>`; POST JSON with `Accept: application/json`. Tests with a fake fetch: 200 → ok; 422 → rejected; throw → network; missing id → not-configured.
- [ ] `src/components/contact/{contact-form,choice-chips,sent-summary,next-steps}.tsx`; `ringForm()` exported for Phase 03's link.
- [ ] Test `tests/contact/form.test.tsx`: submitting empty shows errors and doesn't call send; valid submit shows Sent with the entered name; double-click sends once (button disabled while sending).
- [ ] `src/app/contact/page.tsx`; replace the homepage placeholder.
- [ ] Previews: empty, filled, clicked, sent — desktop and phone vs Figma.
- [ ] Commit: `feat: contact form with Formspree`.

## Depends on

03, 04.

## Acceptance

Unit tests pass; one real submission reaches the user's inbox once they've supplied the form id.
