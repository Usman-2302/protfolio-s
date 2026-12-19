import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { AboutA } from "@/components/lab/pages/about/a/about-a";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About", "Samra Arshad edits the reels, writes the words and runs the Meta ads that turn attention into messages for businesses worldwide.", "/about");

// The About page, "The sentence" (owner's pick, 2026-12-19).
export default function About() {
  return (
    <>
      <NavB />
      <main>
        <AboutA />
      </main>
      <FooterA />
    </>
  );
}
