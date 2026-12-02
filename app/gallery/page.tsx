import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import { CTA, PageHero } from "@/components/Sections";

export const metadata: Metadata = { title: "Gallery", description: "Plates, pastry and events from Teeloffel Galley." };

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title={<>From the <em>pass.</em></>} />
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <Gallery />
        </div>
      </section>
      <CTA />
    </>
  );
}
