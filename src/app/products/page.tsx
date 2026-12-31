import React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import ProductsSection from "@/components/home/ProductsSection";
import ContactCTA from "@/components/home/ContactCTA";
import {
  buildMetadata,
  breadcrumbJsonLd,
  collectionPageJsonLd,
  productListJsonLd,
} from "@/lib/seo";
import { products } from "@/data/products";

export const metadata: Metadata = buildMetadata({
  title: "POS, Inventory & HR Software in Kenya",
  description:
    "Entelix POS for sales and multi-branch inventory management, and Entelwork HR software for leave and approvals. Built for businesses in Kenya.",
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
  const productList = productListJsonLd(products);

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productList) }}
      />

      <PageHero
        title="Software Built for Modern Business Needs"
        description="We build innovative software products designed to solve real-world problems, simplify processes and create lasting value across industries."
      />

      <ProductsSection hideHeader />
      <ContactCTA />
    </div>
  );
}
