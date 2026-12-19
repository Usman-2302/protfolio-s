import type { Metadata } from "next";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { AboutA } from "@/components/lab/pages/about/a/about-a";

export const metadata: Metadata = { title: "About (lab)", robots: { index: false } };

// LAB ONLY: the About page, direction A "The sentence", picked by the owner 2026-12-19 (B "The letter" is in git history).
export default function LabAbout() {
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
