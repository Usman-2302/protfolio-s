import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer/footer";
import { WorkPage } from "@/components/pages/work/work";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Work", "Reels, Meta ads and designs Samra Arshad made for real businesses, as cases you can filter by service.", "/work");

// The Work index, "Case strips" (owner's pick, 2026-12-19).
export default function Work() {
  return (
    <>
      <Navbar />
      <main>
        <WorkPage />
      </main>
      <Footer />
    </>
  );
}
