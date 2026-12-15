import type { Metadata } from "next";
import { JsonLd } from "@/components/site/json-ld";
import { caseStudyJsonLd, caseStudyOgImage, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/case-study/case-study-page";
import { caseStudies, getCaseStudy } from "@/content/case-studies";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return {
    title: `${study.name} case study`,
    description: study.metaDescription,
    ...pageMeta(`/work/${study.slug}`, [caseStudyOgImage(study)]),
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  return (
    <>
      <JsonLd data={caseStudyJsonLd(study)} />
      <CaseStudyPage study={study} />
    </>
  );
}
