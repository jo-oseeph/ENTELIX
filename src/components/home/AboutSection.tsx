import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Reveal } from "@/components/ui";
import SystemOrchestration from "@/components/home/SystemOrchestration";

export default function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#E5E7EB] relative overflow-hidden">
      <Container>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Title + Description */}
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-[2px] rounded-full bg-[#0A4FE0]" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0A4FE0]">
                Who We Are
              </span>
            </div>

            <h2 className="text-balance text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#101926] tracking-tight leading-[1.15]">
              A Software Company Built for Long-Term Operational Reliability.
            </h2>

            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
              Entelix Technologies designs, engineers, and maintains production software for organizations that rely on dependable systems every day. Across custom software, mobile applications, web platforms, AI integrations, and cloud infrastructure, we focus on engineering practical solutions that simplify operations and scale with your business.
            </p>

            <div className="pt-1">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#101926] hover:bg-[#1E293B] text-white text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(16,25,38,0.28)] transition-all duration-200 active:scale-[0.98]"
              >
                <span>Work With Us</span>
                <span className="w-8 h-8 rounded-full bg-white text-[#101926] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </Reveal>

          {/* Right Column: System Orchestration */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <SystemOrchestration />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
