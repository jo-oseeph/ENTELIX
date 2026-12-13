import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Container, Reveal } from "@/components/ui";

const pillars = [
  "Custom architectures designed around verified business requirements",
  "Disciplined engineering standards and rigorous quality assurance",
  "Scalable, maintainable codebases built for long-term reliability",
  "Transparent project roadmaps and proactive client communication",
];

export default function AboutSection() {
  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#E5E7EB] overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Frame (5 cols) */}
          <Reveal className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-[0_12px_32px_rgba(16,25,38,0.06)] bg-[#F5F7FA]">
              <div className="relative h-[360px] sm:h-[420px] w-full">
                <Image
                  src="/hero2.jpg"
                  alt="Entelix Technologies engineering team collaborating on software architecture"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-2xl p-5 border border-[#E5E7EB] shadow-lg">
                <div className="grid grid-cols-2 gap-4 divide-x divide-[#E5E7EB]">
                  <div>
                    <p className="text-xl sm:text-2xl font-bold text-[#0A4FE0]">
                      Enterprise
                    </p>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Reliability &amp; Scale
                    </p>
                  </div>
                  <div className="pl-4">
                    <p className="text-xl sm:text-2xl font-bold text-[#101926]">
                      Full-Cycle
                    </p>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Strategy to Support
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Text Content (7 cols) */}
          <Reveal delay={0.1} className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0A4FE0]">
              About Entelix Technologies
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#101926] tracking-tight leading-tight">
              Software Engineering Built Around Real Business Problems
            </h2>

            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
              Entelix Technologies is a software development agency serving businesses and corporate organizations. We design, build, and deploy high-performance digital systems that streamline operations, automate workflows, and create lasting value.
            </p>

            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              Rather than delivering generic templates, we take a disciplined engineering approach to every engagement—from technical discovery to production deployment and long-term support.
            </p>

            <div className="space-y-3 pt-2">
              {pillars.map((pillar) => (
                <div key={pillar} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0A4FE0] flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#101926]">
                    {pillar}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="group/btn inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#0A4FE0] hover:bg-[#0840B8] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(10,79,224,0.22)] transition-all active:scale-[0.98]"
              >
                <span>About Entelix</span>
                <span className="w-8 h-8 rounded-full bg-white text-[#0A4FE0] flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center px-6 py-3 rounded-full bg-[#F5F7FA] hover:bg-gray-100 text-[#101926] text-sm font-semibold border border-[#E5E7EB] transition-all"
              >
                View Case Studies
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
