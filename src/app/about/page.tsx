import React from "react";
import type { Metadata } from "next";
import {
  Compass,
  Code2,
  ShieldCheck,
  Sparkles,
  Handshake,
  TrendingUp,
} from "lucide-react";
import { Container, Reveal, PageHero, SectionHeader } from "@/components/ui";
import SystemOrchestration from "@/components/home/SystemOrchestration";
import PurposeCards from "@/components/home/PurposeCards";

const coreValues = [
  {
    number: "01",
    icon: Compass,
    title: "Purpose-Driven Thinking",
    description:
      "We first understand what needs to be solved. We build with a clear reason, focusing on solutions that make a meaningful difference.",
  },
  {
    number: "02",
    icon: Code2,
    title: "Engineering Excellence",
    description:
      "We believe in doing things well. We focus on quality, careful planning and building solutions that work as intended.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Reliability and Accountability",
    description:
      "We take ownership of our work, honour our commitments and build solutions people can depend on.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Research and Innovation",
    description:
      "We stay curious about what is changing in technology. We study new ideas, explore emerging tools and test better approaches, turning what we learn into useful solutions.",
  },
  {
    number: "05",
    icon: Handshake,
    title: "Integrity and Trust",
    description:
      "We value transparency, honest communication and responsible relationships with our clients and partners.",
  },
  {
    number: "06",
    icon: TrendingUp,
    title: "Lasting Impact",
    description:
      "We measure our work by the value it creates and the difference it makes beyond delivery.",
  },
];
import ServicesSection from "@/components/home/ServicesSection";
import WhyPartnerSection from "@/components/home/WhyPartnerSection";
import ContactCTA from "@/components/home/ContactCTA";
import {
  buildMetadata,
  breadcrumbJsonLd,
  aboutPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Entelix Technologies | Our Company & Expertise",
  description:
    "Learn about Entelix Technologies Limited, a technology company delivering software engineering, digital platforms and integrated solutions for organisations in Kenya and globally.",
  path: "/about",
  absoluteTitle: true,
});

export default function AboutPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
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
        title="Building the Systems Behind Everyday Business."
        description="We are a Kenyan software company building business software, digital platforms and integrated systems. We bring together technical expertise and business understanding to solve real-world challenges and deliver lasting value to organisations in Kenya and beyond."
        primaryCta={{ label: "Talk to Us", href: "/contact" }}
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
                Bridging the Gap Between Business Needs and Technology.
              </h2>

              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                Businesses need technology that works around their operations, not systems that force them to change how they work. We exist to engineer practical, reliable solutions that address real challenges, simplify complex processes and support long-term business performance.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <PurposeCards surface="white" />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Our Values */}
      <section className="py-16 sm:py-20 md:py-24 bg-white border-b border-[#E5E7EB]">
        <Container>
          <Reveal>
            <SectionHeader
              badge="Our Values"
              title="The Principles Behind Every Build"
              description="The principles that guide how we think, build and work."
              className="mb-12 md:mb-14"
            />
          </Reveal>

          <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {coreValues.map((value, idx) => {
              const Icon = value.icon;
              return (
                <Reveal
                  key={value.number}
                  delay={(idx % 3) * 0.06}
                  y={20}
                  className="flex"
                >
                  <article className="w-full rounded-[1.75rem] bg-[#F5F7FA]/80 hover:bg-white border border-[#E5E7EB] p-7 sm:p-8 flex flex-col justify-between shadow-[0_4px_16px_-6px_rgba(16,25,38,0.05)] hover:shadow-[0_18px_40px_-12px_rgba(16,25,38,0.12)] hover:-translate-y-1 transition-all duration-300">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-6">
                        <div className="w-11 h-11 rounded-2xl bg-[#101926] text-white flex items-center justify-center shadow-sm">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#0A4FE0]">
                          {value.number}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-[#101926] tracking-tight mb-2.5">
                        {value.title}
                      </h3>

                      <p className="text-sm text-[#64748B] leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <ServicesSection />

      <WhyPartnerSection />

      <ContactCTA theme="light" singleAction />
    </div>
  );
}
