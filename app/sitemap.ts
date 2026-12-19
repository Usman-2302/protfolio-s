import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({ url: `${site.url}${path}`, changeFrequency: "monthly", priority });
  return [
    page("", 1),
    page("/work", 0.9),
    ...projects.map((p) => page(`/work/${p.slug}`, 0.8)),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.8)),
    page("/pricing", 0.8),
    page("/about", 0.7),
    page("/contact", 0.8),
    page("/privacy", 0.2),
  ];
}
