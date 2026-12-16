import Link from "next/link";
import { fileUrl, fmtDate, isFallback, pick, type Entry, type Lang } from "@/lib/api";
import { fill, type Dict } from "@/lib/dict";
import { Markdown } from "./Markdown";

/** One page of content: heading, lead, picture, text, more pictures. */
export function Article({ entry, lang, t, back, children, showDate = false }: {
  entry: Entry; lang: Lang; t: Dict; back?: { href: string; label: string }; children?: React.ReactNode; showDate?: boolean;
}) {
  const title = pick(entry.title, lang);
  const summary = pick(entry.summary, lang);
  const body = pick(entry.body, lang);
  return (
    <article>
      <header className="wrap pt-12 md:pt-16">
        {back && (
          <Link href={back.href} className="text-sm text-ink-3 hover:text-hill">
            {fill(t.backTo, back.label)}
          </Link>
        )}
        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-[3.4rem]">{title}</h1>
        {showDate && entry.publishedAt && <p className="mt-4 text-ink-3">{fill(t.published, fmtDate(entry.publishedAt, lang))}</p>}
        {summary && <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink-2 md:text-[1.45rem]">{summary}</p>}
        {(isFallback(entry.title, lang) || (body && isFallback(entry.body, lang))) && (
          <p className="mt-6 inline-block rounded bg-kivu-soft px-3 py-1.5 text-sm text-kivu">{t.notInYourLanguage}</p>
        )}
      </header>
      {entry.imageUrl && (
        <figure className="wrap mt-10">
          <img src={fileUrl(entry.imageUrl)} alt="" className="max-h-[34rem] w-full rounded object-cover" />
        </figure>
      )}
      <div className="wrap mt-12 grid gap-16 lg:grid-cols-[minmax(0,40rem)_1fr]">
        <div className="min-w-0">{body ? <Markdown>{body}</Markdown> : !children && <p className="text-ink-3">{t.noContent}</p>}</div>
        {children && <aside className="flex flex-col gap-10">{children}</aside>}
      </div>
      {entry.images?.length > 0 && (
        <section className="wrap mt-16">
          <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
            {entry.images.map((src, i) => (
              <li key={src + i}>
                <a href={fileUrl(src)} target="_blank" rel="noopener" className="block">
                  <img src={fileUrl(src)} alt="" loading="lazy" className="aspect-[4/3] w-full rounded object-cover hover:opacity-90" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

/** Heading of a list page. */
export function PageHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="wrap pt-12 md:pt-16">
      <h1 className="text-4xl font-semibold tracking-tight md:text-[3.4rem]">{title}</h1>
      {intro && <p className="mt-5 max-w-2xl text-xl leading-relaxed text-ink-2">{intro}</p>}
    </header>
  );
}

/** Rows of entries: picture, title, summary. The site's list layout (no card grids). */
export function EntryRows({ items, lang, hrefOf, showDate = false }: { items: Entry[]; lang: Lang; hrefOf: (e: Entry) => string; showDate?: boolean }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((e) => (
        <li key={e.id}>
          <Link href={hrefOf(e)} className="group grid gap-5 py-7 sm:grid-cols-[13rem_1fr] sm:items-start">
            {e.imageUrl ? (
              <img src={fileUrl(e.imageUrl)} alt="" loading="lazy" className="aspect-[4/3] w-full rounded object-cover sm:w-52" />
            ) : (
              <span className="hidden sm:block" />
            )}
            <span className="flex flex-col gap-2">
              {showDate && e.publishedAt && <span className="text-sm text-ink-3">{fmtDate(e.publishedAt, lang)}</span>}
              <span className="text-2xl font-semibold leading-snug tracking-tight group-hover:text-hill">{pick(e.title, lang)}</span>
              {pick(e.summary, lang) && <span className="max-w-2xl text-lg leading-relaxed text-ink-2">{pick(e.summary, lang)}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Pager({ page, pages, hrefOf, t }: { page: number; pages: number; hrefOf: (p: number) => string; t: Dict }) {
  if (pages <= 1) return null;
  return (
    <nav aria-label={fill(t.page, page, pages)} className="mt-10 flex items-center justify-between gap-4">
      {page > 1 ? <Link className="link" href={hrefOf(page - 1)} rel="prev">{t.previous}</Link> : <span />}
      <span className="text-ink-3">{fill(t.page, page, pages)}</span>
      {page < pages ? <Link className="link" href={hrefOf(page + 1)} rel="next">{t.next}</Link> : <span />}
    </nav>
  );
}

export function Empty({ t }: { t: Dict }) {
  return <p className="wrap mt-12 text-lg text-ink-3">{t.noContent}</p>;
}
