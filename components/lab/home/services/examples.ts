import { hooks } from "@/content/home";
import type { ServiceSlug } from "@/content/types";
import { pick, type Pick } from "./kit";

// LAB ONLY. Real pieces that show each service (content/projects.ts). The first is the one A shows.
export const examples: Record<ServiceSlug, Pick[]> = {
  "digital-marketing": [pick("product-ads", "/media/nilam.mp4"), pick("product-ads", "/media/quran.mp4"), pick("product-ads", "/media/burger.mp4")],
  "video-editing": [pick("property-reels", "/media/re-dream-home.mp4"), pick("the-dopamine-trap", "/media/dopamine-trap.mp4"), pick("time-for-quran", "/media/tfq-tajweed.mp4")],
  "content-writing": [pick("property-reels", "/media/re-3-mistakes.mp4"), pick("time-for-quran", "/media/tfq-teach.mp4"), pick("time-for-quran", "/media/tfq-make-time.mp4")],
  "social-media": [pick("time-for-quran", "/media/tfq-journey.jpg"), pick("time-for-quran", "/media/tfq-routine.jpg"), pick("time-for-quran", "/media/tfq-friday.jpg")],
  "graphic-design": [pick("product-design", "/media/menu.jpg"), pick("product-design", "/media/sneaker.jpg"), pick("service-design", "/media/interior-steps-cover.jpg")],
};

/** The caption under a piece: for writing, the hook line it opens on (her words); otherwise its note. */
export function caption(p: Pick, slug: ServiceSlug) {
  const src = p.media.kind === "carousel" ? p.media.slides[0] : p.media.src;
  if (slug === "content-writing" && hooks[src]) return `Opens on: “${hooks[src]}”`;
  return p.media.note ?? p.project.title;
}
