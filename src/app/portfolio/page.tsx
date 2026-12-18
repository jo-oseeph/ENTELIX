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

      <PageHero
        title="Projects Built for Real Businesses."
        description="Explore our verified portfolio of web applications, digital platforms, and custom systems deployed in production."
      />

      <PortfolioGrid projects={projects} />

      <ContactCTA />
    </div>
  );
}
