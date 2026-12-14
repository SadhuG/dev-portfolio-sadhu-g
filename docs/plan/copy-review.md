# Copy review: words I wrote that aren't in Figma

[← Overview](00-overview.md) · Presentation: [copy-review.html](copy-review.html)

Everything visible on the site comes word for word from the Figma Design page, except the items below. Approve them or send replacements; each lives in one file, listed with it.

## 1. Contact form messages: `src/lib/contact/schema.ts`, `src/content/contact.ts`

Shown under a field when it's missing or wrong, and while sending.

| When | Text |
|---|---|
| Country-code search box (placeholder) | Search country or code |
| Country search finds nothing | No country matches that. |
| Name empty | Please add your name. |
| Email empty | Please add an email I can reply to. |
| Email incomplete | That email doesn’t look complete. Check it for a typo. |
| Phone has letters | Use digits only, for example 98765 43210. |
| Studio or company empty | Please add your studio or company name. |
| “Which fits you best?” unanswered | Please pick the one that fits you best. |
| No service chosen | Pick at least one. “Not sure yet” is fine. |
| Message empty | A line or two about the project helps me reply. |
| Button while sending | Sending… |
| Sending failed | Your message didn’t send. Please try again, or email me at hello@sadhug.in. |

## 2. Search and link-preview text: page files and `src/content/*`

What Google and link previews show (title, then description).

| Page | Title | Description |
|---|---|---|
| Home | SadhuG: websites designed and built by Sudhansh Singh | I design and build websites, landing pages and custom tools for studios, agencies and small businesses, so the right clients find you, trust what they see and get in touch. |
| /contact | Start a project · SadhuG | Tell me about your project. A few details now help me send you a useful first reply. |
| Landon & Co | Landon & Co case study · SadhuG | A logo, brand kit and website for Landon & Co, a fictional architecture and interior studio, designed and built by Sudhansh Singh. |
| Om Jewellers | Om Jewellers case study · SadhuG | A bilingual website and a WhatsApp CRM for Om Jewellers, a family jeweller in Jagdalpur, built with Octoreal as white-label partner. |
| Octoreal | Octoreal case study · SadhuG | A logo, brand kit and website for Octoreal, a design and development agency, designed and built by Sudhansh Singh. |
| /privacy | Privacy policy · SadhuG | What sadhug.in collects, why, who handles it, and how long it is kept. |
| /how-i-work | Terms of business · SadhuG | How Sudhansh Singh (SadhuG) works: proposals, revisions, payments, ownership, fixes, cancellation and liability. |
| /terms | Terms of service · SadhuG | The rules for using sadhug.in. |
| 404 | Page not found · SadhuG | (site default) |

## 3. Image descriptions for screen readers (alt text): `src/content/home.ts`, `src/content/case-studies/*.ts`

Read aloud in place of each picture. 39 in all; the full list is in the HTML page. Examples: “The Landon & Co website open on a laptop.”, “An abstract halftone print in ink, cobalt and one yellow dot.”, “The CRM dashboard with customer and promotion counts, sample data.”

## 4. Labels only screen readers hear: components

Skip to content · Country code: India +91 (the code button; updates with the pick) · Choose a country code · Open menu · Close menu · Menu · Main · Footer · SadhuG, home · Project enquiry · An example weekly update · “: Landon & Co” after each “Read the case study”.

## 5. Decisions to confirm

- **“Open the test link”** in the weekly update card is shown as plain cobalt text, not a link: it's an example note, and there's no real test link to open.
- **Under 360 px wide** (small Android phones) the top-bar “Start a project” button hides; it's still in the menu and the hero. At 320 px the menu, logo and button don't fit on one row.
- **Om Jewellers, desktop**: the browser fits one more word on a line of the Outcome text than Figma does, so that page is 28 px shorter. The words are identical.
