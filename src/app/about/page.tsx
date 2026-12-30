import React from "react";
import type { Metadata } from "next";
import { Target, Eye } from "lucide-react";
import { Container, Reveal, PageHero } from "@/components/ui";
import SystemOrchestration from "@/components/home/SystemOrchestration";
import ServicesSection from "@/components/home/ServicesSection";
import WhyPartnerSection from "@/components/home/WhyPartnerSection";
import ContactCTA from "@/components/home/ContactCTA";
import {
  buildMetadata,
  breadcrumbJsonLd,
  aboutPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Entelix Technologies Kenya",
  description:
    "Learn about Entelix Technologies in Kenya—our mission, why we exist, and how we build custom web, mobile, and business software.",
  path: "/about",
});

const purposeCards = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To build practical, reliable software that helps businesses operate better and grow with confidence.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be the technology partner businesses turn to for solutions that actually work.",
  },
];

export default function AboutPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);
  const aboutSchema = aboutPageJsonLd();

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      <PageHero
        pill="About Us"
        compact
        title={
          <>
            Software for{" "}
            <span className="sm:block">Better Business Operations.</span>
          </>
        }
        description="We build business software, web platforms, and mobile apps that streamline operations and connect your business systems, integrating AI and third-party services for organizations in Kenya and global markets."
        primaryCta={{ label: "Talk to Us", href: "/contact" }}
        secondaryCta={{ label: "Explore Products", href: "/products" }}
      />

      {/* Our Craft Statement */}
      <section className="py-14 sm:py-16 md:py-20 bg-white border-b border-[#E5E7EB]">
        <Container>
          <Reveal className="max-w-3xl lg:mx-auto text-left lg:text-center space-y-4">
            <p className="text-lg sm:text-xl md:text-[1.35rem] font-medium text-[#101926] leading-relaxed tracking-tight">
              Good software starts with understanding how people actually work. We study the problem, design with purpose, and keep refining until the product feels simple to use. Our name is on it long after launch, so we build it properly.
            </p>
            <p className="text-lg sm:text-xl md:text-[1.35rem] font-bold text-[#0A4FE0] tracking-tight">
              This is our craft.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Who We Are (Left) + System Orchestration (Right) */}
      <section className="py-16 sm:py-20 md:py-24 bg-white border-b border-[#E5E7EB]">
        <Container>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <div className="inline-flex flex-col items-start">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0A4FE0]">
                  Who We Are
                </span>
                <span className="mt-1.5 h-[2px] w-8 rounded-full bg-[#0A4FE0]" />
              </div>

              <h2 className="text-balance text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-[#101926] tracking-tight leading-[1.15]">
                Technology With Purpose.
              </h2>

              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
                We believe technology is most valuable when it solves real problems. At Entelix, we combine engineering, creativity and business understanding to build solutions that simplify operations, address emerging needs and create new opportunities.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <SystemOrchestration />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Why We Exist (Left) + Mission & Vision Cards (Right) */}
      <section className="py-16 sm:py-20 md:py-24 bg-[#F5F7FA] border-b border-[#E5E7EB]">
        <Container>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-5 space-y-5">
              <div className="inline-flex flex-col items-start">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0A4FE0]">
                  Why We Exist
                </span>
                <span className="mt-1.5 h-[2px] w-8 rounded-full bg-[#0A4FE0]" />
              </div>

              <h2 className="text-balance text-3xl sm:text-4xl font-bold text-[#101926] tracking-tight leading-[1.15]">
                Built to Bridge Business Operations and Technology.
              </h2>

              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                Too many organizations struggle with software that is rigid, disconnected, or poorly suited to how their teams actually work. Entelix was started to engineer practical, reliable systems around real operational needs—supporting long-term efficiency and growth.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-4">
              {purposeCards.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-[1.75rem] bg-white border border-[#E5E7EB] p-7 sm:p-8 flex items-start gap-5 shadow-[0_4px_16px_-6px_rgba(16,25,38,0.05)] hover:shadow-[0_16px_36px_-12px_rgba(16,25,38,0.12)] transition-shadow duration-300"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-[#101926] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-lg sm:text-xl font-bold text-[#101926] tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </Container>
      </section>

      <ServicesSection />

      <WhyPartnerSection />

      <ContactCTA theme="light" singleAction />
    </div>
  );
}
