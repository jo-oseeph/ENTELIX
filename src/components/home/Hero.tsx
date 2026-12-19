'use client';

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Layers,
  Code2,
  Smartphone,
  Globe,
  Cpu,
  Workflow,
} from "lucide-react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const EASE = [0.22, 1, 0.36, 1] as const;

const heroNodes = [
  {
    label: "Custom Software",
    sub: "Core Systems",
    icon: Code2,
    position: "top-4 left-1/2 -translate-x-1/2",
    delay: 0.14,
  },
  {
    label: "Mobile Apps",
    sub: "iOS & Android",
    icon: Smartphone,
    position: "top-[24%] left-3 sm:left-5",
    delay: 0.2,
  },
  {
    label: "Web Applications",
    sub: "Portals & SaaS",
    icon: Globe,
    position: "top-[24%] right-3 sm:right-5",
    delay: 0.26,
  },
  {
    label: "AI & Automation",
    sub: "Smart Workflows",
    icon: Cpu,
    position: "bottom-4 left-3 sm:left-5",
    delay: 0.32,
  },
  {
    label: "Integrations",
    sub: "M-Pesa, eTIMS & APIs",
    icon: Workflow,
    position: "bottom-4 right-3 sm:right-5",
    delay: 0.38,
  },
];

export default function Hero() {
  return (
    <section className="relative flex items-center overflow-hidden bg-white py-12 sm:py-16 lg:min-h-[calc(100svh-4.5rem)] lg:max-h-[820px] lg:py-0 border-b border-[#E5E7EB]">
      {/* Subtle engineering dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] opacity-40 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)]"
      />

      <Container className="relative z-10 w-full">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left / Top column (left-aligned on all screen sizes) */}
          <div className="flex flex-col items-start text-left lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0.01, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: EASE }}
              className="text-balance text-[2rem] font-bold leading-[1.15] tracking-tight text-[#101926] sm:text-[2.5rem] md:text-[2.75rem] lg:text-[3.25rem]"
            >
              Software for{" "}
              <span className="text-[#0A4FE0]">
                Better Business Operations.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
              className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#64748B] sm:mt-6 sm:text-lg"
            >
              We build business software, web platforms, and mobile apps that streamline operations and connect your business systems, integrating AI and third-party services for organizations in Kenya and global markets.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
              className="mt-8 flex w-full max-w-[290px] flex-col gap-3.5 sm:mt-9 sm:max-w-none sm:flex-row sm:items-center sm:justify-start sm:gap-4"
            >
              <Link
                href="/contact"
                className="group relative inline-flex h-11 w-full items-center justify-between gap-3 overflow-hidden rounded-full bg-[#0A4FE0] pl-5 pr-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_8px_24px_-6px_rgba(10,79,224,0.4)] transition-all duration-300 hover:bg-[#0840B8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4FE0] focus-visible:ring-offset-2 active:scale-[0.98] sm:h-12 sm:w-auto sm:justify-center sm:gap-4 sm:pl-6 sm:pr-2 sm:text-[13px] lg:h-[52px] lg:rounded-3xl"
              >
                <span>Start Your Project</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0A4FE0] lg:h-9 lg:w-9">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>

              <Link
                href="/#products"
                className="group inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-full border border-[#0A4FE0]/40 bg-white px-5 text-xs font-semibold uppercase tracking-wider text-[#101926] transition-all duration-300 hover:border-[#0A4FE0] hover:bg-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4FE0] focus-visible:ring-offset-2 active:scale-[0.98] sm:h-12 sm:w-auto sm:px-6 sm:text-[13px] lg:h-[52px] lg:rounded-2xl"
              >
                <Layers className="h-4 w-4 text-[#0A4FE0] transition-transform duration-300 group-hover:scale-110" />
                <span>Explore Solutions</span>
              </Link>
            </motion.div>
          </div>

          {/* Right / Bottom column: Static High-Contrast Brand-Dark System Orchestration */}
          <div className="lg:col-span-5">
            <div className="relative h-[360px] sm:h-[400px] lg:h-[420px] w-full rounded-[2rem] bg-[#101926] border border-white/10 shadow-[0_24px_60px_-15px_rgba(16,25,38,0.32)] overflow-hidden">
              {/* Subtle dot texture */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(96,165,250,0.18)_1px,transparent_1px)] [background-size:20px_20px]"
              />

              {/* Concentric Orbit Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[56%] h-44 w-44 sm:h-52 sm:w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[56%] h-72 w-72 sm:h-80 sm:w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15"
              />

              {/* Static SVG Connector Lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <line
                  x1="50"
                  y1="56"
                  x2="50"
                  y2="12"
                  stroke="rgba(96,165,250,0.48)"
                  strokeWidth="0.65"
                  strokeDasharray="1.6 1.6"
                />
                <line
                  x1="50"
                  y1="56"
                  x2="20"
                  y2="30"
                  stroke="rgba(96,165,250,0.48)"
                  strokeWidth="0.65"
                  strokeDasharray="1.6 1.6"
                />
                <line
                  x1="50"
                  y1="56"
                  x2="80"
                  y2="30"
                  stroke="rgba(96,165,250,0.48)"
                  strokeWidth="0.65"
                  strokeDasharray="1.6 1.6"
                />
                <line
                  x1="50"
                  y1="56"
                  x2="22"
                  y2="87"
                  stroke="rgba(96,165,250,0.48)"
                  strokeWidth="0.65"
                  strokeDasharray="1.6 1.6"
                />
                <line
                  x1="50"
                  y1="56"
                  x2="78"
                  y2="87"
                  stroke="rgba(96,165,250,0.48)"
                  strokeWidth="0.65"
                  strokeDasharray="1.6 1.6"
                />
              </svg>

              {/* Center Entelix Logo Hub */}
              <div className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="relative flex h-[76px] w-[76px] sm:h-[88px] sm:w-[88px] items-center justify-center rounded-3xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.35)] border-2 border-[#60A5FA]/50 p-3.5">
                  <Image
                    src="/logo-blue.png"
                    alt="Entelix Technologies"
                    width={64}
                    height={64}
                    priority
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              {/* 5 Connected Capability Nodes */}
              {heroNodes.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.label}
                    className={`absolute ${node.position} z-10 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-[#141E2E] px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_8px_20px_rgba(0,0,0,0.35)]`}
                  >
                    <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl bg-[#0A4FE0]/25 border border-[#60A5FA]/35 text-[#60A5FA] flex-shrink-0">
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-[11px] sm:text-xs font-bold text-white whitespace-nowrap">
                        {node.label}
                      </p>
                      <p className="text-[9px] sm:text-[10px] font-medium text-slate-400 whitespace-nowrap">
                        {node.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
