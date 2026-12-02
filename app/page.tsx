import Image from "next/image";
import Hours from "@/components/Hours";
import Link from "next/link";
import Timeline from "@/components/Timeline";
import Parallax from "@/components/Parallax";
import { CTA, FeatureGrid, PhotoStrip, ServiceList } from "@/components/Sections";
import { site } from "@/lib/content";
import { photo } from "@/lib/photos";

export default function Home() {
  const hero = photo("chef-hazelnut");

  return (
    <>
      {/* 1 — Banner */}
      <section className="hero dark">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow">{site.chef}&apos;s</p>
            <h1 className="hero__title">
              <span className="line"><span>teeloffel</span></span>
              <span className="line"><span><em>galley</em></span></span>
            </h1>
            <p className="hero__tag">{site.tagline}</p>
          </div>
          <figure className="hero__img">
            <Parallax>
              <Image src={hero.src} alt={hero.alt} width={hero.w} height={hero.h} priority sizes="(max-width: 900px) 100vw, 40vw" />
            </Parallax>
          </figure>
        </div>
        <div className="wrap">
          <div className="hero__meta">
            <div><small>We do</small>Restaurant consultation</div>
            <div><small>And</small>Private dining &amp; catering</div>
            <div><small>We&apos;re open</small><Hours /></div>
          </div>
        </div>
      </section>

      {/* 2 — Timeline */}
      <Timeline />

      {/* 3 — Services */}
      <section className="section green" id="services">
        <div className="wrap">
          <span className="eyebrow reveal">Our services</span>
          <h2 className="h2 reveal">What we <em>cook up.</em></h2>
          <ServiceList />
          <div className="section-foot reveal">
            <Link href="/services" className="btn">All services <span>→</span></Link>
          </div>
        </div>
      </section>

      {/* 4 — Features */}
      <section className="section" id="features">
        <div className="wrap">
          <span className="eyebrow reveal">Features</span>
          <h2 className="h2 reveal">In the <em>press.</em></h2>
          <FeatureGrid limit={6} />
          <div className="section-foot reveal">
            <Link href="/features" className="btn">All features <span>→</span></Link>
          </div>
        </div>
      </section>

      <PhotoStrip />
      <CTA />
    </>
  );
}
