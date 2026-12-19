import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer/footer";
import { ServicesOverview } from "@/components/pages/services/overview";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Services", "Meta ads, reel editing, content writing, social media management and graphic design: what each includes, the tools and the price.", "/services");

// The Services overview, "The index" (owner's pick, 2026-12-19).
export default function Services() {
  return (
    <>
      <Navbar />
      <main>
        <ServicesOverview />
      </main>
      <Footer />
    </>
  );
}
