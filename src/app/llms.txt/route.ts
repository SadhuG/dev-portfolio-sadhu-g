import { caseStudies } from "@/content/case-studies";
import { about, services } from "@/content/home";
import { email, socials } from "@/content/site";
import { siteDescription, siteUrl } from "@/lib/seo";

// /llms.txt (llmstxt.org): a plain-text summary of the site for AI assistants
// and answer engines. Built from the same content files as the pages, so it
// can't drift from them.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# SadhuG",
    "",
    `> SadhuG is the practice of Sudhansh Singh, a web designer and developer based in India. ${siteDescription}`,
    "",
    ...about.paragraphs.flatMap((p) => [p, ""]),
    "## Services",
    "",
    ...services.map((s) => `- ${s.title}: ${s.description}`),
    "",
    "## Work",
    "",
    ...caseStudies.map(
      (c) =>
        `- [${c.name} case study](${siteUrl}/work/${c.slug}): ${c.metaDescription}`,
    ),
    "",
    "## Contact",
    "",
    `- [Start a project](${siteUrl}/contact): a short form about the project.`,
    `- Email: ${email}`,
    ...socials.map((s) => `- ${s.label}: ${s.href}`),
    "",
    "## Optional",
    "",
    `- [How I work](${siteUrl}/how-i-work): proposals, revisions, payments, ownership and fixes.`,
    `- [Privacy policy](${siteUrl}/privacy)`,
    `- [Terms of service](${siteUrl}/terms)`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
