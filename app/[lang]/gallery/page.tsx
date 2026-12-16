import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Empty, PageHead, Pager } from "@/components/Article";
import { fileUrl, fmtDate, getEntries, isLang, pick } from "@/lib/api";
import { dict, fill } from "@/lib/dict";

type Props = { params: Promise<{ lang: string }>; searchParams: Promise<{ page?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? { title: dict(lang).gallery } : {};
}

export default async function Gallery({ params, searchParams }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict(lang);
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const albums = await getEntries("gallery", { page, pageSize: 12 });
  return (
    <>
      <PageHead title={t.gallery} />
      {albums.items.length ? (
        <div className="wrap mt-10">
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {albums.items.map((a) => (
              <li key={a.id}>
                <Link href={`/${lang}/gallery/${a.slug}`} className="group flex flex-col gap-3">
                  {(a.imageUrl || a.images[0]) && <img src={fileUrl(a.imageUrl || a.images[0])} alt="" loading="lazy" className="aspect-[4/3] w-full rounded object-cover" />}
                  <span className="text-xl font-semibold leading-snug group-hover:text-hill">{pick(a.title, lang)}</span>
                  <span className="text-sm text-ink-3">{[fill(t.photos, a.images.length), fmtDate(a.publishedAt, lang)].filter(Boolean).join(", ")}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Pager page={albums.page} pages={albums.pages} hrefOf={(p) => `/${lang}/gallery?page=${p}`} t={t} />
        </div>
      ) : (
        <Empty t={t} />
      )}
    </>
  );
}
