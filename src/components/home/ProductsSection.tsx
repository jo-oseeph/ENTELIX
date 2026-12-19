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
            const cleanHost = product.liveUrl.replace(/^https?:\/\//, "");

            return (
              <Reveal
                key={product.slug}
                delay={index * 0.1}
                y={24}
                className="flex"
              >
                <article className="group flex flex-col w-full rounded-[2rem] bg-white border border-[#E5E7EB] shadow-[0_10px_32px_-12px_rgba(16,25,38,0.08)] hover:shadow-[0_24px_54px_-12px_rgba(16,25,38,0.16)] hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  {/* Dark Architectural Product Header */}
                  <div className="relative bg-[#101926] text-white p-7 sm:p-8 border-b border-white/10 overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(96,165,250,0.14)_1px,transparent_1px)] [background-size:20px_20px]"
                    />
                    <div className="relative z-10 space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 text-[#60A5FA] flex items-center justify-center flex-shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#60A5FA]">
                            {product.category}
                          </span>
                        </div>

                        {product.status ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300 font-mono text-[10px] font-semibold uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                            {product.status}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 font-mono text-[10px] font-semibold uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Production Ready
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-2xl sm:text-[1.75rem] font-bold text-white tracking-tight">
                          {product.name}
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed mt-1.5">
                          {product.cardDescription}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Capability Matrix & Footer */}
                  <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between bg-white">
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {product.cardFeatures.map((feat) => (
                        <div
                          key={feat}
                          className="rounded-xl bg-[#F5F7FA] border border-[#E5E7EB]/80 px-3.5 py-2.5 flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0A4FE0] flex-shrink-0 mt-0.5" />
                          <span className="text-xs font-medium text-[#334155] leading-snug">
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-6 mt-6 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
                      <span className="font-mono text-xs text-[#64748B] truncate">
                        {cleanHost}
                      </span>

                      <Link
                        href={`/products/${product.slug}`}
                        className="group/btn inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-[#0A4FE0] hover:bg-[#0840B8] text-white text-sm font-semibold shadow-[0_6px_18px_-4px_rgba(10,79,224,0.35)] transition-all duration-200 active:scale-[0.98]"
                      >
                        <span>Learn More</span>
                        <span className="w-7 h-7 rounded-full bg-white text-[#0A4FE0] flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform duration-200">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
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
