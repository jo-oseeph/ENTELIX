import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Code2,
  Globe,
  Smartphone,
  Cpu,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Container, Reveal } from "@/components/ui";
import ContactCTA from "@/components/home/ContactCTA";
import HomeFAQ from "@/components/home/HomeFAQ";
import { services } from "@/data/services";
import { servicesFaqs } from "@/data/faqs";
import {
  buildMetadata,
  breadcrumbJsonLd,
  serviceListJsonLd,
  faqPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Custom Software & App Development Services",
  description:
    "Custom software development, Next.js web applications, iOS and Android mobile apps, and practical AI integrations engineered by Entelix Technologies.",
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
  const faqSchema = faqPageJsonLd(servicesFaqs);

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Dark Futuristic Hero */}
      <section className="pt-16 pb-20 md:pt-24 md:pb-28 bg-[#101926] text-white border-b border-white/10">
        <Container>
          <Reveal className="max-w-4xl mx-auto text-center space-y-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Our Services
            </p>

            <h1 className="text-balance text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.14] text-white">
              Software Engineering Built for Modern Businesses.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
              We partner with organizations to design, build, and maintain custom software, web applications, mobile apps, and practical AI integrations.
            </p>

            <div className="pt-2 flex justify-center">
              <Link
                href="/contact"
                className="group/btn inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-white hover:bg-slate-100 text-[#101926] text-sm font-semibold transition-all"
              >
                <span>Start a Project</span>
                <span className="w-7 h-7 rounded-full bg-[#101926] text-white flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Complete Service Cards (No Per-Card CTAs) */}
      <section className="py-16 md:py-24 bg-white">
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
                  <article className="group bg-white rounded-[2rem] border border-[#0A4FE0]/35 hover:border-[#0A4FE0] shadow-[0_10px_30px_-8px_rgba(16,25,38,0.14)] hover:shadow-[0_20px_44px_-8px_rgba(16,25,38,0.2)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between p-8 sm:p-10 w-full">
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

      <HomeFAQ
        items={servicesFaqs}
        title="Engineering Services FAQ"
        description="Answers on our technology stack, M-Pesa integrations, timelines, and ongoing support."
      />

      <ContactCTA />
    </div>
  );
}
