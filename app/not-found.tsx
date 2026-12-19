import type { Metadata } from "next";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { NotFoundB } from "@/components/lab/pages/system/not-found-b";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

// 404, "Missing clip" (chosen 2026-12-19 when the owner left the remaining picks to us).
export default function NotFound() {
  return (
    <>
      <NavB />
      <main>
        <NotFoundB />
      </main>
      <FooterA />
    </>
  );
}
