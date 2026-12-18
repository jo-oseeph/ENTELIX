import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Store, CalendarCheck } from "lucide-react";
import { Container, SectionHeader, Reveal } from "@/components/ui";
import { products } from "@/data/products";

const iconMap = {
  "entelix-pos": Store,
  entelwork: CalendarCheck,
};

export default function ProductsSection({
  hideHeader = false,
}: {
  hideHeader?: boolean;
}) {
  return (
    <section
      id="products"
      className="pt-10 pb-16 md:pt-14 md:pb-20 bg-[#F5F7FA] border-y border-[#E5E7EB] relative overflow-hidden"
    >
      <Container>
        {!hideHeader && (
          <Reveal>
            <SectionHeader
              badge="Our Solutions"
              title="Products Built for Real Operations"
              description="Proprietary platforms engineered for reliable, everyday business operations."
              className="mb-10 md:mb-12"
            />
          </Reveal>
        )}

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {products.map((product, index) => {
            const Icon = iconMap[product.slug];
            return (
              <Reveal
                key={product.slug}
                delay={index * 0.1}
                y={28}
                className="flex"
              >
                <div className="group bg-white rounded-3xl border border-[#0A4FE0]/40 shadow-[0_4px_20px_rgba(16,25,38,0.03)] hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(16,25,38,0.08)] transition-all duration-300 flex flex-col justify-between p-8 sm:p-10 min-h-[380px] w-full">
                  <div className="space-y-6">
                    {/* Category & Status */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#0A4FE0] flex-shrink-0" />
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0A4FE0]">
                          {product.category}
                        </span>
                      </div>
                      {product.status && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-mono text-[10px] font-semibold uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                          {product.status}
                        </span>
                      )}
                    </div>

                    {/* Title & Short Description */}
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#101926] tracking-tight">
                        {product.name}
                      </h3>
                      <p className="text-sm text-[#64748B] leading-relaxed mt-2">
                        {product.cardDescription}
                      </p>
                    </div>

                    {/* Short Capabilities */}
                    <div className="space-y-2 pt-1">
                      {product.cardFeatures.map((feat) => (
                        <div key={feat} className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#0A4FE0] flex-shrink-0" />
                          <span className="text-xs sm:text-sm text-[#64748B]">
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom CTA with White Circular Icon Background */}
                  <div className="pt-6 mt-6 border-t border-gray-100">
                    <Link
                      href={`/products/${product.slug}`}
                      className="group/btn relative w-full inline-flex items-center justify-between px-6 py-3.5 rounded-2xl bg-[#0A4FE0] hover:bg-[#0840B8] text-white text-sm font-semibold shadow-[0_4px_16px_rgba(10,79,224,0.22)] hover:shadow-[0_8px_24px_rgba(10,79,224,0.35)] transition-all duration-200 active:scale-[0.98]"
                    >
                      <span className="tracking-wide">Learn More</span>
                      <span className="w-8 h-8 rounded-full bg-white text-[#0A4FE0] flex items-center justify-center group-hover/btn:translate-x-1 transition-transform duration-200">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15} className="mt-10 md:mt-12 flex justify-center">
          <Link
            href="/contact"
            className="group/cta inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#101926] hover:bg-[#1E293B] text-white text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(16,25,38,0.35)] transition-all duration-200 active:scale-[0.98]"
          >
            <span>Start Your Project</span>
            <span className="w-8 h-8 rounded-full bg-white text-[#101926] flex items-center justify-center transition-transform duration-200 group-hover/cta:translate-x-0.5">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
