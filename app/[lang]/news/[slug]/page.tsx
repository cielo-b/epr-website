import Link from "next/link";
import { notFound } from "next/navigation";
import { Article } from "@/components/Article";
import { fmtDate, getEntries, getEntry, isLang, pick } from "@/lib/api";
import { dict } from "@/lib/dict";
import { entryMetadata } from "@/lib/meta";

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  return isLang(lang) ? entryMetadata(await getEntry("news", slug), lang, `/news/${slug}`) : {};
}

export default async function Story({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const entry = await getEntry("news", slug);
  if (!entry) notFound();
  const t = dict(lang);
  const more = (await getEntries("news", { pageSize: 5 })).items.filter((n) => n.id !== entry.id).slice(0, 4);
  return (
    <Article entry={entry} lang={lang} t={t} back={{ href: `/${lang}/news`, label: t.news }} showDate>
      {more.length > 0 && (
        <section>
          <h2 className="border-b border-ink pb-2 text-lg font-semibold">{t.moreNews}</h2>
          <ul className="divide-y divide-line">
            {more.map((n) => (
              <li key={n.id}>
                <Link href={`/${lang}/news/${n.slug}`} className="group flex flex-col gap-1 py-4">
                  <span className="text-sm text-ink-3">{fmtDate(n.publishedAt, lang)}</span>
                  <span className="font-semibold leading-snug group-hover:text-hill">{pick(n.title, lang)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Article>
  );
}
