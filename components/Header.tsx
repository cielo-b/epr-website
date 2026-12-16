"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/api";
import type { Dict } from "@/lib/dict";

const LANG_NAMES: Record<Lang, string> = { rw: "Kinyarwanda", en: "English", fr: "Français" };

export interface NavLink {
  href: string;
  label: string;
}

export function Header({ lang, t, links, phone, email, logo }: { lang: Lang; t: Dict; links: NavLink[]; phone?: string; email?: string; logo?: string }) {
  const pathname = usePathname() ?? `/${lang}`;
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const rest = pathname.replace(/^\/(en|fr|rw)(?=\/|$)/, "");
  const active = (href: string) => (href === `/${lang}` ? pathname === href : pathname.startsWith(href));

  return (
    <header className="border-b border-line bg-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2">
        {t.skip}
      </a>
      <div className="bg-hill-deep text-sm text-white/90">
        <div className="wrap flex h-10 items-center justify-between gap-4">
          <div className="hidden items-center gap-6 sm:flex">
            {phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="hover:text-white">{phone}</a>}
            {email && <a href={`mailto:${email}`} className="hover:text-white">{email}</a>}
          </div>
          <nav aria-label={t.language} className="flex items-center gap-1">
            {(["rw", "en", "fr"] as Lang[]).map((l) => (
              <Link
                key={l}
                href={`/${l}${rest}`}
                hrefLang={l}
                lang={l}
                aria-current={l === lang ? "true" : undefined}
                className={`rounded px-2 py-1 ${l === lang ? "bg-white/15 font-semibold text-white" : "hover:text-white"}`}
              >
                {LANG_NAMES[l]}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="wrap flex min-h-20 items-center justify-between gap-4 py-3">
        <Link href={`/${lang}`} className="flex min-w-0 items-center gap-3">
          {logo ? (
            <img src={logo} alt="" width={44} height={44} className="h-11 w-11 object-contain" />
          ) : (
            <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded bg-hill text-sm font-bold tracking-wide text-white">EPR</span>
          )}
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="text-[0.95rem] font-semibold tracking-tight sm:text-[1.05rem]">{t.churchName}</span>
            <span className="hidden text-sm text-ink-3 sm:block">Eglise Presbytérienne au Rwanda</span>
          </span>
        </Link>
        <nav aria-label={t.menu} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active(l.href) ? "page" : undefined}
                  className={`rounded px-3 py-2 text-[0.95rem] ${active(l.href) ? "text-hill underline decoration-2 underline-offset-[10px]" : "text-ink-2 hover:text-ink"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="shrink-0 rounded border border-line px-3 py-2 text-sm font-medium lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? t.close : t.menu}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label={t.menu} className="border-t border-line lg:hidden">
          <ul className="wrap flex flex-col py-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={active(l.href) ? "page" : undefined} className="block border-b border-line/60 py-3 text-lg last:border-0">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
