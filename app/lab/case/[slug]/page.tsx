import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { PageLab } from "@/components/lab/page-lab";
import { CaseA } from "@/components/lab/pages/case/a/case-a";
import { CaseB } from "@/components/lab/pages/case/b/case-b";

// LAB ONLY: the case page, two directions for the owner's pick, for each of the six cases.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: `${p?.title ?? "Case"} (lab)`, robots: { index: false } };
}

async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!projects.some((p) => p.slug === slug)) notFound();
  return <PageLab label="Case page" a={{ name: "Chapters", page: <CaseA slug={slug} /> }} b={{ name: "The edit", page: <CaseB slug={slug} /> }} />;
}

export default function LabCase({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense>
      <Case params={params} />
    </Suspense>
  );
}
