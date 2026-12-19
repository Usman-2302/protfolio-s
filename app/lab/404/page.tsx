import { Suspense } from "react";
import type { Metadata } from "next";
import { PageLab } from "@/components/lab/page-lab";
import { NotFoundA } from "@/components/lab/pages/system/not-found-a";
import { NotFoundB } from "@/components/lab/pages/system/not-found-b";

export const metadata: Metadata = { title: "Not found (lab)", robots: { index: false } };

// LAB ONLY: the 404 page, two directions for the owner's pick. The picked one becomes app/not-found.tsx.
export default function Lab404() {
  return (
    <Suspense>
      <PageLab label="404" a={{ name: "Split mark", page: <NotFoundA /> }} b={{ name: "Missing clip", page: <NotFoundB /> }} />
    </Suspense>
  );
}
