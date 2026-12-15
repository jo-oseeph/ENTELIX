'use client';

import React from "react";
import { Layers, ShieldCheck, Headphones, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui";

const reasons = [
  {
    code: "01",
    icon: Layers,
    title: "Tailored Architecture",
    description:
      "Systems engineered around your exact operational workflows—never forcing your team into rigid templates.",
  },
  {
    code: "02",
    icon: ShieldCheck,
    title: "Quality & Scale",
    description:
      "Clean TypeScript codebases, security safeguards, and scalable foundations built to grow with your business.",
  },
  {
    code: "03",
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Proactive monitoring, security updates, and responsive engineering support well beyond launch day.",
  },
];

const fourthReason = {
  code: "04",
  icon: Rocket,
  title: "Built for Real Adoption",
  description:
    "Clean, intuitive interfaces and practical workflows your team can adopt quickly—cutting training time and reducing daily errors.",
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function WhyPartnerSection({
  showFourthCard = false,
}: {
  showFourthCard?: boolean;
}) {
  const items = showFourthCard ? [...reasons, fourthReason] : reasons;

  return (
    <section
      id="why-entelix"
      className="py-20 md:py-24 bg-[#101926] text-white"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-12 md:mb-14 text-center max-w-2xl mx-auto"
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-3 text-white/75">
            {showFourthCard ? "Why Entelix" : "Why Partner With Us"}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-[2.5rem] font-bold tracking-tight leading-tight text-white">
            Built with Purpose
          </h2>
          <p className="mt-3.5 text-base sm:text-lg leading-relaxed text-slate-300">
            Modern engineering paired with practical business focus to ship systems that last.
          </p>
        </motion.div>

        <div
          className={`max-w-6xl mx-auto grid gap-6 ${
            showFourthCard
              ? "sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
              : "md:grid-cols-3 lg:gap-8"
          }`}
        >
          {items.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.code}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: EASE,
                }}
                className="group relative rounded-[2rem] bg-[#F5F7FA] border border-[#E5E7EB] hover:border-[#0A4FE0] hover:bg-[#FAFBFD] p-8 sm:p-9 flex flex-col justify-between shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-[#0A4FE0] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#64748B]/70">
                      {reason.code}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#101926] tracking-tight mb-2.5">
                    {reason.title}
                  </h3>

                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
