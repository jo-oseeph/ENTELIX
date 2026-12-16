import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { Target, Eye } from "lucide-react";
import { Container, Reveal } from "@/components/ui";
import ServicesSection from "@/components/home/ServicesSection";
import WhyPartnerSection from "@/components/home/WhyPartnerSection";
import ContactCTA from "@/components/home/ContactCTA";
import {
  buildMetadata,
  breadcrumbJsonLd,
  aboutPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us — Built to Actually Work",
  description:
    "We are a software company that builds custom web platforms, mobile apps, and business systems engineered around how your business actually runs.",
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

      {/* Dark Hero (no glow, no CTA) */}
      <section className="bg-[#101926] text-white py-16 sm:py-20 md:py-24 lg:py-28 border-b border-white/10">
        <Container>
          <Reveal className="max-w-3xl mx-auto text-center space-y-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              About Us
            </p>

            <h1 className="text-balance text-[2.125rem] sm:text-[2.75rem] md:text-[3.25rem] lg:text-[3.75rem] font-bold tracking-tight leading-[1.12] text-white">
              Built to Actually Work.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Entelix wasn&apos;t founded to just ship websites—it was built to give ambitious companies software they can actually depend on.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Who We Are & Why We Exist */}
      <section className="py-16 sm:py-20 md:py-24 bg-[#F5F7FA] border-b border-[#E5E7EB]">
        <Container>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            <Reveal className="flex">
              <div className="bg-white rounded-[2rem] border border-[#E5E7EB] p-8 sm:p-10 space-y-4 w-full shadow-[0_8px_28px_-10px_rgba(16,25,38,0.06)]">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0A4FE0]">
                  Who We Are
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101926] tracking-tight leading-snug">
                  Software Built Around Your Operations
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                  We are a software company that designs and builds custom web platforms, mobile apps, and business systems engineered around how your organization actually runs—helping teams streamline daily operations, reduce friction, and deliver dependable customer experiences.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="flex">
              <div className="bg-[#101926] text-white rounded-[2rem] border border-white/10 p-8 sm:p-10 space-y-4 w-full shadow-[0_14px_36px_-8px_rgba(16,25,38,0.22)]">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#60A5FA]">
                  Our Origin
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
                  Why We Exist
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  ENTELIX was founded to bridge the gap between business needs and technology. Too many businesses struggle with systems that are expensive, inflexible, or poorly suited to how they operate. We started ENTELIX to build technology around the business, creating reliable and scalable solutions that solve real problems and support long-term growth.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Our Mission & Our Vision (Image Left, Title + Cards Right) */}
      <section className="py-16 sm:py-20 md:py-24 bg-white border-b border-[#E5E7EB]">
        <Container>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative rounded-[2rem] overflow-hidden border border-[#E5E7EB] bg-[#F5F7FA] h-[320px] sm:h-[400px] shadow-[0_14px_36px_-10px_rgba(16,25,38,0.12)]">
                <Image
                  src="/hero2.jpg"
                  alt="Entelix Technologies software engineering workspace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101926]/20 via-transparent to-transparent" />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
              <div className="space-y-2.5">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0A4FE0]">
                  Guiding Purpose
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#101926] tracking-tight leading-tight">
                  Our Mission &amp; Vision
                </h2>
              </div>

              <div className="space-y-4">
                {purposeCards.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-3xl bg-[#F5F7FA] border border-[#E5E7EB] hover:border-[#0A4FE0]/40 p-6 sm:p-7 flex items-start gap-4 transition-colors duration-200"
                    >
                      <div className="w-11 h-11 rounded-2xl bg-[#EBF2FE] text-[#0A4FE0] flex items-center justify-center flex-shrink-0 mt-0.5">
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
              </div>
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
