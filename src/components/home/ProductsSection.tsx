import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Store,
  CalendarCheck,
} from "lucide-react";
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
      className="py-16 md:py-24 bg-[#F5F7FA] border-y border-[#E5E7EB] relative overflow-hidden"
    >
      <Container>
        {!hideHeader && (
          <Reveal>
            <SectionHeader
              badge="Our Solutions"
              title="Products Built for Real Operations"
              description="Proprietary platforms engineered for reliable, everyday business operations."
              className="mb-10 md:mb-14"
            />
          </Reveal>
        )}

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {products.map((product, index) => {
            const Icon = iconMap[product.slug];
            const isPos = product.slug === "entelix-pos";

            return (
              <Reveal
                key={product.slug}
                delay={index * 0.1}
                y={24}
                className="flex"
              >
                <article className="group flex flex-col w-full rounded-3xl bg-white border border-[#E2E8F0] shadow-[0_14px_40px_-14px_rgba(16,25,38,0.12)] hover:shadow-[0_24px_56px_-14px_rgba(10,79,224,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  {/* Branded Header Band */}
                  <div
                    className={`relative p-7 sm:p-8 text-white ${
                      isPos
                        ? "bg-gradient-to-br from-[#0A4FE0] to-[#083BB0]"
                        : "bg-gradient-to-br from-[#101926] to-[#1A2639]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                            isPos
                              ? "bg-white text-[#0A4FE0]"
                              : "bg-[#0A4FE0] text-white"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                          {product.category}
                        </span>
                      </div>

                      {product.status ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white font-mono text-[10px] font-semibold uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-white" />
                          {product.status}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-emerald-200 font-mono text-[10px] font-semibold uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Production Ready
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl sm:text-[1.9rem] font-extrabold tracking-tight text-white">
                      {product.name}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed mt-2">
                      {product.cardDescription}
                    </p>
                  </div>

                  {/* Single-Column Feature List & CTAs */}
                  <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#64748B] mb-3">
                        Key Capabilities
                      </p>
                      <ul className="divide-y divide-[#E5E7EB]/70">
                        {product.cardFeatures.map((feat) => (
                          <li
                            key={feat}
                            className="py-2.5 flex items-center gap-3 text-sm font-medium text-[#1E293B]"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#EBF2FE] text-[#0A4FE0] flex items-center justify-center flex-shrink-0">
                              <Check className="w-3 h-3 stroke-[2.5]" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-6 mt-6 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={`/products/${product.slug}`}
                        className={`group/btn inline-flex items-center gap-3 pl-5 pr-1.5 py-2 rounded-full text-white text-sm font-semibold shadow-sm transition-all duration-200 active:scale-[0.98] ${
                          isPos
                            ? "bg-[#0A4FE0] hover:bg-[#0840B8]"
                            : "bg-[#101926] hover:bg-[#1E293B]"
                        }`}
                      >
                        <span>Learn More</span>
                        <span
                          className={`w-7 h-7 rounded-full bg-white flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform duration-200 ${
                            isPos ? "text-[#0A4FE0]" : "text-[#101926]"
                          }`}
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </Link>

                      <a
                        href={product.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#CBD5E1] hover:border-[#0A4FE0]/50 bg-white hover:bg-[#F8FAFC] text-[#101926] text-xs font-semibold transition-colors"
                      >
                        <span>Launch App</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#0A4FE0]" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {!hideHeader && (
          <Reveal delay={0.15} className="mt-10 md:mt-12 flex justify-center">
            <Link
              href="/contact"
              className="group/cta inline-flex items-center gap-3 pl-6 pr-2 py-2.5 rounded-full bg-[#101926] hover:bg-[#1E293B] text-white text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(16,25,38,0.35)] transition-all duration-200 active:scale-[0.98]"
            >
              <span>Start Your Project</span>
              <span className="w-8 h-8 rounded-full bg-white text-[#101926] flex items-center justify-center transition-transform duration-200 group-hover/cta:translate-x-0.5">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
