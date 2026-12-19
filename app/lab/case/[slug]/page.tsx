import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { CaseA } from "@/components/lab/pages/case/a/case-a";

// LAB ONLY: the case page, direction A "Chapters", picked by the owner 2026-12-19 (B "The edit" is in git history).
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
  return <CaseA slug={slug} />;
}

export default function LabCase({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <>
      <NavB />
      <main>
        <Suspense>
          <Case params={params} />
        </Suspense>
      </main>
      <FooterA />
    </>
  );
}
