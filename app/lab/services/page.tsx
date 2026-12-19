import type { Metadata } from "next";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { ServicesOverviewA } from "@/components/lab/pages/services/a/overview-a";

export const metadata: Metadata = { title: "Services (lab)", robots: { index: false } };

// LAB ONLY: the Services overview, "The index", picked by the owner 2026-12-19 (direction B lives in git history).
export default function LabServices() {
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
