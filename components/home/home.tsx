// Home, assembled from the owner's picks (2026-12-19). Every piece has a verdict, so the A/B switcher
// is gone (it lives in git history for later rounds). Order follows EXPERIENCE.md; the closing call to action is
// the footer's end card.
// Picks: navbar B "Index", hero A "Program monitor" (with Selected work), services A, results A, process A,
// pricing A, testimonials A, tools B, footer A "End card".
import { ProgramMonitor } from "@/components/home/program/program";
import { HomeServices } from "@/components/home/services/services";
import { HomeResults } from "@/components/home/results/results";
import { HomeProcess } from "@/components/home/process/process";
import { HomePricing } from "@/components/home/pricing/pricing";
import { HomeQuotes } from "@/components/home/quotes/quotes";
import { HomeTools } from "@/components/home/tools/tools";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer/footer";

export function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <ProgramMonitor />
        <HomeServices />
        <HomeResults />
        <HomeProcess />
        <HomePricing />
        <HomeQuotes />
        <HomeTools />
      </main>
      <Footer />
    </>
  );
}
