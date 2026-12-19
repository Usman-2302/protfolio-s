import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer/footer";
import { CasePage } from "@/components/pages/case/case";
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
  return <CasePage slug={slug} />;
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <>
      <Navbar />
      <main>
        <Suspense>
          <Case params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
