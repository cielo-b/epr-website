import { notFound } from "next/navigation";
import { Article, EntryRows } from "@/components/Article";
import { getEntries, getEntry, isLang } from "@/lib/api";
import { dict } from "@/lib/dict";
import { entryMetadata } from "@/lib/meta";

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  return isLang(lang) ? entryMetadata(await getEntry("department", slug), lang, `/departments/${slug}`) : {};
}

export default async function Department({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const entry = await getEntry("department", slug);
  if (!entry) notFound();
  const t = dict(lang);
  const news = await getEntries("news", { section: slug, pageSize: 10 });
  return (
    <>
      <Article entry={entry} lang={lang} t={t} back={{ href: `/${lang}/departments`, label: t.departments }} />
      {news.items.length > 0 && (
        <section className="wrap mt-20">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">{t.newsOfDepartment}</h2>
          <EntryRows items={news.items} lang={lang} hrefOf={(e) => `/${lang}/news/${e.slug}`} showDate />
        </section>
      )}
    </>
  );
}
