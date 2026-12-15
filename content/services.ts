import type { ServiceSlug } from "./types";

// Order = navbar dropdown order. Specialities first (owner D9).
// Working copy; final copy comes in the content round.
export type Service = {
  slug: ServiceSlug;
  name: string;
  speciality: boolean;
  promise: string;
  includes: string[];
  tools: string[];
};

export const services: Service[] = [
  {
    slug: "digital-marketing",
    name: "Digital marketing & Meta ads",
    speciality: true,
    promise: "Facebook and Instagram ads built to bring messages and inquiries, not just reach.",
    includes: ["Campaign strategy", "Audience setup", "Ad creatives", "Click-to-WhatsApp and lead ads", "Weekly optimisation", "Monthly report"],
    tools: ["Meta Ads Manager", "Meta Business Suite"],
  },
  {
    slug: "video-editing",
    name: "Video editing & reels",
    speciality: true,
    promise: "Raw phone clips in, professional reels out: captions, motion text, music and sound design.",
    includes: ["Reels and short-form edits", "Captions and motion text", "Music and sound design", "Motion graphics", "Formats for feed, stories and ads"],
    tools: ["Adobe Premiere Pro", "Adobe After Effects", "CapCut"],
  },
  {
    slug: "content-writing",
    name: "Content writing",
    speciality: true,
    promise: "Hooks, scripts, captions and ad copy that sound like your business and give people a reason to reply.",
    includes: ["Reel hooks and scripts", "Captions", "Ad copy", "Content calendars"],
    tools: ["Google Docs", "Notion"],
  },
  {
    slug: "social-media",
    name: "Social media management",
    speciality: false,
    promise: "A full month of content planned, designed and posted for your page.",
    includes: ["Monthly plan", "Posts and reels", "Scheduling", "Page setup and upkeep"],
    tools: ["Meta Business Suite", "Canva"],
  },
  {
    slug: "graphic-design",
    name: "Graphic design",
    speciality: false,
    promise: "Social posts, ad creatives, menus and offers that look clean and on-brand.",
    includes: ["Social posts", "Carousels", "Ad creatives", "Menus and offer designs"],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Canva", "Figma"],
  },
];
