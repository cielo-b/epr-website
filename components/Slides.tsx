"use client";

import { useState } from "react";

export interface Slide {
  image: string;
  caption?: string;
  href?: string;
}

/** Pictures that change only when the visitor asks: no autoplay. */
export function Slides({ slides, labels }: { slides: Slide[]; labels: { previous: string; next: string; pictureOf: string } }) {
  const [i, setI] = useState(0);
  if (!slides.length) return null;
  const s = slides[i];
  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);
  return (
    <div className="relative h-full w-full" aria-roledescription="carousel">
      <img key={s.image} src={s.image} alt={s.caption ?? ""} fetchPriority={i === 0 ? "high" : undefined} className="h-full w-full object-cover object-[center_40%]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/45 to-transparent" />
      {slides.length > 1 && (
        <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded bg-ink/80 p-1 text-white">
          <button type="button" onClick={() => go(-1)} aria-label={labels.previous} className="h-9 w-9 rounded hover:bg-white/15">‹</button>
          <span className="px-1 text-sm tabular-nums" aria-live="polite">
            {labels.pictureOf.replace("{0}", String(i + 1)).replace("{1}", String(slides.length))}
          </span>
          <button type="button" onClick={() => go(1)} aria-label={labels.next} className="h-9 w-9 rounded hover:bg-white/15">›</button>
        </div>
      )}
      {s.caption && (
        <p className="absolute right-4 top-4 hidden max-w-sm rounded bg-black/55 px-3 py-2 text-sm leading-snug text-white backdrop-blur-sm md:block">
          {s.href ? <a href={s.href} className="underline underline-offset-4">{s.caption}</a> : s.caption}
        </p>
      )}
    </div>
  );
}
