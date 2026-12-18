// LAB ONLY. Tools helpers shared by versions A and B.
import type { CSSProperties } from "react";
import type { ServiceSlug } from "@/content/types";
import type { Tool } from "@/content/tools";
import s from "./shared.module.css";

export const short: Record<ServiceSlug, string> = {
  "digital-marketing": "Meta ads",
  "video-editing": "Video",
  "content-writing": "Writing",
  "social-media": "Social",
  "graphic-design": "Design",
};

/** The tool's real mark (simple-icons, one colour, drawn in the current text colour through a mask).
    Where no official mark is available (CapCut), its name is set in type instead: never a drawn stand-in. */
export function Logo({ tool, className }: { tool: Tool; className?: string }) {
  if (!tool.logo) return <span className={`${s.word} ${className ?? ""}`} aria-hidden>{tool.name}</span>;
  return <span className={`${s.logo} ${className ?? ""}`} style={{ "--src": `url(${tool.logo})` } as CSSProperties} aria-hidden />;
}
