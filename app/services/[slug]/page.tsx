import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { ServiceA } from "@/components/lab/pages/services/a/service-a";
import { services } from "@/content/services";
import { pageMeta } from "@/lib/seo";

export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const svc = services.find((s) => s.slug === slug);
  if (!svc) return {};
  return pageMeta(svc.name, svc.promise, `/services/${svc.slug}`);
}

// One service page, "The spec" (owner's pick, 2026-12-19). The params are read inside Suspense.
export default function ServicePage({ params }: Params) {
  return (
    <>
      <NavB />
      <main>
        <Suspense>
          <Service params={params} />
        </Suspense>
      </main>
      <FooterA />
    </>
  );
}

async function Service({ params }: Params) {
  const { slug } = await params;
  const svc = services.find((s) => s.slug === slug);
  if (!svc) notFound();
  return <ServiceA key={svc.slug} slug={svc.slug} />;
}
