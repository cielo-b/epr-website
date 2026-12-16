import type { MetadataRoute } from "next";
import { getEntries, LANGS, type Kind } from "@/lib/api";

const PATHS: Partial<Record<Kind, string>> = { page: "", news: "news/", department: "departments/", presbytery: "presbyteries/", business: "business/", gallery: "gallery/" };

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:4002";
  const fixed = ["", "/news", "/departments", "/presbyteries", "/business", "/gallery", "/contact"];
  const out: MetadataRoute.Sitemap = LANGS.flatMap((l) => fixed.map((p) => ({ url: `${site}/${l}${p}` })));
  for (const [kind, prefix] of Object.entries(PATHS) as [Kind, string][]) {
    for (let page = 1, pages = 1; page <= pages && page <= 50; page++) {
      const r = await getEntries(kind, { page, pageSize: 100 });
      pages = r.pages;
      for (const e of r.items) for (const l of LANGS) out.push({ url: `${site}/${l}/${prefix}${e.slug}`, lastModified: e.publishedAt ?? undefined });
    }
  }
  return out;
}
