import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Empty, EntryRows, PageHead } from "./Article";
import { getEntries, isLang, type Kind } from "@/lib/api";
import { dict, type Dict } from "@/lib/dict";

/** A list page of one kind of entry (departments, presbyteries, businesses). */
export function sectionPage(kind: Kind, path: string, title: (t: Dict) => string) {
  async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    return isLang(lang) ? { title: title(dict(lang)) } : {};
  }
  async function Page({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    if (!isLang(lang)) notFound();
    const t = dict(lang);
    const { items } = await getEntries(kind, { pageSize: 100 });
    return (
      <>
        <PageHead title={title(t)} />
        {items.length ? (
          <div className="wrap mt-10"><EntryRows items={items} lang={lang} hrefOf={(e) => `/${lang}/${path}/${e.slug}`} /></div>
        ) : (
          <Empty t={t} />
        )}
      </>
    );
  }
  return { generateMetadata, Page };
}
