import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Code2,
  Globe,
  Smartphone,
  Cpu,
  CheckCircle2,
  Home,
  ChevronRight,
} from "lucide-react";
import { Container, Reveal } from "@/components/ui";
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
  title: "Software Development Services Kenya",
  description:
    "Custom software development services in Kenya: web development services, mobile app development, and practical AI integration services for businesses.",
  path: "/services",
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

      {/* Clean White Centered Hero */}
      <section className="pt-16 pb-20 md:pt-24 md:pb-28 bg-white text-[#101926] border-b border-[#E5E7EB]">
        <Container>
          <Reveal className="max-w-3xl mx-auto text-center space-y-6">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-1.5 text-xs font-medium shadow-[0_2px_10px_rgba(16,25,38,0.06)]"
            >
              <Link
                href="/"
                aria-label="Home"
                className="text-[#64748B] hover:text-[#0A4FE0] transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
              </Link>
              <ChevronRight className="w-3 h-3 text-slate-300" />
              <span className="text-[#0A4FE0] font-semibold">Services</span>
            </nav>

            <h1 className="text-balance text-[2.25rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.75rem] font-bold tracking-tight leading-[1.1] text-[#0A4FE0]">
              Custom Software Built{" "}
              <span className="sm:block">Around Your Business.</span>
            </h1>

            <p className="text-base sm:text-lg font-medium text-[#101926]/80 leading-relaxed max-w-xl mx-auto">
              Web platforms, mobile apps, business systems, and AI integrations — engineered for how modern teams operate.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact"
                className="group/btn inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#0A4FE0] hover:bg-[#0840B8] text-white text-sm font-semibold shadow-[0_6px_20px_-4px_rgba(10,79,224,0.4)] transition-all active:scale-[0.98]"
              >
                <span>Start your project</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
              </Link>
              <Link
                href="/portfolio"
                className="group/btn inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#F5F7FA] hover:bg-[#EBF2FE] text-[#0A4FE0] text-sm font-semibold border border-[#E5E7EB] hover:border-[#0A4FE0]/30 transition-all active:scale-[0.98]"
              >
                <span>View our work</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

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
                  <article className="group bg-white rounded-[2rem] border border-[#0A4FE0]/35 hover:border-[#0A4FE0] shadow-[0_10px_30px_-8px_rgba(16,25,38,0.14)] hover:shadow-[0_20px_44px_-8px_rgba(16,25,38,0.2)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col p-8 sm:p-10 w-full">
                    <div className="space-y-6">
                      {/* Icon */}
                      <div className="w-12 h-12 rounded-2xl bg-[#EBF2FE] text-[#0A4FE0] group-hover:bg-[#0A4FE0] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                        <Icon className="w-6 h-6" />
                      </div>

                      {/* Title & Overview */}
                      <div className="space-y-2.5">
                        <h2 className="text-2xl sm:text-[1.75rem] font-bold text-[#101926] tracking-tight">
                          {service.title}
                        </h2>
                        <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                          {service.overview}
                        </p>
                      </div>

                      {/* Deliverables */}
                      <div className="space-y-2.5 pt-2">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#101926]">
                          What We Deliver
                        </p>
                        <div className="space-y-2">
                          {service.deliverables.map((item) => (
                            <div key={item} className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-[#0A4FE0] flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-[#64748B] leading-snug">
                                {item}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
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
