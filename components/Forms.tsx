"use client";

import { useState } from "react";
import { PUBLIC_API } from "@/lib/api";
import type { Dict } from "@/lib/dict";

type State = "idle" | "sending" | "done" | "error" | "busy";

async function post(path: string, body: unknown): Promise<State> {
  try {
    const r = await fetch(`${PUBLIC_API}${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (r.status === 429) return "busy";
    return r.ok ? "done" : "error";
  } catch {
    return "error";
  }
}

const field = "mt-1.5 w-full rounded border border-line bg-white px-3 py-2.5 text-base outline-none focus:border-kivu focus:ring-2 focus:ring-kivu/20";

/** Field bots fill in and people never see. */
const Trap = () => (
  <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
    <label>
      Website <input name="website" tabIndex={-1} autoComplete="off" />
    </label>
  </div>
);

export function ContactForm({ t }: { t: Dict }) {
  const [state, setState] = useState<State>("idle");
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState("sending");
    const result = await post("/public/site/contact", { ...data, phone: data.phone || undefined, subject: data.subject || undefined, website: data.website || undefined });
    setState(result);
    if (result === "done") form.reset();
  };
  if (state === "done") return <p role="status" className="rounded border border-hill/30 bg-hill-soft p-5 text-lg text-hill-deep">{t.sent}</p>;
  return (
    <form onSubmit={submit} className="relative flex flex-col gap-5">
      <Trap />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">{t.yourName}<input name="name" required maxLength={120} autoComplete="name" className={field} /></label>
        <label className="text-sm font-medium">{t.yourEmail}<input name="email" type="email" required maxLength={160} autoComplete="email" className={field} /></label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">{t.yourPhone}<input name="phone" type="tel" maxLength={40} autoComplete="tel" className={field} /></label>
        <label className="text-sm font-medium">{t.subject}<input name="subject" maxLength={200} className={field} /></label>
      </div>
      <label className="text-sm font-medium">{t.message}<textarea name="message" required rows={6} maxLength={5000} className={field} /></label>
      {(state === "error" || state === "busy") && (
        <p role="alert" className="text-base text-[#9B2C1F]">{state === "busy" ? t.tooMany : t.sendFailed}</p>
      )}
      <div>
        <button type="submit" disabled={state === "sending"} className="rounded bg-hill px-6 py-3 font-semibold text-white hover:bg-hill-deep disabled:opacity-60">
          {state === "sending" ? t.sending : t.send}
        </button>
      </div>
    </form>
  );
}

export function NewsletterForm({ t }: { t: Dict }) {
  const [state, setState] = useState<State>("idle");
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setState("sending");
    setState(await post("/public/site/newsletter", { email: data.email, website: data.website || undefined }));
  };
  if (state === "done") return <p role="status" className="text-white">{t.subscribed}</p>;
  return (
    <form onSubmit={submit} className="relative flex flex-col gap-2 sm:flex-row">
      <Trap />
      <label className="sr-only" htmlFor="nl-email">{t.yourEmail}</label>
      <input id="nl-email" name="email" type="email" required placeholder={t.yourEmail} className="min-w-0 flex-1 rounded border border-white/25 bg-white/10 px-3 py-2.5 text-white placeholder:text-white/60 focus:border-white focus:outline-none" />
      <button type="submit" disabled={state === "sending"} className="rounded bg-white px-5 py-2.5 font-semibold text-hill-deep hover:bg-hill-soft disabled:opacity-60">
        {t.subscribe}
      </button>
      {(state === "error" || state === "busy") && <p role="alert" className="text-sm text-white sm:basis-full">{state === "busy" ? t.tooMany : t.sendFailed}</p>}
    </form>
  );
}
