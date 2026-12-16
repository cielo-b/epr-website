import Link from "next/link";
import { notFound } from "next/navigation";
import { Imigongo } from "@/components/Imigongo";
import { Slides } from "@/components/Slides";
import { Hills } from "@/components/Hills";
import { fileUrl, fmtDate, fmtNum, getEntries, getSite, isLang, pick } from "@/lib/api";
import { dict } from "@/lib/dict";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict(lang);
  const [{ site, figures }, slides, news, departments, presbyteries, partners] = await Promise.all([
    getSite(),
    getEntries("slide", { pageSize: 12 }),
    getEntries("news", { pageSize: 5 }),
    getEntries("department", { pageSize: 20 }),
    getEntries("presbytery", { pageSize: 20 }),
    getEntries("partner", { pageSize: 40 }),
  ]);

  const pictures = [
    ...(site.heroImageUrl ? [{ image: fileUrl(site.heroImageUrl) }] : []),
    ...slides.items.filter((s) => s.imageUrl).map((s) => ({ image: fileUrl(s.imageUrl), caption: pick(s.title, lang), href: s.linkUrl ?? undefined })),
  ];
  const [lead, ...others] = news.items;
  const stats = figures && [
    [figures.presbyteries, t.presbyteriesWord],
    [figures.parishes, t.parishesWord],
    [figures.communities, t.communitiesWord],
    [figures.members, t.membersWord],
  ] as const;

  return (
    <>
      <section className="relative bg-hill-deep">
        <div className="h-[26rem] md:h-[34rem]">
          {pictures.length > 0 ? (
            <Slides slides={pictures} labels={{ previous: t.previousPicture, next: t.nextPicture, pictureOf: t.pictureOf }} />
          ) : (
            <Hills />
          )}
        </div>
        <div className="wrap relative">
          <div className="-mt-28 max-w-2xl bg-white p-7 shadow-[0_1px_0_#D9E0D8] md:-mt-40 md:p-10">
            <h1 className="text-[2.4rem] font-semibold leading-[1.04] tracking-tight md:text-[3.6rem]">{pick(site.heroTitle, lang) || t.heroTitle}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-2 md:text-xl">{pick(site.heroText, lang) || t.heroText}</p>
            {pick(site.tagline, lang) && <p className="mt-5 font-serif text-lg italic text-hill">{pick(site.tagline, lang)}</p>}
          </div>
        </div>
      </section>
      <Imigongo className="mt-14" />

      {stats && (
        <section className="wrap mt-16" aria-labelledby="figures">
          <h2 id="figures" className="text-sm font-semibold text-ink-3">{t.figuresTitle}</h2>
          <dl className="mt-4 grid grid-cols-2 border-t border-ink md:grid-cols-4">
            {stats.map(([n, label]) => (
              <div key={label} className="border-b border-line py-5 pr-4 md:border-b-0 md:border-r md:last:border-r-0 md:[&:not(:first-child)]:pl-6">
                <dd className="font-serif text-5xl tabular-nums tracking-tight text-hill-deep md:text-6xl">{fmtNum(n, lang)}</dd>
                <dt className="mt-1 text-lg text-ink-2">{label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-ink-3">{t.figuresNote}</p>
        </section>
      )}

      {lead && (
        <section className="wrap mt-24" aria-labelledby="news">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="news" className="text-3xl font-semibold tracking-tight">{t.latestNews}</h2>
            <Link href={`/${lang}/news`} className="link">{t.allNews}</Link>
          </div>
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <Link href={`/${lang}/news/${lead.slug}`} className="group flex flex-col gap-4">
              {lead.imageUrl && <img src={fileUrl(lead.imageUrl)} alt="" className="aspect-[16/10] w-full rounded object-cover" />}
              <span className="text-sm text-ink-3">{fmtDate(lead.publishedAt, lang)}</span>
              <span className="text-[1.9rem] font-semibold leading-tight tracking-tight group-hover:text-hill">{pick(lead.title, lang)}</span>
              {pick(lead.summary, lang) && <span className="font-serif text-lg leading-relaxed text-ink-2">{pick(lead.summary, lang)}</span>}
            </Link>
            {others.length > 0 && (
              <ul className="divide-y divide-line border-t border-ink">
                {others.map((n) => (
                  <li key={n.id}>
                    <Link href={`/${lang}/news/${n.slug}`} className="group flex flex-col gap-1.5 py-5">
                      <span className="text-sm text-ink-3">{fmtDate(n.publishedAt, lang)}</span>
                      <span className="text-xl font-semibold leading-snug group-hover:text-hill">{pick(n.title, lang)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {departments.items.length > 0 && (
        <section className="mt-24 bg-mist py-16" aria-labelledby="departments">
          <div className="wrap">
            <h2 id="departments" className="text-3xl font-semibold tracking-tight">{t.ourDepartments}</h2>
            <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
              {departments.items.map((d) => (
                <li key={d.id} className="border-t border-line">
                  <Link href={`/${lang}/departments/${d.slug}`} className="group flex flex-col gap-1 py-5">
                    <span className="text-xl font-semibold group-hover:text-hill">{pick(d.title, lang)}</span>
                    {pick(d.summary, lang) && <span className="text-ink-2">{pick(d.summary, lang)}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {presbyteries.items.length > 0 && (
        <section className="wrap mt-24" aria-labelledby="presbyteries">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="presbyteries" className="text-3xl font-semibold tracking-tight">{presbyteries.items.length === 7 ? t.ourPresbyteries : t.presbyteries}</h2>
            <Link href={`/${lang}/presbyteries`} className="link">{t.presbyteries}</Link>
          </div>
          <ol className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-2xl font-semibold tracking-tight">
            {presbyteries.items.map((p) => (
              <li key={p.id}>
                <Link href={`/${lang}/presbyteries/${p.slug}`} className="decoration-ochre decoration-2 underline-offset-8 hover:text-hill hover:underline">
                  {pick(p.title, lang)}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      {partners.items.length > 0 && (
        <section className="wrap mt-24" aria-labelledby="partners">
          <h2 id="partners" className="text-sm font-semibold text-ink-3">{t.partners}</h2>
          <ul className="mt-6 flex flex-wrap items-center gap-x-12 gap-y-8 border-t border-line pt-8">
            {partners.items.map((p) => {
              const logo = p.imageUrl ? <img src={fileUrl(p.imageUrl)} alt={pick(p.title, lang)} loading="lazy" className="h-12 w-auto max-w-[10rem] object-contain grayscale hover:grayscale-0" /> : <span className="text-lg font-semibold">{pick(p.title, lang)}</span>;
              return <li key={p.id}>{p.linkUrl ? <a href={p.linkUrl} target="_blank" rel="noopener noreferrer" title={pick(p.title, lang)}>{logo}</a> : logo}</li>;
            })}
          </ul>
        </section>
      )}
    </>
  );
}
