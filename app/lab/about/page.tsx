import { Suspense } from "react";
import type { Metadata } from "next";
import { PageLab } from "@/components/lab/page-lab";
import { AboutA } from "@/components/lab/pages/about/a/about-a";
import { AboutB } from "@/components/lab/pages/about/b/about-b";

export const metadata: Metadata = { title: "About (lab)", robots: { index: false } };

// LAB ONLY: About, two directions for the owner's pick.
export default function LabAbout() {
  return (
    <Suspense>
      <PageLab label="About" a={{ name: "The sentence", page: <AboutA /> }} b={{ name: "The letter", page: <AboutB /> }} />
    </Suspense>
  );
}
