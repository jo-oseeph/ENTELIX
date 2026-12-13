'use client';

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative flex min-h-[70svh] items-center overflow-hidden bg-white py-12 sm:py-14 md:h-[calc(100svh-4.5rem)] md:min-h-[540px] md:max-h-[820px] md:py-0">
      {/* Subtle ambient light */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[280px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A4FE0]/6 blur-3xl" />

      <Container className="relative z-10 w-full">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="mx-auto flex max-w-xl flex-col items-center text-center lg:col-span-7 lg:mx-0 lg:max-w-none lg:items-start lg:text-left">
            {/* Headline with slide-in animation (opacity 0.01 preserves instant LCP paint) */}
            <motion.h1
              initial={{ opacity: 0.01, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: EASE }}
              className="text-balance text-[2.125rem] font-bold leading-[1.15] tracking-tight text-[#101926] sm:text-[2.5rem] md:text-[2.75rem] lg:text-[3.25rem]"
            >
              We Build High-Performance{" "}
              <span className="text-[#0A4FE0]">Digital Solutions.</span>
            </motion.h1>

            {/* Supporting copy */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
              className="mt-5 max-w-lg text-[16px] leading-relaxed text-[#64748B] sm:mt-5 sm:text-lg lg:max-w-xl"
            >
              We help businesses transform ideas into powerful digital experiences
              through custom software, web applications and modern technology
              solutions.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
              className="mt-8 flex w-full max-w-xs flex-col gap-3.5 sm:mt-8 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-4 lg:justify-start"
            >
              <Link
                href="/contact"
                className="group relative inline-flex h-12 w-full items-center justify-between gap-4 overflow-hidden rounded-3xl bg-[#0A4FE0] pl-6 pr-2 text-[13px] font-semibold uppercase tracking-wider text-white shadow-[0_8px_24px_-6px_rgba(10,79,224,0.45)] transition-all duration-300 hover:bg-[#0840B8] hover:shadow-[0_10px_28px_-4px_rgba(10,79,224,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4FE0] focus-visible:ring-offset-2 active:scale-[0.98] sm:h-[52px] sm:w-auto sm:justify-center"
              >
                <span>Let&apos;s Talk</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0A4FE0] sm:h-9 sm:w-9">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>

              <Link
                href="/#products"
                className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-2xl border border-[#0A4FE0]/40 bg-white px-6 text-[13px] font-semibold uppercase tracking-wider text-[#101926] transition-all duration-300 hover:border-[#0A4FE0] hover:bg-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4FE0] focus-visible:ring-offset-2 active:scale-[0.98] sm:h-[52px] sm:w-auto"
              >
                <Layers className="h-4 w-4 text-[#0A4FE0] transition-transform duration-300 group-hover:scale-110" />
                <span>Explore Products</span>
              </Link>
            </motion.div>
          </div>

          {/* Right column: clean image on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
            whileHover={{ y: -4 }}
            className="relative hidden lg:col-span-5 lg:block"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F5F7FA] shadow-[0_20px_50px_-15px_rgba(16,25,38,0.12)]">
              <div className="relative h-[340px] xl:h-[370px] w-full">
                <Image
                  src="/hero2.jpg"
                  alt="Software engineer working at modern workspace at Entelix Technologies"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 0px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101926]/20 via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
