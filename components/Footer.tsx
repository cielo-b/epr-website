import Link from "next/link";
import type { Lang, Site } from "@/lib/api";
import { pick } from "@/lib/api";
import { fill, type Dict } from "@/lib/dict";
import { Imigongo } from "./Imigongo";
import { NewsletterForm } from "./Forms";
import type { NavLink } from "./Header";

const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:4001";

export function Footer({ lang, t, site, links }: { lang: Lang; t: Dict; site: Site["site"]; links: NavLink[] }) {
  const social = Object.entries(site.social ?? {}).filter(([, v]) => v);
  const names: Record<string, string> = { facebook: "Facebook", twitter: "X", youtube: "YouTube", instagram: "Instagram" };
  return (
    <footer className="mt-24">
      <Imigongo />
      <div className="bg-hill-deep text-white/85">
        <div className="wrap grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <p className="flex items-center gap-3 text-xl font-semibold text-white">
              <img src="/epr/icon.png" alt="" width={44} height={44} className="h-11 w-11 rounded bg-white p-1" />
              {t.churchName}
            </p>
            {pick(site.footerText, lang) && <p className="max-w-sm">{pick(site.footerText, lang)}</p>}
            <div className="mt-2">
              <p className="font-semibold text-white">{t.newsletter}</p>
              <p className="mb-3 text-sm">{t.newsletterText}</p>
              <NewsletterForm t={t} />
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <p className="font-semibold text-white">{t.contact}</p>
            {site.address && <p>{site.address}</p>}
            {site.postalAddress && <p>{site.postalAddress}</p>}
            {site.phone && <a className="hover:text-white" href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>}
            {site.email && <a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a>}
            {social.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1" aria-label={t.followUs}>
                {social.map(([k, v]) => (
                  <li key={k}><a href={v} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:text-white">{names[k] ?? k}</a></li>
                ))}
              </ul>
            )}
          </div>
          <nav aria-label={t.menu}>
            <ul className="flex flex-col gap-2">
              {links.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>)}
            </ul>
          </nav>
        </div>
        <div className="border-t border-white/10">
          <div className="wrap flex flex-col justify-between gap-2 py-5 text-sm text-white/60 sm:flex-row">
            <p>{fill(t.rights, new Date().getFullYear())}</p>
            <a href={ADMIN_URL} className="hover:text-white">{t.staffLogin}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
