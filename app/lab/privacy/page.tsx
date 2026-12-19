import { Suspense } from "react";
import type { Metadata } from "next";
import { PageLab } from "@/components/lab/page-lab";
import { Privacy } from "@/components/lab/pages/system/privacy";

export const metadata: Metadata = { title: "Privacy (lab)", robots: { index: false } };

// LAB ONLY: Privacy is one short document, so there is a single direction (both tabs show it).
export default function LabPrivacy() {
  return (
    <Suspense>
      <PageLab label="Privacy" a={{ name: "Document", page: <Privacy /> }} b={{ name: "Document", page: <Privacy /> }} />
    </Suspense>
  );
}
