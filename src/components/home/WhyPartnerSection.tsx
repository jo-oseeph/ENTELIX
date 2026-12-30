'use client';

import React from "react";
import { Layers, ShieldCheck, Headphones } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui";

const reasons = [
  {
    code: "01",
    icon: Layers,
    title: "Built Around Your Workflows",
    description:
      "We engineer software around how your teams actually operate—eliminating spreadsheets and rigid workarounds.",
    outcome: "Workflow-First Architecture",
  },
  {
    code: "02",
    icon: ShieldCheck,
    title: "Engineered for Scale & Security",
    description:
      "Clean, maintainable codebases with strict access controls and reliable cloud foundations built for long-term growth.",
    outcome: "Production-Grade Reliability",
  },
  {
    code: "03",
    icon: Headphones,
    title: "Long-Term Engineering Support",
    description:
      "Direct access to our engineering team for updates, monitoring, and ongoing improvements well after launch.",
    outcome: "Dedicated Post-Launch Care",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function WhyPartnerSection() {
  return (
    <section
      id="why-entelix"
      className="py-16 md:py-24 bg-[#101926] text-white border-b border-white/10"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-12 md:mb-14 text-center max-w-2xl mx-auto"
        >
          <div className="mb-3 inline-flex flex-col items-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
              Why Entelix
            </p>
            <span className="mt-1.5 h-[2px] w-8 rounded-full bg-[#60A5FA]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[2.5rem] font-bold tracking-tight leading-tight text-white">
            You&apos;re in the Right Place.
          </h2>
          <p className="mt-3.5 text-base sm:text-lg leading-relaxed text-slate-300">
            Engineering rigor, clear communication, and long-term support for businesses that depend on reliable software.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.article
                key={reason.code}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: EASE,
                }}
                className="rounded-[1.75rem] bg-[#141E2E] border border-white/10 hover:border-white/25 p-7 sm:p-8 flex flex-col justify-between shadow-[0_12px_32px_-12px_rgba(0,0,0,0.45)] hover:shadow-[0_22px_48px_-12px_rgba(0,0,0,0.65)] hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 text-[#60A5FA] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-400">
                      {reason.code}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-2.5">
                    {reason.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {reason.description}
                  </p>
                </div>

                <div className="pt-5 mt-6 border-t border-white/10">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    {reason.outcome}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
