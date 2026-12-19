import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { projects } from "@/content/projects";

// Until the real case page is rewritten from the lab pick, a case link lands on the lab case (owner's pick, 2026-12-19).
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.title ?? "Work", robots: { index: false } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!projects.some((p) => p.slug === slug)) notFound();
  redirect(`/lab/case/${slug}`);
}
