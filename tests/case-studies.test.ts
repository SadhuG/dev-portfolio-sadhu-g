import {
  caseStudies,
  getCaseStudy,
  nextCaseStudy,
} from "@/content/case-studies";

describe("case studies", () => {
  it("uses the Sitemap slugs, in order", () => {
    expect(caseStudies.map((c) => c.slug)).toEqual([
      "landon-co",
      "om-jewellers",
      "octoreal",
    ]);
  });

  it("loops Landon → Om → Octoreal → Landon", () => {
    expect(nextCaseStudy("landon-co").slug).toBe("om-jewellers");
    expect(nextCaseStudy("om-jewellers").slug).toBe("octoreal");
    expect(nextCaseStudy("octoreal").slug).toBe("landon-co");
  });

  it("returns undefined for an unknown slug", () => {
    expect(getCaseStudy("nope")).toBeUndefined();
  });

  it("each study uses exactly two of the three services", () => {
    for (const c of caseStudies) expect(c.ending.used).toHaveLength(2);
  });
});
