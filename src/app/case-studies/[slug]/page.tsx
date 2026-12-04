import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/case/CaseStudyView";
import { caseStudies, getCaseStudy } from "@/content/case-studies";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return {
    title: c.metaTitle,
    description: c.lede,
    alternates: { canonical: `/case-studies/${c.slug}/` },
    openGraph: { title: c.metaTitle, description: c.lede, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  return <CaseStudyView c={c} />;
}
