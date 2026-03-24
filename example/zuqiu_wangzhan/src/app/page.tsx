import { Header, Footer } from "@/components/layout";
import {
  HeroSection,
  WhatWeDoSection,
  WhyFootballSection,
  SolutionsPreviewSection,
  AudienceSection,
  ProductPreviewSection,
  CaseStudiesPreviewSection,
  InsightsPreviewSection,
  ContactCTASection,
} from "@/components/sections";
import { Testimonials, LogoWall } from "@/components/sections";
import { testimonials, partnerLogos } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <LogoWall logos={partnerLogos} />
        <WhatWeDoSection />
        <WhyFootballSection />
        <SolutionsPreviewSection />
        <AudienceSection />
        <ProductPreviewSection />
        <Testimonials testimonials={testimonials} />
        <CaseStudiesPreviewSection />
        <InsightsPreviewSection />
        <ContactCTASection />
      </main>
      <Footer />
    </>
  );
}
