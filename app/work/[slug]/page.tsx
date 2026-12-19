import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { CaseA } from "@/components/lab/pages/case/a/case-a";
import { pageMeta } from "@/lib/seo";

// The case page, "Chapters" (owner's pick, 2026-12-19).
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta(p.client.startsWith(p.title) ? p.client : `${p.title} for ${p.client}`, p.summary, `/work/${p.slug}`);
}

async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!projects.some((p) => p.slug === slug)) notFound();
  return <CaseA slug={slug} />;
}

export default function CasePage({ params }: { params: Promise<{ slug: string }> }) {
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
