import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { ServicesOverviewA } from "@/components/lab/pages/services/a/overview-a";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Services", "Meta ads, reel editing, content writing, social media management and graphic design: what each includes, the tools and the price.", "/services");

// The Services overview, "The index" (owner's pick, 2026-12-19).
export default function Services() {
  return (
    <>
      <NavB />
      <main>
        <ServicesOverviewA />
      </main>
      <FooterA />
    </>
  );
}
