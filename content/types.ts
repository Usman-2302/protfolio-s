export type ServiceSlug =
  | "digital-marketing"
  | "video-editing"
  | "content-writing"
  | "social-media"
  | "graphic-design";

/** Real aspect ratios of the files in public/media (checked 2026-12-15). */
export type Format = "9:16" | "4:5" | "1:1" | "5:7" | "6:5";

export type Media =
  | { kind: "video"; src: string; poster?: string; format: Format; title: string; note?: string; language?: string }
  | { kind: "image"; src: string; format: Format; title: string; note?: string }
  | { kind: "carousel"; slides: string[]; format: Format; title: string; note?: string };

export type Project = {
  slug: string;
  title: string;
  client: string;
  services: ServiceSlug[];
  summary: string;
  scope: string[];
  media: Media[];
  /** Results are mock until Samra supplies real numbers. */
  results?: { label: string; value: string; mock: true }[];
};
