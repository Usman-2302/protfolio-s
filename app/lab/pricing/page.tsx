import type { Metadata } from "next";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { PricingA } from "@/components/lab/pages/pricing/a/pricing-a";

export const metadata: Metadata = { title: "Pricing (lab)", robots: { index: false } };

// LAB ONLY: the Pricing page, direction A "The table", picked by the owner 2026-12-19 (B "Your month" is in git history).
export default function LabPricing() {
  return (
    <>
      <NavB />
      <main>
        <PricingA />
      </main>
      <FooterA />
    </>
  );
}
