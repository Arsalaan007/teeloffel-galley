import type { Metadata } from "next";
import Hours from "@/components/Hours";
import Image from "next/image";
import { CTA, PageHero } from "@/components/Sections";
import { about, site } from "@/lib/content";
import { photo } from "@/lib/photos";

export const metadata: Metadata = { title: "About", description: "Chef Jasirah Dalvi and the story of Teeloffel Galley." };

export default function AboutPage() {
  const portrait = photo("chef-event");
  const award = photo("chef-award");
  const plating = photo("chef-plating");

  return (
    <>
      <PageHero eyebrow="About us" title={<>The teaspoon <em>kitchen.</em></>} />

      <section className="section">
        <div className="wrap about-grid">
          <figure className="about__img reveal">
            <Image src={portrait.src} alt={portrait.alt} width={portrait.w} height={portrait.h} sizes="(max-width: 860px) 100vw, 50vw" />
          </figure>
          <div>
            <span className="eyebrow reveal">{site.chef}</span>
            <p className="reveal" style={{ marginTop: 24 }}>{about.intro}</p>
            <ul className="facts reveal" style={{ marginTop: 40 }}>
              <li><span>Training</span><span>{about.training}</span></li>
              <li><span>Credits</span><span>{about.credits}</span></li>
              <li><span>Hours</span><span><Hours /></span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <p className="quote reveal">&ldquo;{about.belief}&rdquo;</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow reveal">Recognition</span>
            <h2 className="h2 reveal">Food Connoisseurs <em>India Awards.</em></h2>
            <p className="lead reveal">West India Edition.</p>
          </div>
          <div className="about__pair">
            <figure className="reveal">
              <Image src={award.src} alt={award.alt} width={award.w} height={award.h} sizes="(max-width: 860px) 50vw, 25vw" />
            </figure>
            <figure className="reveal">
              <Image src={plating.src} alt={plating.alt} width={plating.w} height={plating.h} sizes="(max-width: 860px) 50vw, 25vw" />
            </figure>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
