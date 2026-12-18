import type { ServiceSlug } from "./types";

// The tools Samra works in (owner decision D6: real logos and what each is for).
// Only tools listed in content/services.ts. Logos: simple-icons (CC0), single colour, in public/icons/tools/.
// `logo: null` where simple-icons has no mark for the brand (CapCut): the name is shown in type, never a drawn stand-in.
// "use" lines are working copy, written from content/services.ts; Samra confirms them in the content round.
export type ToolKind = "ads" | "editing" | "writing" | "design";

/** What the tools do, in the order the section shows them. */
export const toolKinds: { kind: ToolKind; name: string; line: string }[] = [
  { kind: "ads", name: "Ads and pages", line: "Campaigns, audiences, posting and the page's inbox." },
  { kind: "editing", name: "Editing", line: "Reels cut, captioned and set in motion." },
  { kind: "writing", name: "Writing", line: "Scripts, hooks and plans, shared for comments." },
  { kind: "design", name: "Design", line: "Posts, menus, offers and carousels." },
];

export type Tool = {
  kind: ToolKind;
  name: string;
  use: string;
  services: ServiceSlug[];
  logo: string | null;
};

export const tools: Tool[] = [
  { kind: "ads", name: "Meta Ads Manager", use: "Building, targeting and optimising Facebook and Instagram ad campaigns", services: ["digital-marketing"], logo: "/icons/tools/meta.svg" },
  { kind: "ads", name: "Meta Business Suite", use: "Scheduling posts, replying to messages and reading page insights", services: ["digital-marketing", "social-media"], logo: "/icons/tools/meta.svg" },
  { kind: "editing", name: "Adobe Premiere Pro", use: "Cutting reels: pace, captions, music and sound", services: ["video-editing"], logo: "/icons/tools/adobepremierepro.svg" },
  { kind: "editing", name: "Adobe After Effects", use: "Motion text and motion graphics", services: ["video-editing"], logo: "/icons/tools/adobeaftereffects.svg" },
  { kind: "editing", name: "CapCut", use: "Fast reel edits and trending formats", services: ["video-editing"], logo: null },
  { kind: "writing", name: "Google Docs", use: "Scripts, hooks and ad copy, shared for comments", services: ["content-writing"], logo: "/icons/tools/googledocs.svg" },
  { kind: "writing", name: "Notion", use: "Content calendars and monthly plans", services: ["content-writing"], logo: "/icons/tools/notion.svg" },
  { kind: "design", name: "Canva", use: "Quick posts, stories and on-brand templates", services: ["social-media", "graphic-design"], logo: "/icons/tools/canva.svg" },
  { kind: "design", name: "Adobe Photoshop", use: "Ad creatives and photo retouching", services: ["graphic-design"], logo: "/icons/tools/adobephotoshop.svg" },
  { kind: "design", name: "Adobe Illustrator", use: "Menus, offer designs and vector graphics", services: ["graphic-design"], logo: "/icons/tools/adobeillustrator.svg" },
  { kind: "design", name: "Figma", use: "Carousels and post layouts", services: ["graphic-design"], logo: "/icons/tools/figma.svg" },
];
