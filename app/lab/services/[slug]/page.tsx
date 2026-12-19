import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageLab } from "@/components/lab/page-lab";
import { ServiceA } from "@/components/lab/pages/services/a/service-a";
import { ServiceB } from "@/components/lab/pages/services/b/service-b";
import { services } from "@/content/services";

export const metadata: Metadata = { title: "Service (lab)", robots: { index: false } };
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

type Params = { params: Promise<{ slug: string }> };

// LAB ONLY: one service page, two directions for the owner's pick. The params are read inside Suspense.
export default function LabService({ params }: Params) {
  return (
    <Suspense>
      <Service params={params} />
    </Suspense>
  );
}

async function Service({ params }: Params) {
  const { slug } = await params;
  const svc = services.find((s) => s.slug === slug);
  if (!svc) notFound();
  return <PageLab label={svc.name} a={{ name: "The spec", page: <ServiceA slug={svc.slug} /> }} b={{ name: "The timeline", page: <ServiceB slug={svc.slug} /> }} />;
}
