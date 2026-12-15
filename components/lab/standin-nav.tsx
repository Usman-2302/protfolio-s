import Link from "next/link";
import { Mark } from "@/components/mark";
import { site } from "@/content/site";

/** LAB STAND-IN ONLY. The real navbar comes from its own Round (research/lab/NAVBAR-FOOTER.md). */
export function StandinNav({ dark = false }: { dark?: boolean }) {
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between px-6 md:px-10 ${
        dark ? "text-paper" : "text-ink"
      }`}
    >
      <Link href="/" className="flex items-center gap-3" aria-label={site.name}>
        <Mark className="h-7 w-auto" />
        <span className="font-display text-[22px] font-bold tracking-[-0.01em]">{site.name}</span>
      </Link>
      <span className="font-mono text-meta opacity-60">navbar: stand-in</span>
    </header>
  );
}
