"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * 0 → 100 logo preloader.
 * The logo "fills" from the bottom in step with the counter, then the
 * black panel wipes up to reveal the page. Plays once per session.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("ready")) {
      setDone(true);
      return;
    }

    const el = root.current!;
    const q = gsap.utils.selector(el);
    const count = q(".preloader__count")[0] as HTMLElement;
    const state = { v: 0 };

    const pageLoaded = new Promise<void>((res) =>
      document.readyState === "complete" ? res() : window.addEventListener("load", () => res(), { once: true })
    );

    const exit = () =>
      gsap
        .timeline()
        .to(q(".preloader__logo"), { scale: 1.08, duration: 0.35, ease: "power2.in" })
        .to(q(".preloader__count, .preloader__name, .preloader__logo"), { autoAlpha: 0, y: -24, duration: 0.35, ease: "power2.in", stagger: 0.04 }, "<0.1")
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.8, ease: "expo.inOut" }, "-=0.1")
        .call(() => html.classList.add("ready"), [], "-=0.45")
        .call(() => {
          try { sessionStorage.setItem("tg-loaded", "1"); } catch {}
          setDone(true);
        });

    let out: gsap.core.Timeline | undefined;
    const toGreen = gsap.utils.interpolate("#ffffff", "#30574e");
    const tl = gsap
      .timeline({
        // never exit before the page itself has loaded
        onComplete: () => { pageLoaded.then(() => { out = exit(); }); },
      })
      .from(q(".preloader__logo"), { scale: 0.92, autoAlpha: 0, duration: 0.5, ease: "power3.out" })
      .from(q(".preloader__name, .preloader__count"), { y: 20, autoAlpha: 0, duration: 0.5, ease: "power3.out", stagger: 0.06 }, "<0.1")
      .to(
        state,
        {
          v: 100,
          duration: 1.5,
          ease: "power2.inOut",
          onUpdate: () => {
            count.textContent = String(Math.round(state.v)).padStart(3, "0");
            // pretzel fills bottom → top, wordmark writes left → right, both in step with the count
            gsap.set(q(".preloader__mark .fill"), { clipPath: `inset(${100 - state.v}% 0 0 0)` });
            gsap.set(q(".preloader__word .fill"), { clipPath: `inset(0 ${100 - state.v}% 0 0)` });
            gsap.set(q(".preloader__bar"), { scaleX: state.v / 100 });
            // pretzel + line start white and turn the site green (#30574E) exactly at 100
            const tint = toGreen(state.v / 100);
            gsap.set(q(".preloader__mark .fill, .preloader__word .fill, .preloader__bar"), { backgroundColor: tint });
          },
        },
        "<"
      );

    return () => { tl.kill(); out?.kill(); };
  }, []);

  if (done) return null;

  return (
    <div className="preloader" ref={root} aria-hidden="true" style={{ clipPath: "inset(0 0 0 0)" }}>
      <div className="preloader__logo">
        <div className="preloader__mark"><span className="lm ghost" /><span className="lm fill" /></div>
        <div className="preloader__word"><span className="lw ghost" /><span className="lw fill" /></div>
        <span className="preloader__track"><span className="preloader__bar" /></span>
      </div>
      <span className="preloader__name">Teeloffel Galley — the teaspoon kitchen</span>
      <span className="preloader__count">000</span>
    </div>
  );
}
