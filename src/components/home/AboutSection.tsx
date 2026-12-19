'use client';

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Code2,
  Globe,
  Smartphone,
  Cpu,
  Cloud,
} from "lucide-react";
import { motion } from "framer-motion";
import { Container, Reveal } from "@/components/ui";

const orchestrationNodes = [
  {
    label: "Cloud Infrastructure",
    icon: Cloud,
    position: "top-5 left-1/2 -translate-x-1/2",
    delay: 0.08,
  },
  {
    label: "Custom Software",
    icon: Code2,
    position: "top-[24%] left-3 sm:left-6",
    delay: 0.16,
  },
  {
    label: "Web Platforms",
    icon: Globe,
    position: "top-[24%] right-3 sm:right-6",
    delay: 0.24,
  },
  {
    label: "Mobile Applications",
    icon: Smartphone,
    position: "bottom-5 left-3 sm:left-6",
    delay: 0.32,
  },
  {
    label: "AI Integrations",
    icon: Cpu,
    position: "bottom-5 right-3 sm:right-6",
    delay: 0.4,
  },
];

export default function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#E5E7EB] relative overflow-hidden">
      <Container>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Title + Description */}
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EBF2FE] border border-[#0A4FE0]/20">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#0A4FE0]">
                About Us
              </span>
            </div>

            <h2 className="text-balance text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#101926] tracking-tight leading-[1.15]">
              A Software Company Built for Long-Term Operational Reliability.
            </h2>

            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
              Entelix Technologies designs, engineers, and maintains production software for organizations that rely on dependable systems every day. Across custom software, mobile applications, web platforms, AI integrations, and cloud infrastructure, we focus on engineering practical solutions that simplify operations and scale with your business.
            </p>

            <div className="pt-1">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#101926] hover:bg-[#1E293B] text-white text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(16,25,38,0.28)] transition-all duration-200 active:scale-[0.98]"
              >
                <span>Work With Us</span>
                <span className="w-8 h-8 rounded-full bg-white text-[#101926] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </Reveal>

          {/* Right Column: Clean System Orchestration */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative h-[380px] sm:h-[420px] rounded-[2rem] bg-[#101926] border border-white/10 shadow-[0_24px_60px_-15px_rgba(16,25,38,0.28)] overflow-hidden">
              {/* Architectural Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(96,165,250,0.16)_1px,transparent_1px)] [background-size:24px_24px]"
              />

              {/* Ambient Center Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[57%] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A4FE0]/25 blur-3xl"
              />

              {/* Concentric Orbit Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[57%] h-48 w-48 sm:h-56 sm:w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[57%] h-72 w-72 sm:h-80 sm:w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10"
              />

              {/* Connector Lines SVG (percentage coordinates match node centers across viewports) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <line
                  x1="50"
                  y1="57"
                  x2="50"
                  y2="11"
                  stroke="rgba(96,165,250,0.38)"
                  strokeWidth="0.45"
                  strokeDasharray="1.5 1.5"
                />
                <line
                  x1="50"
                  y1="57"
                  x2="20"
                  y2="30"
                  stroke="rgba(96,165,250,0.38)"
                  strokeWidth="0.45"
                  strokeDasharray="1.5 1.5"
                />
                <line
                  x1="50"
                  y1="57"
                  x2="80"
                  y2="30"
                  stroke="rgba(96,165,250,0.38)"
                  strokeWidth="0.45"
                  strokeDasharray="1.5 1.5"
                />
                <line
                  x1="50"
                  y1="57"
                  x2="22"
                  y2="87"
                  stroke="rgba(96,165,250,0.38)"
                  strokeWidth="0.45"
                  strokeDasharray="1.5 1.5"
                />
                <line
                  x1="50"
                  y1="57"
                  x2="78"
                  y2="87"
                  stroke="rgba(96,165,250,0.38)"
                  strokeWidth="0.45"
                  strokeDasharray="1.5 1.5"
                />
              </svg>

              {/* Center Entelix Hub */}
              <div className="absolute left-1/2 top-[57%] -translate-x-1/2 -translate-y-1/2 z-20">
                <motion.div
                  animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.15, 0.45] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -inset-3 rounded-3xl border border-[#60A5FA]/40"
                />
                <div className="relative flex h-[76px] w-[76px] sm:h-[88px] sm:w-[88px] items-center justify-center rounded-3xl bg-white shadow-[0_12px_36px_rgba(10,79,224,0.45)] border-2 border-[#0A4FE0]/30 p-3.5">
                  <Image
                    src="/logo-blue.png"
                    alt="Entelix Technologies Core"
                    width={64}
                    height={64}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              {/* Connected Capability Nodes */}
              {orchestrationNodes.map((node) => {
                const Icon = node.icon;
                return (
                  <motion.div
                    key={node.label}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: node.delay }}
                    className={`absolute ${node.position} z-10 flex items-center gap-2 rounded-xl border border-white/15 bg-[#141E2E]/95 backdrop-blur-md px-3 py-2 shadow-[0_10px_24px_rgba(0,0,0,0.3)]`}
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0A4FE0]/20 border border-[#0A4FE0]/40 text-[#60A5FA] flex-shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs sm:text-[13px] font-semibold text-white whitespace-nowrap">
                      {node.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
