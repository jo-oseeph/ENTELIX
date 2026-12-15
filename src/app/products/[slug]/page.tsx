import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Store,
  CalendarCheck,
  AlertCircle,
  Cpu,
  ArrowUpRight,
} from "lucide-react";
import { Container, Card, Reveal } from "@/components/ui";
import HomeFAQ from "@/components/home/HomeFAQ";
import { products, getProductBySlug } from "@/data/products";
import {
  buildMetadata,
  breadcrumbJsonLd,
  softwareApplicationJsonLd,
  faqPageJsonLd,
} from "@/lib/seo";

const iconMap = {
  "entelix-pos": Store,
  entelwork: CalendarCheck,
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return buildMetadata({
    title: `${product.name} - ${product.category}`,
    description: product.overview,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const Icon = iconMap[product.slug];
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: product.name, path: `/products/${product.slug}` },
  ]);

  const softwareSchema = softwareApplicationJsonLd({
    name: product.name,
    description: product.overview,
    slug: product.slug,
    liveUrl: product.liveUrl,
  });
  const faqSchema = faqPageJsonLd(product.faqs);

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="pt-14 pb-20 md:pt-20 md:pb-24 bg-[#101926] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#0A4FE0_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

        <Container className="relative z-10">
          <Reveal className="max-w-4xl mx-auto space-y-6">
            <Link
              href="/#products"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Products</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0A4FE0] text-white flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
                {product.category}
              </span>
              {product.status && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300 font-mono text-[11px] font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  {product.status}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              {product.headline}
            </h1>

            <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-3xl">
              {product.overview}
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href={`/contact?product=${product.slug}`}
                className="group/btn inline-flex items-center justify-between gap-6 px-7 py-4 rounded-2xl bg-[#0A4FE0] hover:bg-[#0840B8] text-white text-sm font-semibold shadow-[0_4px_16px_rgba(10,79,224,0.3)] transition-all duration-200 active:scale-[0.98]"
              >
                <span>{product.demoCtaLabel}</span>
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center group-hover/btn:translate-x-1 transition-transform duration-200">
                  <ArrowRight className="w-4 h-4 text-white" />
                </span>
              </Link>
              <Link
                href="#architecture"
                className="inline-flex items-center justify-center px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/15 text-white text-sm font-semibold border border-white/15 transition-all"
              >
                Explore Architecture
              </Link>
              <a
                href={product.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-200 text-sm font-semibold border border-white/10 transition-all"
              >
                <span>Open Live Portal</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Core Capabilities */}
      <section className="py-20 bg-[#F5F7FA] border-b border-[#E5E7EB]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <Card variant="featured" padding="lg">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A4FE0] mb-2">
                Core Capabilities
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101926] mb-6">
                Built into {product.name}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {product.features.map((feat) => (
                  <div key={feat} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#0A4FE0] flex-shrink-0 mt-1" />
                    <span className="text-sm text-[#64748B] leading-relaxed">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* Challenges Solved */}
      <section className="py-20 md:py-24">
        <Container>
          <div className="max-w-4xl mx-auto space-y-10">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0A4FE0]">
                The Problem
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#101926] tracking-tight">
                Operational Bottlenecks {product.name} Eliminates
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {product.challenges.map((ch) => (
                <Card key={ch.title} variant="white" padding="md">
                  <div className="w-10 h-10 rounded-xl bg-[#EBF2FE] text-[#0A4FE0] flex items-center justify-center mb-4">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#101926] mb-2">
                    {ch.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {ch.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Architecture & Specifications */}
      <section id="architecture" className="py-20 bg-[#F5F7FA] border-y border-[#E5E7EB]">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0A4FE0]">
                Engineering &amp; Workflows
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#101926] tracking-tight">
                How {product.name} Works Under the Hood
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {product.architecturePillars.map((pillar) => (
                <Card key={pillar.title} variant="white" padding="md">
                  <div className="w-10 h-10 rounded-xl bg-[#EBF2FE] text-[#0A4FE0] flex items-center justify-center mb-4">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#101926] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {pillar.description}
                  </p>
                </Card>
              ))}
            </div>

            {/* Specifications */}
            <div className="p-8 rounded-3xl bg-[#101926] text-white space-y-6">
              <div>
                <h3 className="text-xl font-bold">{product.specificationsTitle}</h3>
                <p className="text-xs text-slate-400 mt-1">
                  {product.specificationsSubtitle}
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.name}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10"
                  >
                    <div className="flex justify-between items-baseline mb-1 gap-2">
                      <p className="text-sm font-bold text-white">{spec.name}</p>
                      {spec.badge && (
                        <span className="text-[11px] font-mono font-semibold text-[#60A5FA]">
                          {spec.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {spec.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Product FAQs */}
      <HomeFAQ
        items={product.faqs}
        title={`${product.name} Questions, Answered`}
        description={`Key details on deployment, workflows, and support for ${product.name}.`}
      />

      {/* Bottom CTA */}
      <section className="py-20 bg-[#101926] text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
              Deploy {product.name}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              {product.ctaTitle}
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {product.ctaDescription}
            </p>
            <div className="pt-2">
              <Link
                href={`/contact?product=${product.slug}`}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-2xl bg-[#0A4FE0] hover:bg-[#0840B8] text-white text-sm font-semibold transition-all"
              >
                <span>{product.demoCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
