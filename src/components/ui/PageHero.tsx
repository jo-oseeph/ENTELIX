'use client';

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const EASE = [0.22, 1, 0.36, 1] as const;

export interface PageHeroProps {
  title: React.ReactNode;
  description: string;
  pill?: string;
  status?: string;
  compact?: boolean;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

export function PageHero({
  title,
  description,
  pill,
  status,
  compact = false,
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-2 pb-5 sm:pt-3 sm:pb-6 md:pt-3 md:pb-8 bg-[#F5F7FA] text-[#101926] border-b border-[#E5E7EB]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] opacity-45"
      />
      <Container className="relative z-10 w-full">
        <div
          className={`relative overflow-hidden rounded-[2rem] bg-white border border-[#E5E7EB] shadow-[0_24px_60px_-12px_rgba(16,25,38,0.14),0_8px_24px_-8px_rgba(10,79,224,0.08)] flex items-center justify-start lg:justify-center text-left lg:text-center ${
            compact
              ? "min-h-[260px] sm:min-h-[300px] md:min-h-[330px] px-6 py-10 sm:px-12 sm:py-12 md:px-16"
              : "min-h-[380px] sm:min-h-[420px] md:min-h-[460px] px-6 py-12 sm:px-12 sm:py-14 md:px-16 md:py-16"
          }`}
        >
          <div className="relative max-w-3xl lg:mx-auto space-y-5">
            {pill && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.02, ease: EASE }}
                className="flex justify-start lg:justify-center"
              >
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EBF2FE] border border-[#0A4FE0]/20 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#0A4FE0]">
                  {pill}
                </span>
              </motion.div>
            )}

            {status && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.02, ease: EASE }}
                className="flex justify-start lg:justify-center"
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 font-mono text-[11px] font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  {status}
                </span>
              </motion.div>
            )}

            <motion.h1
              initial={{ opacity: 0.01, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.04, ease: EASE }}
              className="text-balance text-[2rem] sm:text-[2.75rem] md:text-[3.15rem] lg:text-[3.4rem] font-bold tracking-tight leading-[1.12] text-[#0A4FE0]"
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
              className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl lg:mx-auto"
            >
              {description}
            </motion.p>

            {(primaryCta || secondaryCta) && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
                className="pt-2 flex flex-wrap items-center justify-start lg:justify-center gap-3.5"
              >
                {primaryCta && (
                  <Link
                    href={primaryCta.href}
                    className="group/btn inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#0A4FE0] hover:bg-[#0840B8] text-white text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(10,79,224,0.4)] transition-all active:scale-[0.98]"
                  >
                    <span>{primaryCta.label}</span>
                    <span className="w-8 h-8 rounded-full bg-white text-[#0A4FE0] flex items-center justify-center transition-transform duration-200 group-hover/btn:translate-x-0.5">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                )}
                {secondaryCta &&
                  (secondaryCta.external ? (
                    <a
                      href={secondaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#F5F7FA] hover:bg-[#EBF2FE] text-[#101926] text-sm font-semibold border border-[#E5E7EB] hover:border-[#0A4FE0]/30 transition-all active:scale-[0.98]"
                    >
                      <span>{secondaryCta.label}</span>
                      <span className="w-8 h-8 rounded-full bg-white border border-[#E5E7EB] text-[#0A4FE0] flex items-center justify-center transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </a>
                  ) : (
                    <Link
                      href={secondaryCta.href}
                      className="group/btn inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#F5F7FA] hover:bg-[#EBF2FE] text-[#101926] text-sm font-semibold border border-[#E5E7EB] hover:border-[#0A4FE0]/30 transition-all active:scale-[0.98]"
                    >
                      <span>{secondaryCta.label}</span>
                      <span className="w-8 h-8 rounded-full bg-white border border-[#E5E7EB] text-[#0A4FE0] flex items-center justify-center transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </Link>
                  ))}
              </motion.div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
