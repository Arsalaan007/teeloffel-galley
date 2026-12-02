"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { categories, photos } from "@/lib/photos";

const FILTERS = ["All", ...categories] as const;

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const list = useMemo(() => (filter === "All" ? photos : photos.filter((p) => p.cat === filter)), [filter]);

  useEffect(() => {
    const items = gridRef.current?.children;
    if (items) gsap.fromTo(items, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out", stagger: 0.025, overwrite: true });
  }, [filter]);

  const step = useCallback((d: number) => setOpen((o) => (o == null ? o : (o + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (open == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, step]);

  const cur = open != null ? list[open] : null;

  return (
    <>
      <div className="filters" role="group" aria-label="Filter photos">
        {FILTERS.map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
            <sup>{f === "All" ? photos.length : photos.filter((p) => p.cat === f).length}</sup>
          </button>
        ))}
      </div>

      <ul className="masonry" ref={gridRef}>
        {list.map((p, i) => (
          <li key={p.src}>
            <button onClick={() => setOpen(i)} aria-label={`Open photo: ${p.alt}`}>
              <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw" />
            </button>
          </li>
        ))}
      </ul>

      {cur && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={cur.alt} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <Image src={cur.src} alt={cur.alt} width={cur.w} height={cur.h} sizes="90vw" />
            <figcaption>
              <span>{cur.alt}</span>
              <span>{(open ?? 0) + 1} / {list.length}</span>
            </figcaption>
          </figure>
          <button className="lightbox__close" onClick={() => setOpen(null)} aria-label="Close">✕</button>
          <button className="lightbox__nav prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo">←</button>
          <button className="lightbox__nav next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo">→</button>
        </div>
      )}
    </>
  );
}
