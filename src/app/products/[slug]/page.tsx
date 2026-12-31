import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Cpu,
} from "lucide-react";
import { Container, Card, PageHero } from "@/components/ui";
import HomeFAQ from "@/components/home/HomeFAQ";
import EntelixPosLanding from "@/components/products/EntelixPosLanding";
import EntelworkLanding from "@/components/products/EntelworkLanding";
import { products, getProductBySlug } from "@/data/products";
import {
  buildMetadata,
  breadcrumbJsonLd,
  softwareApplicationJsonLd,
  faqPageJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

const seoDescriptions: Record<string, string> = {
  "entelix-pos":
    "Entelix POS keeps sales, stock and multi-branch inventory in one accurate record. Point of sale software for retail businesses in Kenya.",
  entelwork:
    "Entelwork manages employee leave, approvals and team availability in one place. Leave management software for organisations in Kenya.",
};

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
    description: seoDescriptions[product.slug] ?? product.cardDescription,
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
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: product.name, path: `/products/${product.slug}` },
  ]);

  const softwareSchema = softwareApplicationJsonLd({
    name: product.name,
    description: seoDescriptions[product.slug] ?? product.cardDescription,
    slug: product.slug,
    liveUrl: product.liveUrl,
    category: product.category,
  });
  const faqSchema = faqPageJsonLd(product.faqs);

  if (product.slug === "entelix-pos") {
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
        <EntelixPosLanding />
      </div>
    );
  }

  if (product.slug === "entelwork") {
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
        <EntelworkLanding />
      </div>
    );
  }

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

      <PageHero
        title={product.headline}
        description={product.shortDescription}
        status={product.status}
        primaryCta={{
          label: product.demoCtaLabel,
          href: `/contact?product=${product.slug}`,
        }}
        secondaryCta={{
          label: "View Live",
          href: product.liveUrl,
          external: true,
        }}
      />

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
                className="group/btn inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-white hover:bg-slate-100 text-[#101926] text-sm font-semibold transition-all active:scale-[0.98]"
              >
                <span>{product.demoCtaLabel}</span>
                <span className="w-7 h-7 rounded-full bg-[#101926] text-white flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform duration-200">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
