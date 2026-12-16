import React from "react";
import type { Metadata } from "next";
import { Container, Reveal } from "@/components/ui";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import ContactCTA from "@/components/home/ContactCTA";
import { projects } from "@/data/projects";
import {
  buildMetadata,
  breadcrumbJsonLd,
  collectionPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Custom Software Development Projects & Case Studies",
  description:
    "Explore custom software development projects, web application projects, and software development case studies built by Entelix Technologies.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
  ]);
  const collection = collectionPageJsonLd({
    name: "Entelix Technologies Portfolio",
    description:
      "Production web applications, marketplaces, AI platforms, and custom software systems engineered by Entelix Technologies.",
    path: "/portfolio",
  });

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }}
      />

      {/* Header */}
      <section className="pt-14 pb-16 md:pt-18 md:pb-20 bg-[#F5F7FA] border-b border-[#E5E7EB]">
        <Container>
          <Reveal className="max-w-3xl mx-auto text-center space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0A4FE0]">
              Our Portfolio
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#101926] tracking-tight leading-tight">
              Projects Built for Real Businesses
            </h1>
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl mx-auto">
              Explore our verified portfolio of web applications, digital platforms, and custom systems deployed in production.
            </p>
          </Reveal>
        </Container>
      </section>

      <PortfolioGrid projects={projects} />

      <ContactCTA />
    </div>
  );
}
