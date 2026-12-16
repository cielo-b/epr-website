import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/Article";
import { ContactForm } from "@/components/Forms";
import { getSite, isLang } from "@/lib/api";
import { dict } from "@/lib/dict";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? { title: dict(lang).contact } : {};
}

export default async function Contact({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict(lang);
  const { site } = await getSite();
  const ways = [
    [t.visitUs, site.address],
    [t.postal, site.postalAddress],
    [t.callUs, site.phone && <a className="link" href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>],
    [t.emailUs, site.email && <a className="link" href={`mailto:${site.email}`}>{site.email}</a>],
  ].filter(([, v]) => v);
  return (
    <>
      <PageHead title={t.writeToUs} intro={t.contactIntro} />
      <div className="wrap mt-12 grid gap-16 lg:grid-cols-[minmax(0,40rem)_1fr]">
        <ContactForm t={t} />
        {ways.length > 0 && (
          <dl className="flex flex-col divide-y divide-line border-t border-ink">
            {ways.map(([label, value]) => (
              <div key={String(label)} className="py-4">
                <dt className="text-sm text-ink-3">{label}</dt>
                <dd className="mt-1 text-lg">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </>
  );
}
