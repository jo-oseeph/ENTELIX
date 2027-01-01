'use client';

import React from "react";
import {
  Search,
  Compass,
  Code2,
  Rocket,
  Activity,
} from "lucide-react";
import { motion } from "framer-motion";
import { Container, SectionHeader, Reveal } from "@/components/ui";

const steps = [
  {
    number: "01",
    title: "Discovery",
    icon: Search,
    description:
      "We understand your business goals, daily workflows, and what the software needs to solve.",
  },
  {
    number: "02",
    title: "Design",
    icon: Compass,
    description:
      "We map out how your system will look, feel, and work before building begins.",
  },
  {
    number: "03",
    title: "Development",
    icon: Code2,
    description:
      "We build your software in clear stages, sharing working previews along the way.",
  },
  {
    number: "04",
    title: "Deployment",
    icon: Rocket,
    description:
      "We test everything thoroughly and launch your system smoothly for your team and customers.",
  },
  {
    number: "05",
    title: "Support",
    icon: Activity,
    description:
      "We monitor performance, keep everything secure, and support updates as your business grows.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function OurApproach() {
  return (
    <section
      id="process"
      className="py-16 md:py-24 bg-[#F5F7FA] border-b border-[#E5E7EB]"
    >
      <Container>
        <Reveal>
          <SectionHeader
            badge="Our Delivery Process"
            title="From Concept to Production"
            description="Five clear stages from your initial idea to a live, supported system."
            className="mb-12 md:mb-14"
          />
        </Reveal>

        <div className="relative max-w-6xl mx-auto">
          {/* Subtle desktop connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-11 inset-x-12 h-px bg-gradient-to-r from-[#0A4FE0]/15 via-[#0A4FE0]/40 to-[#0A4FE0]/15"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 items-stretch">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.article
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: EASE,
                  }}
                  className="relative z-10 rounded-[1.5rem] bg-white border border-[#E5E7EB] p-6 flex flex-col justify-between shadow-[0_4px_16px_-6px_rgba(16,25,38,0.05)] hover:shadow-[0_18px_36px_-12px_rgba(16,25,38,0.12)] hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-[#101926] text-white flex items-center justify-center shadow-sm">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#0A4FE0]">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#101926] tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#64748B] leading-relaxed mt-2">
                      {step.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
