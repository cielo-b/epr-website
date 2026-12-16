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
      <img src={s.image} alt={s.caption ?? ""} className="h-full w-full object-cover" />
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
        <p className="absolute bottom-4 left-4 max-w-[60%] rounded bg-ink/80 px-3 py-2 text-sm text-white">
          {s.href ? <a href={s.href} className="underline underline-offset-4">{s.caption}</a> : s.caption}
        </p>
      )}
    </div>
  );
}
