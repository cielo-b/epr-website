import type { NavLink } from "@/components/Header";
import { pick, type Lang, type Site } from "./api";
import { dict } from "./dict";

/** The menu: fixed sections, then pages the admin published (About us first by position). */
export function navLinks(lang: Lang, nav: Site["nav"]): NavLink[] {
  const t = dict(lang);
  const pages = nav.filter((n) => n.kind === "page").map((n) => ({ href: `/${lang}/${n.slug}`, label: pick(n.title, lang) }));
  return [
    { href: `/${lang}`, label: t.home },
    ...pages.slice(0, 2),
    { href: `/${lang}/presbyteries`, label: t.presbyteries },
    { href: `/${lang}/departments`, label: t.departments },
    { href: `/${lang}/news`, label: t.news },
    { href: `/${lang}/gallery`, label: t.gallery },
    { href: `/${lang}/contact`, label: t.contact },
  ];
}

