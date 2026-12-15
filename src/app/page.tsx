import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ProductsSection from "@/components/home/ProductsSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import ServicesSection from "@/components/home/ServicesSection";
// import AboutSection from "@/components/home/AboutSection";
import WhyPartnerSection from "@/components/home/WhyPartnerSection";
import OurApproach from "@/components/home/OurApproach";
import TechStackSection from "@/components/home/TechStackSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ContactCTA from "@/components/home/ContactCTA";
import HomeFAQ from "@/components/home/HomeFAQ";
import { homeFaqs } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";
 
export const metadata: Metadata = buildMetadata({
  title: "Entelix Technologies | Custom Software & Digital Solutions in Kenya",
  description:
    "Entelix Technologies builds custom software, web applications, mobile apps, AI integrations, Entelix POS, and Entelwork for growing businesses in Kenya.",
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
      {/* <AboutSection /> */}
      <WhyPartnerSection />
      <OurApproach />
      <TechStackSection />
      <TestimonialsSection />
      <ContactCTA />
      <HomeFAQ />
    </>
  );
}
