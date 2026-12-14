import { landon } from "./landon-co";
import { om } from "./om-jewellers";
import { octoreal } from "./octoreal";
import type { CaseStudy } from "./types";

/** In "next project" order: Landon → Om → Octoreal → back to Landon. */
export const caseStudies: CaseStudy[] = [landon, om, octoreal];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function nextCaseStudy(slug: CaseStudy["slug"]): CaseStudy {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}

export type { CaseStudy } from "./types";
