import { Suspense } from "react";
import type { Metadata } from "next";
import { PageLab } from "@/components/lab/page-lab";
import { PricingA } from "@/components/lab/pages/pricing/a/pricing-a";
import { PricingB } from "@/components/lab/pages/pricing/b/pricing-b";

export const metadata: Metadata = { title: "Pricing (lab)", robots: { index: false } };

// LAB ONLY: the Pricing page, two directions for the owner's pick.
export default function LabPricing() {
  return (
    <Suspense>
      <PageLab label="Pricing" a={{ name: "The table", page: <PricingA /> }} b={{ name: "Your month", page: <PricingB /> }} />
    </Suspense>
  );
}
