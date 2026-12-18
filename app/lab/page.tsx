import { Suspense } from "react";
import type { Metadata } from "next";
import { LabShell } from "@/components/lab/lab-shell";

export const metadata: Metadata = { title: "Lab", robots: { index: false } };

// LAB ONLY: Home assembled from the owner's picks, for Samra's review.
export default function Lab() {
  return (
    <Suspense>
      <LabShell />
    </Suspense>
  );
}
