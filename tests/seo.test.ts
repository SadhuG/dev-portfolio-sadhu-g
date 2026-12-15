import { existsSync } from "node:fs";
import path from "node:path";
import { GET } from "@/app/llms.txt/route";
import { caseStudies } from "@/content/case-studies";
import { socials } from "@/content/site";
import {
  caseStudyJsonLd,
  caseStudyOgImage,
  homeJsonLd,
  pageMeta,
  serializeJsonLd,
} from "@/lib/seo";

type Node = Record<string, unknown> & { "@type": string };
const graph = (d: { "@graph": object[] }) => d["@graph"] as Node[];
const find = (d: { "@graph": object[] }, type: string) =>
  graph(d).find((n) => n["@type"] === type)!;

describe("structured data", () => {
  it("home describes the site, Sudhansh and the three services", () => {
    const d = homeJsonLd();
    expect(graph(d).map((n) => n["@type"])).toEqual([
      "WebSite",
      "Person",
      "Organization",
    ]);
    const person = find(d, "Person");
    expect(person.name).toBe("Sudhansh Singh");
    expect(person.sameAs).toEqual(socials.map((s) => s.href));
    expect(find(d, "Organization").makesOffer).toHaveLength(3);
  });

  it.each(caseStudies)(
    "$slug has a work entry, breadcrumb and creator",
    (c) => {
      const d = caseStudyJsonLd(c);
      const work = find(d, "CreativeWork");
      expect(work.url).toBe(`https://www.sadhug.in/work/${c.slug}`);
      expect(work.creator).toEqual({ "@id": find(d, "Person")["@id"] });
      expect(find(d, "BreadcrumbList").itemListElement).toHaveLength(2);
    },
  );

  it("can't break out of its script tag", () => {
    expect(serializeJsonLd({ x: "</script><b>" })).not.toContain("<");
  });
});

describe("share images", () => {
  it.each(caseStudies)("$slug has a 1200×630 JPG card on disk", (c) => {
    const og = caseStudyOgImage(c);
    expect(og.url).toMatch(/\.jpg$/);
    expect(existsSync(path.join(process.cwd(), "public", og.url))).toBe(true);
  });

  it("pages without their own image keep the site card", () => {
    const meta = pageMeta("/contact");
    expect(meta.openGraph?.images).toEqual([
      expect.objectContaining({ url: "/opengraph-image.png" }),
    ]);
  });
});

describe("llms.txt", () => {
  it("lists every case study and the contact page", async () => {
    const text = await GET().text();
    expect(text.startsWith("# SadhuG\n")).toBe(true);
    for (const c of caseStudies) expect(text).toContain(`/work/${c.slug}`);
    expect(text).toContain("/contact");
  });
});
