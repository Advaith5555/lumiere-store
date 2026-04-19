import { Hero } from "@/components/sections/Hero";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { CategoryGrid } from "@/components/sections/CategoryGrid";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { StoryFeature } from "@/components/sections/StoryFeature";
import { TrustRow } from "@/components/sections/TrustRow";
import { Testimonials } from "@/components/sections/Testimonials";
import { Newsletter } from "@/components/sections/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <ManifestoSection />
      <FeaturedProducts />
      <CategoryGrid />
      <StoryFeature />
      <TrustRow />
      <Testimonials />
      <Newsletter />
    </>
  );
}
