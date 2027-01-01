import React from "react";
import Link from "next/link";
import {
  Code2,
  Globe,
  Smartphone,
  Cpu,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Container, SectionHeader, Reveal } from "@/components/ui";
import { services } from "@/data/services";

const iconMap = {
  "custom-software": Code2,
  "web-applications": Globe,
  "mobile-applications": Smartphone,
  "ai-integrations": Cpu,
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-16 md:py-24 bg-white border-b border-[#E5E7EB] relative overflow-hidden"
    >
      <Container>
        <Reveal>
          <SectionHeader
            badge="What We Build"
            title="Software Solutions Built for Business Operations"
            description="We design and develop business software, web platforms and mobile applications tailored to your needs."
            className="mb-10 md:mb-12"
          />
        </Reveal>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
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
                      <h3 className="text-xl sm:text-2xl font-bold text-[#101926] tracking-tight">
                        {service.title}
                      </h3>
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

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="group/all inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#101926] hover:bg-[#1E293B] text-white text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(16,25,38,0.28)] transition-all duration-200 active:scale-[0.98]"
          >
            <span>Start Your Project</span>
            <span className="w-8 h-8 rounded-full bg-white text-[#101926] flex items-center justify-center group-hover/all:translate-x-0.5 transition-transform duration-200">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
