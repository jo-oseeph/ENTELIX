import React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import ContactCTA from "@/components/home/ContactCTA";
import { projects } from "@/data/projects";
import {
  buildMetadata,
  breadcrumbJsonLd,
  collectionPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Our Projects & Case Studies | Entelix Technologies Limited",
  description:
    "Explore projects showcasing our work in software development, web platforms, mobile applications and business technology solutions.",
  path: "/portfolio",
  absoluteTitle: true,
});

export default function PortfolioPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Work", path: "/portfolio" },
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

      <PageHero
        title="Projects Built for Real Businesses."
        description="Explore a selection of our recent work, featuring web applications, digital platforms and custom software solutions developed for real-world business needs."
      />

      <PortfolioGrid projects={projects} />

      <ContactCTA />
    </div>
  );
}
