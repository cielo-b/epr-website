import type { Metadata } from "next";
import { fileUrl, pick, type Entry, type Lang } from "./api";

export function entryMetadata(entry: Entry | null, lang: Lang, path: string): Metadata {
  if (!entry) return {};
  const title = pick(entry.title, lang);
  const description = pick(entry.summary, lang) || undefined;
  return {
    title,
    description,
    alternates: { canonical: `/${lang}${path}`, languages: { rw: `/rw${path}`, en: `/en${path}`, fr: `/fr${path}` } },
    openGraph: { title, description, images: entry.imageUrl ? [fileUrl(entry.imageUrl)] : undefined, type: entry.kind === "news" ? "article" : "website" },
  };
}
