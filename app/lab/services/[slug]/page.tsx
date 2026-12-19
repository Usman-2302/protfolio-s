import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { ServiceA } from "@/components/lab/pages/services/a/service-a";
import { services } from "@/content/services";

export const metadata: Metadata = { title: "Service (lab)", robots: { index: false } };
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

type Params = { params: Promise<{ slug: string }> };

// LAB ONLY: one service page, "The spec", picked by the owner 2026-12-19. The params are read inside Suspense.
export default function LabService({ params }: Params) {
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
