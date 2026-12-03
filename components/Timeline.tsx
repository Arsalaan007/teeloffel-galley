"use client";

import { useEffect, useRef } from "react";
import { brands, career, freelance } from "@/lib/content";

/**
 * Scroll-driven journey.
 * - Kitchens: the green line draws as you scroll; the role nearest the middle
 *   of the screen lights up and the big counter rolls to its number.
 * - Collaborations: each name rises out of a mask as it enters.
 * - Brands: all nine always visible; the row nearest the middle of the screen
 *   turns green with the pretzel mark, and rows shift gently sideways on desktop.
 * No library — one passive scroll listener batched with requestAnimationFrame.
 */
export default function Timeline() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const list = el.querySelector<HTMLElement>(".journey__list")!;
    const fill = el.querySelector<HTMLElement>(".journey__line i")!;
    const bar = el.querySelector<HTMLElement>(".journey__bar i")!;
    const num = el.querySelector<HTMLElement>(".journey__num span")!;
    const items = [...el.querySelectorAll<HTMLElement>(".jr")];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---- brands: highlight the row nearest the middle; rows shift gently on desktop ---- */
    const bRows = [...el.querySelectorAll<HTMLElement>(".bl li")];
    const bList = el.querySelector<HTMLElement>(".bl")!;

    // entries fade up once, the first time they're near the viewport
    const seen = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add(e.target.matches(".jr") ? "seen" : "in"); seen.unobserve(e.target); } }),
      { rootMargin: "0px 0px -10% 0px" }
    );
    items.forEach((i) => seen.observe(i));
    el.querySelectorAll(".collab__list li").forEach((i) => seen.observe(i));

    let raf = 0, last = -1;
    const update = () => {
      raf = 0;
      const vh = innerHeight, mid = vh * 0.55;
      // line + bar progress through the kitchens list
      const r = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      fill.style.transform = `scaleY(${p})`;
      bar.style.transform = `scaleX(${p})`;
      // active role = last one whose top has passed the middle line
      let active = 0;
      items.forEach((it, i) => { if (it.getBoundingClientRect().top < mid) active = i; });
      // brands
      let bOn = -1, best = Infinity;
      bRows.forEach((li, i) => {
        const rr = li.getBoundingClientRect(), d = Math.abs(rr.top + rr.height / 2 - vh * 0.5);
        if (d < best && rr.bottom > 0 && rr.top < vh) { best = d; bOn = i; }
      });
      bRows.forEach((li, i) => li.classList.toggle("on", i === bOn));
      if (!reduce && innerWidth > 900) {
        const lr = bList.getBoundingClientRect();
        const bp = Math.min(1, Math.max(0, (vh - lr.top) / (vh + lr.height))) - 0.5;   // -0.5 → 0.5 across the section
        bRows.forEach((li, i) => li.firstElementChild && ((li.firstElementChild as HTMLElement).style.setProperty("--x", `${bp * (i % 2 ? -1 : 1) * 80}px`)));
      } else bRows.forEach((li) => (li.firstElementChild as HTMLElement)?.style.removeProperty("--x"));

      if (active !== last) {
        items.forEach((it, i) => { it.classList.toggle("on", i === active); it.classList.toggle("passed", i < active); });
        num.style.transform = `translateY(${-active * 100 / items.length}%)`;
        last = active;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); seen.disconnect(); };
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="journey" ref={root} aria-labelledby="journey-title">
      <div className="wrap journey__grid">
        <aside className="journey__side">
          <span className="eyebrow">The journey</span>
          <h2 className="h2" id="journey-title"><span>From intern</span><br /><span>to <em>head chef.</em></span></h2>
          <div className="journey__now" aria-hidden="true">
            <span className="journey__num">
              <span>{career.map((_, i) => <b key={i} style={{ display: "block", fontWeight: 300 }}>{pad(i + 1)}</b>)}</span>
            </span>
            <span className="journey__of">/ {pad(career.length)}</span>
          </div>
          <div className="journey__bar" aria-hidden="true"><i /></div>
        </aside>

        <ol className="journey__list">
          <span className="journey__line" aria-hidden="true"><i /></span>
          {career.map((c, i) => (
            <li className="jr" key={c.place}>
              <span className="jr__dot" aria-hidden="true" />
              <span className="jr__no">{pad(i + 1)}</span>
              <p className="jr__role">{c.role}</p>
              <h3 className="jr__place">{c.place}</h3>
            </li>
          ))}
        </ol>
      </div>

      <div className="wrap">
        <div className="collab">
          <div className="collab__head">
            <div>
              <span className="eyebrow reveal">Freelance</span>
              <h2 className="h2 reveal">Cooked <em>alongside.</em></h2>
            </div>
          </div>
          <ul className="collab__list">
            {freelance.map((f, i) => (
              <li key={f}><span>{f}<small>{pad(i + 1)}</small></span></li>
            ))}
          </ul>
        </div>

      </div>

      <div className="brands">
        <div className="wrap">
          <div className="brands__head">
            <div>
              <span className="eyebrow reveal">Brands</span>
              <h2 className="h2 reveal">Worked <em>with.</em></h2>
            </div>
            <p className="brands__count reveal"><b>{pad(brands.length)}</b>cafés, kitchens &amp; labels</p>
          </div>
        </div>
        <div className="wrap">
          <ol className="bl">
            {brands.map((b, i) => (
              <li key={b.name}>
                <div className="bl__row">
                  <span className="bl__no">{pad(i + 1)}</span>
                  <span className="bl__name">{b.name}{b.note && <span className="bl__note">{b.note}</span>}</span>
                  <span className="lm bl__mark" aria-hidden="true" />
                </div>
              </li>
            ))}
            <li>
              <div className="bl__row">
                <span className="bl__no">{pad(brands.length + 1)}</span>
                <span className="bl__name">And Many More</span>
                <span className="lm bl__mark" aria-hidden="true" />
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
