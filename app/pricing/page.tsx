import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer/footer";
import { PricingPage } from "@/components/pages/pricing/pricing";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Pricing", "Monthly packages for reels, posts and Meta ads, compared line by line, plus single pieces priced one by one.", "/pricing");

// The Pricing page, "The table" (owner's pick, 2026-12-19).
export default function Pricing() {
  return (
    <>
      <Navbar />
      <main>
        <PricingPage />
      </main>
      <Footer />
    </>
  );
}
