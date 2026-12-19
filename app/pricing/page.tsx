import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { PricingA } from "@/components/lab/pages/pricing/a/pricing-a";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Pricing", "Monthly packages for reels, posts and Meta ads, compared line by line, plus single pieces priced one by one.", "/pricing");

// The Pricing page, "The table" (owner's pick, 2026-12-19).
export default function Pricing() {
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
