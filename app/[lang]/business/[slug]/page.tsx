import { notFound } from "next/navigation";
import { Article } from "@/components/Article";
import { getEntry, isLang } from "@/lib/api";
import { dict } from "@/lib/dict";
import { entryMetadata } from "@/lib/meta";

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  return isLang(lang) ? entryMetadata(await getEntry("business", slug), lang, `/business/${slug}`) : {};
}

export default async function Business({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const entry = await getEntry("business", slug);
  if (!entry) notFound();
  const t = dict(lang);
  return (
    <Article entry={entry} lang={lang} t={t} back={{ href: `/${lang}/business`, label: t.business }}>
      {entry.linkUrl && <a href={entry.linkUrl} target="_blank" rel="noopener noreferrer" className="link text-lg">{t.visitSite}</a>}
    </Article>
  );
}
