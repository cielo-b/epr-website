/** Reads the published content of the website from the EPR system. */

export type Lang = "en" | "fr" | "rw";
export const LANGS: Lang[] = ["rw", "en", "fr"];
export const isLang = (v: string): v is Lang => (LANGS as string[]).includes(v);

export type WebText = Partial<Record<Lang, string>>;
export type Kind = "page" | "news" | "department" | "presbytery" | "business" | "partner" | "gallery" | "slide";

export interface Entry {
  id: string;
  kind: Kind;
  slug: string;
  title: WebText;
  summary: WebText;
  body?: WebText;
  imageUrl?: string | null;
  images: string[];
  linkUrl?: string | null;
  section?: string | null;
  presbyteryId?: string | null;
  sortOrder: number;
  publishedAt?: string | null;
  figures?: Figures;
}

export interface Figures {
  presbyteries: number;
  parishes: number;
  communities: number;
  members: number;
  clergy: number;
}

export interface Site {
  site: {
    tagline?: WebText; heroTitle?: WebText; heroText?: WebText; footerText?: WebText;
    address?: string; postalAddress?: string; phone?: string; email?: string; heroImageUrl?: string; logoUrl?: string;
    social?: { facebook?: string; twitter?: string; youtube?: string; instagram?: string };
  };
  nav: Pick<Entry, "kind" | "slug" | "title" | "sortOrder">[];
  figures: Figures | null;
}

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  pages: number;
}

/** Server side: the API inside the hosting network. Browser side: its public address. */
const API = (process.env.EPR_API_URL || process.env.NEXT_PUBLIC_EPR_API_URL || "http://localhost:4000/api").replace(/\/$/, "");
export const PUBLIC_API = (process.env.NEXT_PUBLIC_EPR_API_URL || "http://localhost:4000/api").replace(/\/$/, "");
const FILES = PUBLIC_API.replace(/\/api$/, "");

/** Content changes show on the site within a minute. */
const REVALIDATE = 60;

async function get<T>(path: string): Promise<T | null> {
  try {
    const r = await fetch(`${API}${path}`, { next: { revalidate: REVALIDATE }, headers: { Accept: "application/json" } });
    if (r.status === 404) return null;
    if (!r.ok) throw new Error(`${r.status} ${path}`);
    return (await r.json()) as T;
  } catch (e) {
    // The site keeps working (with empty sections) while the system is unreachable.
    console.error("EPR API:", (e as Error).message);
    return null;
  }
}

const EMPTY_SITE: Site = { site: {}, nav: [], figures: null };
export const getSite = async () => (await get<Site>("/public/site")) ?? EMPTY_SITE;

export async function getEntries(kind: Kind, opts: { page?: number; pageSize?: number; section?: string; q?: string } = {}): Promise<Page<Entry>> {
  const p = new URLSearchParams({ kind, page: String(opts.page ?? 1), pageSize: String(opts.pageSize ?? 50) });
  if (opts.section) p.set("section", opts.section);
  if (opts.q) p.set("q", opts.q);
  return (await get<Page<Entry>>(`/public/site/entries?${p}`)) ?? { items: [], total: 0, page: 1, pageSize: 50, pages: 1 };
}

export const getEntry = (kind: Kind, slug: string) => get<Entry>(`/public/site/entries/${kind}/${encodeURIComponent(slug)}`);

/** The text in the reader's language, else English, else whatever was written. */
export function pick(text: WebText | undefined, lang: Lang): string {
  return text?.[lang]?.trim() || text?.en?.trim() || text?.fr?.trim() || text?.rw?.trim() || "";
}

/** Whether the text is only available in another language than the reader's. */
export const isFallback = (text: WebText | undefined, lang: Lang) => !text?.[lang]?.trim() && !!pick(text, lang);

/** Full address of a picture stored by the system. */
export function fileUrl(path?: string | null): string {
  if (!path) return "";
  return path.startsWith("http") ? path : `${FILES}${path.startsWith("/") ? "" : "/"}${path}`;
}

const LOCALES: Record<Lang, string> = { en: "en-GB", fr: "fr-FR", rw: "rw-RW" };

export function fmtDate(iso: string | null | undefined, lang: Lang): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat(LOCALES[lang], { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
  } catch {
    return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
  }
}

export const fmtNum = (n: number, lang: Lang) => new Intl.NumberFormat(lang === "en" ? "en-GB" : "fr-FR").format(n);
