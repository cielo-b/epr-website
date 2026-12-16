import { notFound } from "next/navigation";
import { Article } from "@/components/Article";
import { fmtNum, getEntry, isLang } from "@/lib/api";
import { dict } from "@/lib/dict";
import { entryMetadata } from "@/lib/meta";

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  return isLang(lang) ? entryMetadata(await getEntry("presbytery", slug), lang, `/presbyteries/${slug}`) : {};
}

export default async function Presbytery({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const entry = await getEntry("presbytery", slug);
  if (!entry) notFound();
  const t = dict(lang);
  const f = entry.figures;
  return (
    <Article entry={entry} lang={lang} t={t} back={{ href: `/${lang}/presbyteries`, label: t.presbyteries }}>
      {f && (
        <section>
          <h2 className="border-b border-ink pb-2 text-lg font-semibold">{t.inThisPresbytery}</h2>
          <dl className="divide-y divide-line">
            {([[f.parishes, t.parishesWord], [f.communities, t.communitiesWord], [f.members, t.membersWord], [f.clergy, t.clergyWord]] as const).map(([n, label]) => (
              <div key={label} className="flex items-baseline justify-between py-3">
                <dt className="text-ink-2">{label}</dt>
                <dd className="font-serif text-3xl tabular-nums text-hill-deep">{fmtNum(n, lang)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-sm text-ink-3">{t.figuresNote}</p>
        </section>
      )}
    </Article>
  );
}
