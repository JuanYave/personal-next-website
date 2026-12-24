import type { MetadataRoute } from "next";
import { getEntries } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://juanjhs.dev";
  const urls: MetadataRoute.Sitemap = [];
  for (const lang of ["es","en"] as const) {
    const entries = await Promise.all([getEntries("notes",lang),getEntries("case-studies",lang)]);
    const paths = ["", "/resume", "/blog", "/blog/case-studies", "/blog/notes", "/blog/now",
      ...entries.flat().map(e => `/blog/${e.collection}/${e.slug}`)];
    for (const path of paths) urls.push({url: base + "/" + lang + path});
  }
  return urls;
}
