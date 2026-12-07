"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/content";
import { asset } from "@/lib/base";
import MenuFloat from "./MenuFloat";

export default function Nav() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav${solid ? " solid" : ""}${open ? " open" : ""}`}>
      <div className="wrap nav__in">
        <Link href="/" className="nav__brand" aria-label="Teeloffel Galley home">
          <span className="lm" aria-hidden="true" />
          <span className="lw" aria-hidden="true" />
        </Link>

        <nav className="menu" id="menu" aria-label="Main">
          <MenuFloat />
          <ul className="nav__links">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={path === n.href ? "page" : undefined} onClick={() => setOpen(false)}>
                  <span className="lbl"><i className="menu__dot" aria-hidden="true" />{n.label}</span>
                  <small>{n.note}</small>
                </Link>
              </li>
            ))}
          </ul>
          {/* top of the menu on phones, beside the links on tablet/desktop; loads on first open */}
          <figure className="menu__img" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/orange-galette.jpg")} alt="" loading="lazy" decoding="async" />
          </figure>
          <div className="menu__foot">
            <div className="menu__cta">
              <a href={`https://wa.me/${site.phoneIntl}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href={`tel:+91${site.phone}`}>Call us</a>
            </div>
            <div><h5>We&apos;re open</h5><p>Mon – Sat<br />12pm – 9pm</p></div>
            <div>
              <h5>Follow</h5>
              {site.socials.filter((s) => s.label !== "WhatsApp").map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>
              ))}
            </div>
          </div>
        </nav>

        <button
          className="nav__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="t" aria-hidden="true"><span>Menu</span><span>Close</span></span>
          <span className="p" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
