import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer/footer";
import { AboutPage } from "@/components/pages/about/about";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About", "Samra Arshad edits the reels, writes the words and runs the Meta ads that turn attention into messages for businesses worldwide.", "/about");

// The About page, "The sentence" (owner's pick, 2026-12-19).
export default function About() {
  return (
    <>
      <Navbar />
      <main>
        <AboutPage />
      </main>
      <Footer />
    </>
  );
}
