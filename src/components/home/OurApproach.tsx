'use client';

import React, { useRef, useState } from "react";
import {
  Search,
  Compass,
  Code2,
  Rocket,
  Activity,
  Check,
  CheckCircle2,
} from "lucide-react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { Container } from "@/components/ui";

const steps = [
  {
    number: "01",
    title: "Discovery & Consultation",
    icon: Search,
    description:
      "We analyze your operational workflows and technical requirements to define clear project scope and measurable outcomes.",
    outputs: [
      "Workflow & requirements audit",
      "Technical feasibility check",
      "Clear scope & milestone plan",
    ],
  },
  {
    number: "02",
    title: "Planning & Architecture",
    icon: Compass,
    description:
      "Our engineers establish relational data schemas, API contracts, security boundaries, and a transparent delivery roadmap.",
    outputs: [
      "System architecture & schema",
      "Interface & flow wireframes",
      "Sprint delivery schedule",
    ],
  },
  {
    number: "03",
    title: "Design & Engineering",
    icon: Code2,
    description:
      "We write modular, type-safe frontend and backend code with regular staging previews so you track real progress.",
    outputs: [
      "Type-safe frontend & APIs",
      "Regular staging previews",
      "Peer-reviewed code quality",
    ],
  },
  {
    number: "04",
    title: "Testing & Deployment",
    icon: Rocket,
    description:
      "Comprehensive QA testing, speed optimization, and a smooth zero-downtime release to production infrastructure.",
    outputs: [
      "Device & browser QA checks",
      "SEO & speed verification",
      "Production launch & handover",
    ],
  },
  {
    number: "05",
    title: "Support & Evolution",
    icon: Activity,
    description:
      "Proactive uptime monitoring, automated backups, security updates, and iterative enhancements as your business grows.",
    outputs: [
      "Proactive uptime monitoring",
      "Automated backups & patches",
      "Iterative feature updates",
    ],
  },
];

export default function OurApproach() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 65%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      steps.length - 1,
      Math.max(0, Math.floor(latest * steps.length))
    );
    setActiveStep(idx);
  });

  return (
    <section
      id="process"
      className="py-20 md:py-28 bg-[#F5F7FA] border-b border-[#E5E7EB]"
    >
      <Container>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Summary & Scroll-Linked Progress Meter (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-3.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0A4FE0]">
                Our Delivery Process
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#101926] tracking-tight leading-tight">
                From Idea to Production, Step by Step
              </h2>
              <p className="text-base text-[#64748B] leading-relaxed">
                A progressive, transparent engineering workflow built to ship reliable software on schedule.
              </p>
            </div>

            {/* Live Scroll Progress Card */}
            <div className="rounded-3xl bg-white border border-[#E5E7EB] p-6 space-y-4 shadow-[0_4px_20px_rgba(16,25,38,0.03)]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold uppercase tracking-wider text-[#64748B]">
                  Current Phase
                </span>
                <span className="font-mono font-bold text-[#0A4FE0]">
                  {steps[activeStep].number} / 0{steps.length}
                </span>
              </div>

              <p className="text-base font-bold text-[#101926]">
                {steps[activeStep].title}
              </p>

              {/* Scroll-Driven Horizontal Progress Track */}
              <div className="h-2 w-full rounded-full bg-[#F5F7FA] overflow-hidden border border-[#E5E7EB]/60">
                <motion.div
                  style={{ scaleX: smoothProgress }}
                  className="h-full w-full origin-left bg-[#0A4FE0] rounded-full"
                />
              </div>

              {/* Phase Indicator Pills */}
              <div className="flex items-center gap-2 pt-1">
                {steps.map((s, idx) => {
                  const isCurrent = idx === activeStep;
                  const isDone = idx < activeStep;
                  return (
                    <div
                      key={s.number}
                      className={`flex-1 py-2 text-center rounded-xl font-mono text-xs font-bold transition-colors duration-300 ${
                        isCurrent
                          ? "bg-[#0A4FE0] text-white shadow-xs"
                          : isDone
                          ? "bg-[#101926] text-white"
                          : "bg-[#F5F7FA] text-[#64748B]"
                      }`}
                    >
                      {s.number}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Progressive Vertical Timeline (7 cols, all data visible) */}
          <div
            ref={timelineRef}
            className="lg:col-span-7 relative pl-8 sm:pl-10 space-y-5"
          >
            {/* Scroll-Driven Vertical Timeline Rail */}
            <div className="absolute left-[15px] sm:left-[19px] top-6 bottom-6 w-[2px] bg-[#E5E7EB] rounded-full overflow-hidden">
              <motion.div
                style={{ scaleY: smoothProgress }}
                className="w-full h-full origin-top bg-[#0A4FE0] rounded-full"
              />
            </div>

            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isCurrent = idx === activeStep;
              const isCompleted = idx < activeStep;

              return (
                <div key={step.number} className="relative">
                  {/* Timeline Node */}
                  <div
                    className={`absolute -left-8 sm:-left-10 top-6 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 z-10 ${
                      isCurrent
                        ? "bg-[#0A4FE0] border-[#0A4FE0] text-white shadow-[0_0_0_4px_rgba(10,79,224,0.16)] scale-105"
                        : isCompleted
                        ? "bg-[#101926] border-[#101926] text-white"
                        : "bg-white border-[#CBD5E1] text-[#64748B]"
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Icon className="w-4 h-4" />
                    )}
                  </div>

                  {/* Full Phase Card (all data displayed) */}
                  <div
                    className={`rounded-3xl border p-6 sm:p-7 transition-all duration-300 ${
                      isCurrent
                        ? "bg-white border-[#0A4FE0]/50 shadow-[0_14px_36px_rgba(16,25,38,0.06)]"
                        : "bg-white border-[#E5E7EB] shadow-[0_2px_12px_rgba(16,25,38,0.02)]"
                    }`}
                  >
                    <div className="space-y-3">
                      <div>
                        <span
                          className={`font-mono text-[11px] font-bold uppercase tracking-wider ${
                            isCurrent ? "text-[#0A4FE0]" : "text-[#64748B]"
                          }`}
                        >
                          Phase {step.number}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-[#101926] tracking-tight mt-0.5">
                          {step.title}
                        </h3>
                      </div>

                      <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                        {step.description}
                      </p>

                      <div className="pt-3 border-t border-gray-100 grid sm:grid-cols-3 gap-2.5">
                        {step.outputs.map((out) => (
                          <div
                            key={out}
                            className="flex items-start gap-2 text-xs font-medium text-[#101926]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0A4FE0] flex-shrink-0 mt-0.5" />
                            <span>{out}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
