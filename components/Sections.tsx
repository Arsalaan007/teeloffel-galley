import Image from "next/image";
import Link from "next/link";
import { features, services, site, type Feature } from "@/lib/content";
import { photo, photos } from "@/lib/photos";

/* ---------- Page hero for inner pages ---------- */
export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: React.ReactNode; lead?: string }) {
  return (
    <section className="page-hero dark">
      <div className="wrap">
        <span className="eyebrow reveal">{eyebrow}</span>
        <h1 className="h2 reveal">{title}</h1>
        {lead && <p className="lead reveal">{lead}</p>}
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
const serviceImg = ["javaphile-toast", "grazing-table"];

export function ServiceList({ withImages = true }: { withImages?: boolean }) {
  return (
    <div className="svc">
      {services.map((s, i) => {
        const p = photo(serviceImg[i]);
        return (
          <article className="svc__item reveal" key={s.no}>
            <span className="svc__no">{s.no}</span>
            <h3 className="svc__title">{s.title}</h3>
            <div>
              <p className="svc__text">{s.text}</p>
              <Link href="/contact" className="btn" style={{ marginTop: 24 }}>Contact us <span>→</span></Link>
            </div>
            {withImages && (
              <div className="svc__img">
                <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 900px) 100vw, 260px" />
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

/* ---------- Features ---------- */
export function FeatureCard({ f, i }: { f: Feature; i: number }) {
  const p = photo(f.img);
  const inner = (
    <>
      <div className="feat__img">
        <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw" />
      </div>
      <div className="feat__body">
        <div className="feat__top">
          <span>{f.outlet}</span>
          <span>{String(i + 1).padStart(2, "0")}</span>
        </div>
        <h3 className="feat__title">{f.title}</h3>
        <p className="feat__text">{f.text}</p>
      </div>
      {f.href && <span className="feat__arrow" aria-hidden="true">↗</span>}
    </>
  );
  return f.href ? (
    <a className="feat__card reveal" href={f.href} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <article className="feat__card reveal">{inner}</article>
  );
}

export function FeatureGrid({ limit }: { limit?: number }) {
  const list = limit ? features.slice(0, limit) : features;
  return (
    <div className="feat">
      {list.map((f, i) => <FeatureCard f={f} i={i} key={f.outlet} />)}
    </div>
  );
}

/* ---------- Infinite photo strip (pure CSS) ---------- */
const stripNames = [
  "raspberry-entremet", "khao-suey", "croissant-gelato", "grazing-table", "beet-dome", "roast-chicken",
  "macarons", "quinoa-fig", "orange-galette", "sushi", "pink-dome", "jalebi",
];

export function PhotoStrip() {
  const list = stripNames.map(photo);
  return (
    <section className="strip dark" aria-label="Selected plates">
      <div className="wrap strip__head">
        <div>
          <span className="eyebrow">From the pass</span>
          <h2 className="h2">Plates, pastry <em>&amp; parties.</em></h2>
        </div>
        <Link href="/gallery" className="btn">View gallery <span>→</span></Link>
      </div>
      <div className="strip__track">
        {[0, 1].map((k) => (
          <ul className="strip__row" key={k} aria-hidden={k === 1}>
            {list.map((p) => (
              <li key={p.src + k}>
                {/* small 560px copies, fetched straight away (not lazily) so the strip is ready before you reach it */}
                <Image src={p.src.replace("/images/", "/images/strip/")} alt={k ? "" : p.alt} width={p.w} height={p.h} sizes="300px" loading="eager" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

/* ---------- Closing call to action ---------- */
export function CTA({ sleek = false }: { sleek?: boolean }) {
  return (
    <section className={`section cta green${sleek ? " cta--sleek" : ""}`}>
      <div className="wrap">
        <span className="eyebrow reveal">Let&apos;s talk food</span>
        <h2 className="h2 reveal">Planning a menu, a café or a dinner party?</h2>
        <div className="reveal" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/contact" className="btn">Get in touch <span>→</span></Link>
          <a href={`https://wa.me/${site.phoneIntl}`} className="btn" target="_blank" rel="noopener noreferrer">WhatsApp <span>↗</span></a>
        </div>
      </div>
    </section>
  );
}

export const photoCount = photos.length;
