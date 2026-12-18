import React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import ProductsSection from "@/components/home/ProductsSection";
import ContactCTA from "@/components/home/ContactCTA";
import { buildMetadata, breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Business Software Solutions Kenya",
  description:
    "Explore business software solutions in Kenya by Entelix Technologies, including retail software (Entelix POS) and workforce management software (Entelwork).",
  path: "/products",
});

export default function ProductsPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
  ]);
  const collection = collectionPageJsonLd({
    name: "Business Software Solutions Kenya",
    description:
      "Explore business software solutions in Kenya by Entelix Technologies, including retail software and workforce management software.",
    path: "/products",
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
        title="Proprietary Software Built for Modern Operations."
        description="Proprietary business platforms engineered for multi-branch retail inventory control, counter checkout, and streamlined workforce governance."
      />

      <ProductsSection hideHeader />
      <ContactCTA />
    </div>
  );
}
