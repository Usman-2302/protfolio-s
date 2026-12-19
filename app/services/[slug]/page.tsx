import { notFound, redirect } from "next/navigation";
import { services } from "@/content/services";

export function generateStaticParams() {
  return services.map((x) => ({ slug: x.slug }));
}

// Until the real pages are built, a service opens its lab page, the owner's pick (2026-12-19).
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!services.some((v) => v.slug === slug)) notFound();
  redirect(`/lab/services/${slug}`);
}
