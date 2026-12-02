import type { Metadata } from "next";
import Image from "next/image";
import { CTA, PageHero, ServiceList } from "@/components/Sections";
import { offerings } from "@/lib/content";
import { photo } from "@/lib/photos";

export const metadata: Metadata = { title: "Services", description: "Restaurant consultation, catering events and private dining at home." };

const spread = ["cheese-board", "pasta-spread", "mithai-box"];

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Our services" title={<>Good food, <em>well planned.</em></>} />

      <section className="section green">
        <div className="wrap">
          <ServiceList />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <span className="eyebrow reveal">What&apos;s on the table</span>
          <h2 className="h2 reveal">Everything a kitchen <em>needs.</em></h2>
          <ul className="offer reveal">
            {offerings.map((o) => <li key={o}>{o}</li>)}
          </ul>
          <div className="trio">
            {spread.map((n) => {
              const p = photo(n);
              return (
                <figure className="reveal" key={n}>
                  <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 760px) 100vw, 33vw" />
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
