import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/content/services";
import { Placeholder } from "@/components/placeholder/placeholder";

export function generateStaticParams() {
  return services.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const x = services.find((v) => v.slug === slug);
  return { title: x?.name ?? "Services", robots: { index: false } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const x = services.find((v) => v.slug === slug);
  if (!x) notFound();
  return <Placeholder title={x.name} line="What is included, the tools, real examples from her work, and the price range." />;
}
