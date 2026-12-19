import type { Metadata } from "next";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { WorkA } from "@/components/lab/pages/work/a/work-a";

export const metadata: Metadata = { title: "Work (lab)", robots: { index: false } };

// LAB ONLY: the Work index, "Case strips", picked by the owner 2026-12-19 (the switcher and direction B are gone;
// B lives in git history).
export default function LabWork() {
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
