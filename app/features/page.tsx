import type { Metadata } from "next";
import { CTA, FeatureGrid, PageHero } from "@/components/Sections";

export const metadata: Metadata = { title: "Features", description: "Press features and published recipes by Chef Jasirah Dalvi." };

export default function FeaturesPage() {
  return (
    <>
      <PageHero eyebrow="Features" title={<>In the <em>press.</em></>} lead="Stories, recipes and openings featured across Indian food and hospitality media." />
      <section className="section">
        <div className="wrap">
          <FeatureGrid />
        </div>
      </section>
      <CTA />
    </>
  );
}
