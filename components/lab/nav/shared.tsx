"use client";

// LAB ONLY: shared pieces for navbar directions A and B (and the footers' glyphs).
import { projects } from "@/content/projects";
import type { ServiceSlug } from "@/content/types";

/* ---------- drawn glyphs (2px stroke, currentColor) ---------- */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
export function Chevron({ className }: { className?: string }) {
  return (
    <svg className={className} width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M1 3.5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
export function Tick({ className }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M2 7.5l3.2 3L12 3.5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
export function External({ className }: { className?: string }) {
  return (
    <svg className={className} width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M2 8l6-6M3 2h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
export function UpArrow({ className }: { className?: string }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M6 11V1M2 5l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

/* ---------- content for the Services menus ---------- */
// One line per service for small menus. Working copy, shortened from each service's promise in content/services.ts.
export const serviceLine: Record<ServiceSlug, string> = {
  "digital-marketing": "Ads built to bring messages, not just reach.",
  "video-editing": "Raw phone clips in, finished reels out.",
  "content-writing": "Hooks, scripts, captions and ad copy.",
  "social-media": "A month of content, planned and posted.",
  "graphic-design": "Posts, ad creatives, menus and offers.",
};

// Her real piece shown for each service: looked up by title in content/projects.ts, never invented.
const pieceTitle: Record<ServiceSlug, string> = {
  "digital-marketing": "Online Quran Academy",
  "video-editing": "Dream Home",
  "content-writing": "3 Mistakes Before Buying a Home",
  "social-media": "Make Time for the Quran",
  "graphic-design": "Brew Haven Cafe",
};
export type Piece = { src: string; caption: string; whole: boolean };
const allMedia = projects.flatMap((p) => p.media);
export const servicePiece = Object.fromEntries(
  (Object.keys(pieceTitle) as ServiceSlug[]).map((slug) => {
    const m = allMedia.find((x) => x.title === pieceTitle[slug]);
    const src = !m ? "" : m.kind === "video" ? (m.poster ?? "") : m.kind === "image" ? m.src : m.slides[0];
    const note = m?.note?.split(",")[0].toLowerCase() ?? "";
    return [slug, { src, caption: `${m?.title ?? ""}, ${note}`, whole: m?.format !== "9:16" }];
  }),
) as Record<ServiceSlug, Piece>;

export const pages = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// The moving piece for each service (a reel where she has one; Graphic design is a still design).
const reelTitle: Record<ServiceSlug, string> = { ...pieceTitle };
export type Reel = { video?: string; poster: string; whole: boolean; title: string };
export const serviceReel = Object.fromEntries(
  (Object.keys(reelTitle) as ServiceSlug[]).map((slug) => {
    const m = allMedia.find((x) => x.title === reelTitle[slug]);
    const reel: Reel =
      m?.kind === "video"
        ? { video: m.src, poster: m.poster ?? "", whole: m.format !== "9:16", title: m.title }
        : { poster: servicePiece[slug].src, whole: true, title: m?.title ?? "" };
    return [slug, reel];
  }),
) as Record<ServiceSlug, Reel>;
