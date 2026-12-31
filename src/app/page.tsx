import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ProductsSection from "@/components/home/ProductsSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhyPartnerSection from "@/components/home/WhyPartnerSection";
import OurApproach from "@/components/home/OurApproach";
import TechStackSection from "@/components/home/TechStackSection";
import ContactCTA from "@/components/home/ContactCTA";
import HomeFAQ from "@/components/home/HomeFAQ";
import { homeFaqs } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";
 
export const metadata: Metadata = buildMetadata({
  title: "Software Development Company in Kenya | Entelix Technologies Limited",
  description:
    "Entelix Technologies Limited engineers custom software, web platforms and mobile applications, delivering integrated technology solutions for businesses in Kenya and beyond.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <ProductsSection />
      <AboutSection />
      <ServicesSection />
      <WhyPartnerSection />
      <OurApproach />
      <TechStackSection />
      <ContactCTA />
      <HomeFAQ />
    </>
  );
}
