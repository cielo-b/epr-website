import Link from "next/link";
import { dict } from "@/lib/dict";

export default function NotFound() {
  const t = dict("rw");
  const en = dict("en");
  return (
    <div className="wrap py-24">
      <h1 className="text-4xl font-semibold tracking-tight">{t.notFound}</h1>
      <p className="mt-2 text-xl text-ink-3" lang="en">{en.notFound}</p>
      <p className="mt-6 max-w-xl text-lg text-ink-2">{t.notFoundText}</p>
      <Link href="/" className="link mt-8 inline-block text-lg">{t.goHome}</Link>
    </div>
  );
}
