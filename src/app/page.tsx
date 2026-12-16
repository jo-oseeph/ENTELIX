import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ProductsSection from "@/components/home/ProductsSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhyPartnerSection from "@/components/home/WhyPartnerSection";
import OurApproach from "@/components/home/OurApproach";
import TechStackSection from "@/components/home/TechStackSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ContactCTA from "@/components/home/ContactCTA";
import HomeFAQ from "@/components/home/HomeFAQ";
import { homeFaqs } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";
 
export const metadata: Metadata = buildMetadata({
  title: "Entelix Technologies | Software Development Company in Kenya",
  description:
    "Software development company in Kenya building custom software, web applications, mobile apps, and practical technology solutions for businesses.",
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
      <PortfolioSection />
      <ServicesSection />
      <WhyPartnerSection />
      <OurApproach />
      <TechStackSection />
      <TestimonialsSection />
      <ContactCTA />
      <HomeFAQ />
    </>
  );
}
