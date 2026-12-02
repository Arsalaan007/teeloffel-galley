"use client";

import { useEffect, useRef } from "react";

/**
 * Moves its child slower than the page as you scroll (parallax).
 * The wrapper is 24% taller than its frame, so the image never shows an edge.
 */
export default function Parallax({ children, strength = 0.18 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const frame = el.parentElement!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, visible = true;
    const update = () => {
      raf = 0;
      const r = frame.getBoundingClientRect();
      const offset = (r.top + r.height / 2 - innerHeight / 2) * -strength;
      const max = r.height * 0.11;
      el.style.transform = `translate3d(0, ${Math.max(-max, Math.min(max, offset))}px, 0)`;
    };
    const onScroll = () => { if (visible && !raf) raf = requestAnimationFrame(update); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) onScroll(); });
    io.observe(frame);
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); io.disconnect(); cancelAnimationFrame(raf); };
  }, [strength]);

  return <div className="hero__par" ref={ref}>{children}</div>;
}
