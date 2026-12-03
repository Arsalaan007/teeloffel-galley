import type { Metadata } from "next";
import Hours from "@/components/Hours";
import ContactForm from "@/components/ContactForm";
import { PageHero } from "@/components/Sections";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with Teeloffel Galley." };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact us" title={<>Pull up <em>a chair.</em></>} lead="Tell us about your café, your menu or your dinner party." />
      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <span className="eyebrow reveal">Call or write</span>
            <div className="reveal" style={{ marginTop: 28, display: "grid", gap: 10 }}>
              <a className="big-link" href={`tel:+91${site.phone}`}>+91 {site.phone}</a>
              <a className="big-link big-link--sm" href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <ul className="facts reveal" style={{ marginTop: 48 }}>
              <li><span>We&apos;re open</span><span><Hours /></span></li>
              <li>
                <span>Follow</span>
                <span style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                  {site.socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>{s.label}</a>
                  ))}
                </span>
              </li>
            </ul>
          </div>
          <div className="reveal form-card">
            <span className="eyebrow">Send an enquiry</span>
            <div style={{ marginTop: 28 }}><ContactForm /></div>
          </div>
        </div>
      </section>
    </>
  );
}
