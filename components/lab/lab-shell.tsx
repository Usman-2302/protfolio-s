// LAB ONLY. Home, assembled from the owner's picks (2026-12-19). Every piece has a verdict, so the A/B switcher
// is gone (it lives in git history for later rounds). Order follows EXPERIENCE.md; the closing call to action is
// the footer's end card.
// Picks: navbar B "Index", hero A "Program monitor" (with Selected work), services A, results A, process A,
// pricing A, testimonials A, tools B, footer A "End card".
import { ProgramMonitor } from "@/components/lab/d1/program";
import { ServicesA } from "@/components/lab/home/services/a";
import { ResultsA } from "@/components/lab/home/results/a";
import { ProcessA } from "@/components/lab/home/process/a";
import { PricingA } from "@/components/lab/home/pricing/a";
import { QuotesA } from "@/components/lab/home/quotes/a";
import { ToolsB } from "@/components/lab/home/tools/b";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";

export function LabShell() {
  return (
    <>
      <NavB />
      <main>
        <ProgramMonitor />
        <ServicesA />
        <ResultsA />
        <ProcessA />
        <PricingA />
        <QuotesA />
        <ToolsB />
      </main>
      <FooterA />
    </>
  );
}
