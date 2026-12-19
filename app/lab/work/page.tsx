import { Suspense } from "react";
import type { Metadata } from "next";
import { PageLab } from "@/components/lab/page-lab";
import { WorkA } from "@/components/lab/pages/work/a/work-a";
import { WorkB } from "@/components/lab/pages/work/b/work-b";

export const metadata: Metadata = { title: "Work (lab)", robots: { index: false } };

// LAB ONLY: the Work index, two directions for the owner's pick.
export default function LabWork() {
  return (
    <Suspense>
      <PageLab label="Work" a={{ name: "Case strips", page: <WorkA /> }} b={{ name: "Contact sheet", page: <WorkB /> }} />
    </Suspense>
  );
}
