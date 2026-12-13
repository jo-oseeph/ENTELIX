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
  const activeService = services[activeIndex];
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

        {/* Interactive Split Showcase */}
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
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

          {/* Right: Active Service Detail Panel (7 cols, no per-card CTA) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-white rounded-3xl border border-[#E5E7EB] shadow-[0_8px_30px_rgba(16,25,38,0.04)] p-7 sm:p-10 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0A4FE0]">
                      {activeService.tag}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#EBF2FE] text-[#0A4FE0] flex items-center justify-center">
                      <ActiveIcon className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#101926] tracking-tight">
                      {activeService.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mt-3">
                      {activeService.overview}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    {activeService.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#0A4FE0] flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-[#64748B] leading-relaxed">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Row */}
                <div className="pt-5 border-t border-gray-100 flex flex-wrap gap-2">
                  {activeService.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-mono font-medium text-[#64748B] bg-[#F5F7FA] border border-[#E5E7EB]"
                    >
                      {tech}
                    </span>
                  ))}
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
