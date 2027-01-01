'use client';

import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SystemOrchestration from "@/components/home/SystemOrchestration";

const EASE = [0.22, 1, 0.36, 1] as const;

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
              <span className="text-[#0A4FE0]">Technology That Drives</span>{" "}
              Better Business Operations.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
              className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#64748B] sm:mt-6 sm:text-lg"
            >
              We engineer business software, web platforms and mobile applications that streamline operations, connect business systems and help organisations work more efficiently in Kenya and beyond.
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

          {/* Right / Bottom column: Static Brand-Dark System Orchestration */}
          <div className="lg:col-span-5">
            <SystemOrchestration />
          </div>
        </div>
      </Container>
    </section>
  );
}
