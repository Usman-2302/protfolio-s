import { Suspense } from "react";
import type { Metadata } from "next";
import { LabShell } from "@/components/lab/lab-shell";

export const metadata: Metadata = { title: "Lab", robots: { index: false } };

// LAB ONLY: hero, navbar and footer directions, switchable from the bar at bottom left.
export default function Lab() {
  return (
    <Suspense>
      <LabShell />
    </Suspense>
  );
}
