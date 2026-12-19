import { Suspense } from "react";
import type { Metadata } from "next";
import { PageLab } from "@/components/lab/page-lab";
import { ServicesOverviewA } from "@/components/lab/pages/services/a/overview-a";
import { ServicesOverviewB } from "@/components/lab/pages/services/b/overview-b";

export const metadata: Metadata = { title: "Services (lab)", robots: { index: false } };

// LAB ONLY: the Services overview, two directions for the owner's pick.
export default function LabServices() {
  return (
    <Suspense>
      <PageLab label="Services" a={{ name: "The index", page: <ServicesOverviewA /> }} b={{ name: "The channel", page: <ServicesOverviewB /> }} />
    </Suspense>
  );
}
