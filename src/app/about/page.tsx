import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Target,
  Eye,
  Heart,
  Code2,
  Globe,
  Smartphone,
  Cpu,
  Layers,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { Container, SectionHeader, Reveal } from "@/components/ui";
import ContactCTA from "@/components/home/ContactCTA";
import { services } from "@/data/services";
import {
  buildMetadata,
  breadcrumbJsonLd,
  aboutPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us — Story & Engineering Standards",
  description:
    "Founded in 2024, Entelix Technologies engineers custom software, web and mobile applications, AI integrations, Entelix POS, and Entelwork.",
  path: "/about",
});

const serviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "custom-software": Code2,
  "web-applications": Globe,
  "mobile-applications": Smartphone,
  "ai-integrations": Cpu,
};

const storyPillars = [
  {
    title: "Built for Real Workflows",
    detail: "Engineered around how teams actually operate.",
  },
  {
    title: "Long-Term Accountability",
    detail: "Full ownership from architecture through production support.",
  },
];

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To empower businesses and organizations through high-performance digital solutions that drive operational efficiency, clarity, and lasting value.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be a trusted software engineering partner for organizations across East Africa and globally, known for technical reliability.",
  },
  {
    icon: Heart,
    title: "Core Values",
    description:
      "Engineering integrity, transparent communication, clean code, and human-centered design define every system we build and deploy.",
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

      {/* Dark Futuristic Hero */}
      <section className="pt-16 pb-20 md:pt-24 md:pb-28 bg-[#101926] text-white border-b border-white/10">
        <Container>
          <Reveal className="max-w-4xl mx-auto text-center space-y-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              About Us
            </p>

            <h1 className="text-balance text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.14] text-white">
              Engineering Software Built to Last.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
              We engineer custom software, digital platforms, and proprietary business products that simplify operations, accelerate growth, and deliver lasting reliability.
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

      {/* Our Story */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E5E7EB]">
        <Container>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <Reveal>
              <div className="relative rounded-[2rem] overflow-hidden border border-[#E5E7EB] bg-[#F5F7FA] h-[340px] sm:h-[390px] shadow-[0_20px_50px_-15px_rgba(16,25,38,0.12)]">
                <Image
                  src="/hero2.jpg"
                  alt="Entelix Technologies engineering workspace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101926]/20 via-transparent to-transparent" />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-[#0A4FE0]">
                  Our Story
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#101926] tracking-tight leading-tight">
                  Bridging Vision and Dependable Software.
                </h2>
              </div>

              <p className="text-base text-[#64748B] leading-relaxed">
                Started in 2024, we bridge the gap between ambitious business ideas and production-grade software—replacing rigid templates with clean, reliable systems built around real operations.
              </p>

              <div className="space-y-3 pt-2">
                {storyPillars.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#F5F7FA] border border-[#E5E7EB] hover:border-[#0A4FE0]/40 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-4 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#0A4FE0] flex-shrink-0" />
                      <h3 className="text-sm font-bold text-[#101926]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#64748B] sm:text-right">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 md:py-24 bg-[#F5F7FA] border-b border-[#E5E7EB]">
        <Container>
          <Reveal>
            <SectionHeader
              badge="Guiding Principles"
              title="What Drives Our Engineering Standards"
              description="Every engagement is built around clarity, technical discipline, and lasting value."
              className="mb-10 md:mb-12"
            />
          </Reveal>

          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 lg:gap-8">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={idx * 0.08} y={24} className="flex">
                  <div className="bg-white rounded-[2rem] border border-[#E5E7EB] hover:border-[#0A4FE0]/50 shadow-[0_10px_30px_-8px_rgba(16,25,38,0.1)] hover:-translate-y-1.5 transition-all duration-300 p-8 w-full">
                    <div className="w-11 h-11 rounded-2xl bg-[#EBF2FE] text-[#0A4FE0] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-[#101926] mb-2.5">
                      {v.title}
                    </h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* What We Do & Proprietary Platforms */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <Reveal className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-[#0A4FE0]">
                  What We Do
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#101926] tracking-tight">
                  Core Engineering Services
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed max-w-xl">
                  From custom enterprise software to practical AI automation, we design and deliver reliable systems end to end.
                </p>
              </div>

              <ul className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                {services.map((service) => {
                  const Icon = serviceIcons[service.slug] || Code2;
                  return (
                    <li
                      key={service.slug}
                      className="flex items-center gap-4 py-4"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#EBF2FE] text-[#0A4FE0] flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-base font-semibold text-[#101926]">
                        {service.title}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-2">
                <Link
                  href="/services"
                  className="group/btn inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#0A4FE0] hover:bg-[#0840B8] text-white text-sm font-semibold transition-all"
                >
                  <span>Learn More</span>
                  <span className="w-7 h-7 rounded-full bg-white text-[#0A4FE0] flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-[2rem] bg-[#101926] text-white p-8 space-y-6 shadow-[0_14px_36px_-8px_rgba(16,25,38,0.22)]">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-white/60">
                    Our Products
                  </p>
                  <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 text-[#0A4FE0] flex items-center justify-center">
                    <Layers className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Proprietary Products Built for Operations
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Beyond bespoke engineering, we build and maintain ready-to-deploy software products used by modern teams.
                  </p>
                </div>

                <div className="space-y-3">
                  <a
                    href="https://entelpos.entelix.co.ke"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 p-4 transition-all"
                  >
                    <div>
                      <p className="text-sm font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                        Entelix POS
                      </p>
                      <p className="text-xs text-slate-400">
                        Retail point-of-sale &amp; inventory management
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white flex-shrink-0 transition-colors" />
                  </a>

                  <a
                    href="https://entelwork.entelix.co.ke"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 p-4 transition-all"
                  >
                    <div>
                      <p className="text-sm font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                        Entelwork
                      </p>
                      <p className="text-xs text-slate-400">
                        Workforce scheduling &amp; leave management
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white flex-shrink-0 transition-colors" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <ContactCTA />
    </div>
  );
}
