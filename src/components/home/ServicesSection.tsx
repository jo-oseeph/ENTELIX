'use client';

import React, { useState } from "react";
import Link from "next/link";
import {
  Code2,
  Globe,
  Smartphone,
  Cpu,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Container, SectionHeader, Reveal } from "@/components/ui";
import { services } from "@/data/services";

const iconMap = {
  "custom-software": Code2,
  "web-applications": Globe,
  "mobile-applications": Smartphone,
  "ai-integrations": Cpu,
};

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex] ?? services[0];
  const ActiveIcon = iconMap[activeService.slug];

  return (
    <section
      id="services"
      className="py-16 md:py-24 bg-[#F5F7FA] border-b border-[#E5E7EB] relative overflow-hidden"
    >
      <Container>
        <Reveal>
          <SectionHeader
            badge="Engineering Services"
            title="What We Build Beyond Our Products"
            description="Select a discipline to explore how our engineering team designs, builds, and ships custom software."
            className="mb-10 md:mb-12"
          />
        </Reveal>

        {/* Mobile & Tablet: Modern Inline Accordion (keeps details directly in view) */}
        <div className="max-w-2xl mx-auto space-y-3 lg:hidden">
          {services.map((service, index) => {
            const Icon = iconMap[service.slug];
            const isActive = index === activeIndex;

            return (
              <div
                key={service.slug}
                className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                  isActive
                    ? "bg-white border-[#0A4FE0]/50 shadow-[0_8px_24px_rgba(16,25,38,0.06)]"
                    : "bg-white/80 border-[#E5E7EB]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isActive ? -1 : index)}
                  aria-expanded={isActive}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3.5 cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#0A4FE0] text-white"
                          : "bg-[#EBF2FE] text-[#0A4FE0]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                        0{index + 1} · {service.tag}
                      </span>
                      <h3 className="text-base font-bold tracking-tight text-[#101926] truncate">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <ChevronDown
                    className={`w-4 h-4 text-[#64748B] flex-shrink-0 transition-transform duration-300 ${
                      isActive ? "rotate-180 text-[#0A4FE0]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-5 pt-1 sm:px-5 sm:pb-6 space-y-4 border-t border-gray-100">
                        <p className="text-sm text-[#64748B] leading-relaxed pt-3">
                          {service.overview}
                        </p>
                        <div className="space-y-2">
                          {service.deliverables.map((item) => (
                            <div key={item} className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-[#0A4FE0] flex-shrink-0 mt-0.5" />
                              <span className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                                {item}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Desktop: Interactive Split Showcase */}
        <div className="hidden lg:grid max-w-6xl mx-auto lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Service Selector List (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-3">
            {services.map((service, index) => {
              const Icon = iconMap[service.slug];
              const isActive = index === activeIndex;

              return (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group text-left rounded-2xl p-4 sm:p-5 border transition-all duration-200 cursor-pointer flex items-center gap-3.5 ${
                    isActive
                      ? "bg-white border-[#0A4FE0]/50 shadow-[0_8px_24px_rgba(16,25,38,0.06)]"
                      : "bg-white/60 border-[#E5E7EB] hover:bg-white hover:border-[#CBD5E1]"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                      isActive
                        ? "bg-[#0A4FE0] text-white"
                        : "bg-[#EBF2FE] text-[#0A4FE0]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      0{index + 1} · {service.tag}
                    </span>
                    <h3
                      className={`text-sm sm:text-base font-bold tracking-tight truncate ${
                        isActive ? "text-[#101926]" : "text-[#101926]/80"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Service Detail Panel (7 cols, no per-card CTA or tech tags) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={(activeService ?? services[0]).slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-white rounded-3xl border border-[#E5E7EB] shadow-[0_8px_30px_rgba(16,25,38,0.04)] p-7 sm:p-10 flex flex-col justify-center space-y-6"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0A4FE0]">
                      {(activeService ?? services[0]).tag}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#EBF2FE] text-[#0A4FE0] flex items-center justify-center">
                      <ActiveIcon className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#101926] tracking-tight">
                      {(activeService ?? services[0]).title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mt-3">
                      {(activeService ?? services[0]).overview}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    {(activeService ?? services[0]).deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#0A4FE0] flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-[#64748B] leading-relaxed">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Ensure all 4 services remain indexable in SSR HTML */}
        <div className="sr-only">
          {services.map((service) => (
            <div key={service.slug}>
              <h3>{service.title}</h3>
              <p>{service.overview}</p>
            </div>
          ))}
        </div>

        {/* Single View More Button */}
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="group/all inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#101926] hover:bg-[#1A2638] text-white text-sm font-semibold transition-all shadow-sm active:scale-[0.98]"
          >
            <span>View More</span>
            <span className="w-8 h-8 rounded-full bg-white text-[#101926] flex items-center justify-center group-hover/all:translate-x-0.5 transition-transform duration-200">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
