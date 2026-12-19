import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer/footer";
import { ServicePage } from "@/components/pages/services/service";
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
export default function Page({ params }: Params) {
  return (
    <>
      <Navbar />
      <main>
        <Suspense>
          <Service params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function Service({ params }: Params) {
  const { slug } = await params;
  const svc = services.find((s) => s.slug === slug);
  if (!svc) notFound();
  return <ServicePage key={svc.slug} slug={svc.slug} />;
}
