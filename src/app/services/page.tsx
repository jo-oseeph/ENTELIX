import React from "react";
import type { Metadata } from "next";
import {
  Code2,
  Globe,
  Smartphone,
  Cpu,
  CheckCircle2,
} from "lucide-react";
import { Container, Reveal, PageHero } from "@/components/ui";
import OurApproach from "@/components/home/OurApproach";
import TechStackSection from "@/components/home/TechStackSection";
import ContactCTA from "@/components/home/ContactCTA";
import { services } from "@/data/services";
import {
  buildMetadata,
  breadcrumbJsonLd,
  serviceListJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Software Development & IT Solutions | Entelix Technologies",
  description:
    "Explore our software development, web design, mobile application development, e-commerce, AI integration and business technology services.",
  path: "/services",
  absoluteTitle: true,
});

const iconMap = {
  "custom-software": Code2,
  "web-applications": Globe,
  "mobile-applications": Smartphone,
  "ai-integrations": Cpu,
};

export default function ServicesPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);
  const serviceSchema = serviceListJsonLd(services);

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <PageHero
        title={
          <>
            Technology Solutions Built{" "}
            <span className="sm:block">Around Your Business.</span>
          </>
        }
        description="From custom business software and enterprise systems to mobile apps, corporate websites and e-commerce platforms, we build systems that streamline operations and solve business challenges."
        primaryCta={{ label: "Start a Project", href: "/contact" }}
        secondaryCta={{ label: "See Our Work", href: "/portfolio" }}
      />

      {/* Complete Service Cards (No Per-Card CTAs) */}
      <section className="py-16 md:py-24 bg-white border-b border-[#E5E7EB]">
        <Container>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-stretch">
            {services.map((service, index) => {
              const Icon = iconMap[service.slug];
              return (
                <Reveal
                  key={service.slug}
                  delay={(index % 2) * 0.08}
                  y={24}
                  className="flex"
                >
                  <article className="flex flex-col justify-between w-full rounded-[1.75rem] bg-[#F5F7FA]/75 border border-[#E5E7EB] p-7 sm:p-9 shadow-[0_4px_16px_-6px_rgba(16,25,38,0.05)] hover:shadow-[0_18px_40px_-12px_rgba(16,25,38,0.14)] hover:-translate-y-1 transition-all duration-300">
                    <div className="space-y-5">
                      {/* Top Row: Icon + Category Pill */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-[#101926] text-white flex items-center justify-center shadow-sm">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="inline-flex items-center rounded-full bg-white border border-[#E5E7EB] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0A4FE0]">
                          {service.tag}
                        </span>
                      </div>

                      {/* Title & Overview */}
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#101926] tracking-tight">
                          {service.title}
                        </h2>
                        <p className="text-sm text-[#64748B] leading-relaxed mt-2">
                          {service.overview}
                        </p>
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div className="mt-6 pt-5 border-t border-[#E5E7EB]/80 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <div key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#0A4FE0] flex-shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <OurApproach />

      <TechStackSection />

      <ContactCTA theme="light" singleAction />
    </div>
  );
}
