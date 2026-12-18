// LAB ONLY. Pricing data helpers shared by versions A and B.
// The packages are MOCK (content/mock.ts, every entry `mock: true`, BRIEF.md D10). Nothing here adds a price,
// a package or an inclusion: it only reads what the data holds.
import { packages, pricingNote } from "@/content/mock";
import { site } from "@/content/site";

export type Pkg = (typeof packages)[number];
export { packages, pricingNote };

/** WhatsApp, prefilled with the package the visitor is asking about (one tap, GOAL exp. 10). */
export const askHref = (name: string) =>
  `https://wa.me/${site.whatsapp.number.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi Samra, I saw your portfolio and I'd like to ask about the ${name} package.`)}`;

/** Splits "8 posts" / "4 reels" into counts; everything else stays a written inclusion. */
export function split(p: Pkg) {
  const counts: Record<"posts" | "reels", number | null> = { posts: null, reels: null };
  const rest: string[] = [];
  for (const line of p.includes) {
    const m = /^(\d+)\s+(posts|reels)$/i.exec(line);
    if (m) counts[m[2].toLowerCase() as "posts" | "reels"] = Number(m[1]);
    else rest.push(line);
  }
  return { counts, rest };
}

/** A tick drawn from the mark's geometry: its long arm runs at the brand angle (29.36° from vertical). */
export function Tick({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 14 14" aria-hidden>
      <path d="M2.5 8 5.5 11 10.3 2.5" />
    </svg>
  );
}
