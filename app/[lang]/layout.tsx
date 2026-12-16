import type { Metadata } from "next";
import { Bricolage_Grotesque, Source_Serif_4 } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Header } from "@/components/Header";
import { navLinks } from "@/lib/nav";
import { Footer } from "@/components/Footer";
import { fileUrl, getSite, isLang, pick, LANGS } from "@/lib/api";
import { dict } from "@/lib/dict";

const sans = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin", "latin-ext"], variable: "--font-serif", display: "swap" });

/** EPR's own logo, shipped with the site; a logo uploaded in Site details replaces it. */
const DEFAULT_LOGO = "/epr/logo.png";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:4002";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = dict(lang);
  const { site } = await getSite();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.churchName, template: `%s | ${t.shortName}` },
    description: pick(site.heroText, lang) || t.heroText,
    icons: { icon: "/epr/icon.png", apple: "/epr/icon.png" },
    alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, `/${l}`])) },
    openGraph: { siteName: t.churchName, locale: lang, type: "website" },
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict(lang);
  const { site, nav } = await getSite();
  const links = navLinks(lang, nav);
  return (
    <html lang={lang} className={`${sans.variable} ${serif.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header lang={lang} t={t} links={links} phone={site.phone} email={site.email} logo={site.logoUrl ? fileUrl(site.logoUrl) : DEFAULT_LOGO} />
        <main id="main" className="flex-1">{children}</main>
        <Footer lang={lang} t={t} site={site} links={[...links, { href: `/${lang}/business`, label: t.business }]} />
      </body>
    </html>
  );
}
