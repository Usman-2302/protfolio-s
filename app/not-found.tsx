import type { Metadata } from "next";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer/footer";
import { NotFoundPage } from "@/components/pages/system/not-found";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

// 404, "Missing clip" (chosen 2026-12-19 when the owner left the remaining picks to us).
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <NotFoundPage />
      </main>
      <Footer />
    </>
  );
}
