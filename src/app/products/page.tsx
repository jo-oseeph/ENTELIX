import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Container, Reveal } from "@/components/ui";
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

      {/* Dark Hero with Semantic H1 */}
      <section className="pt-16 pb-20 md:pt-24 md:pb-28 bg-[#101926] text-white border-b border-white/10">
        <Container>
          <Reveal className="max-w-4xl mx-auto text-center space-y-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Our Products
            </p>

            <h1 className="text-balance text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.14] text-white">
              Proprietary Software Built for Modern Operations.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Proprietary business platforms engineered for multi-branch retail inventory control, counter checkout, and streamlined workforce governance.
            </p>

            <div className="pt-2 flex justify-center">
              <Link
                href="/contact"
                className="group/btn inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-white hover:bg-slate-100 text-[#101926] text-sm font-semibold transition-all"
              >
                <span>Request a Demo</span>
                <span className="w-7 h-7 rounded-full bg-[#101926] text-white flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <ProductsSection hideHeader />
      <ContactCTA />
    </div>
  );
}
