import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { WorkA } from "@/components/lab/pages/work/a/work-a";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Work", "Reels, Meta ads and designs Samra Arshad made for real businesses, as cases you can filter by service.", "/work");

// The Work index, "Case strips" (owner's pick, 2026-12-19).
export default function Work() {
  return (
    <>
      <NavB />
      <main>
        <WorkA />
      </main>
      <FooterA />
    </>
  );
}
