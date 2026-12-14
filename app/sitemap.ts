import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const PATHS = ["", "/work", "/community", "/approach", "/partner", "/saathi", "/privacy"];
const PREFIX = { en: "", "ur-Latn": "/roman", sd: "/sd" } as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map(p => ({
    url: `${SITE.url}${p || "/"}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : p === "/saathi" ? .9 : .7,
    alternates: { languages: Object.fromEntries(Object.entries(PREFIX).map(([l, pre]) => [l, `${SITE.url}${pre}${p}` || SITE.url])) },
  }));
}
