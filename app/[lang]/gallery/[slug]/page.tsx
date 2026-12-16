import { notFound } from "next/navigation";
import { Article } from "@/components/Article";
import { getEntry, isLang } from "@/lib/api";
import { dict } from "@/lib/dict";
import { entryMetadata } from "@/lib/meta";

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  return isLang(lang) ? entryMetadata(await getEntry("gallery", slug), lang, `/gallery/${slug}`) : {};
}

export default async function Album({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const entry = await getEntry("gallery", slug);
  if (!entry) notFound();
  const t = dict(lang);
  return <Article entry={{ ...entry, imageUrl: null }} lang={lang} t={t} back={{ href: `/${lang}/gallery`, label: t.gallery }} />;
}
