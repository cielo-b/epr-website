import { notFound } from "next/navigation";
import { Article } from "@/components/Article";
import { getEntry, isLang } from "@/lib/api";
import { dict } from "@/lib/dict";
import { entryMetadata } from "@/lib/meta";

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  return isLang(lang) ? entryMetadata(await getEntry("page", slug), lang, `/${slug}`) : {};
}

/** Pages written in the admin (About us, history, …), at /<lang>/<their address>. */
export default async function ContentPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const entry = await getEntry("page", slug);
  if (!entry) notFound();
  return <Article entry={entry} lang={lang} t={dict(lang)} />;
}
