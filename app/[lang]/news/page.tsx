import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Empty, EntryRows, PageHead, Pager } from "@/components/Article";
import { getEntries, isLang } from "@/lib/api";
import { dict, fill } from "@/lib/dict";

type Props = { params: Promise<{ lang: string }>; searchParams: Promise<{ page?: string; q?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? { title: dict(lang).news } : {};
}

export default async function News({ params, searchParams }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict(lang);
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const q = sp.q?.trim().slice(0, 80) || undefined;
  const news = await getEntries("news", { page, pageSize: 12, q });
  const hrefOf = (p: number) => `/${lang}/news?${new URLSearchParams({ page: String(p), ...(q ? { q } : {}) })}`;
  return (
    <>
      <PageHead title={t.news} />
      <div className="wrap mt-8">
        <form role="search" className="flex max-w-xl gap-2">
          <label htmlFor="q" className="sr-only">{t.searchNews}</label>
          <input id="q" name="q" defaultValue={q} placeholder={t.searchNews} className="min-w-0 flex-1 rounded border border-line px-3 py-2.5 focus:border-kivu focus:outline-none" />
          <button className="rounded border border-ink px-4 py-2.5 font-medium hover:bg-ink hover:text-white">{t.search}</button>
        </form>
        {q && <p className="mt-4 text-ink-2">{fill(t.results, news.total, q)}</p>}
      </div>
      {news.items.length ? (
        <div className="wrap mt-10">
          <EntryRows items={news.items} lang={lang} hrefOf={(e) => `/${lang}/news/${e.slug}`} showDate />
          <Pager page={news.page} pages={news.pages} hrefOf={hrefOf} t={t} />
        </div>
      ) : (
        <Empty t={t} />
      )}
    </>
  );
}
