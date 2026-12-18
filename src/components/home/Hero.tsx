'use client';

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative flex min-h-[82svh] items-center overflow-hidden bg-[#0B1220] py-16 sm:min-h-[76svh] sm:py-20 lg:h-[calc(100svh-4.5rem)] lg:min-h-[540px] lg:max-h-[820px] lg:bg-white lg:py-0">
      {/* Mobile & Tablet full-bleed background image */}
      <div className="pointer-events-none absolute inset-0 lg:hidden">
        <Image
          src="/hero2.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1220]/85 via-[#0B1220]/75 to-[#0B1220]/90" />
      </div>

      {/* Subtle engineering dot grid & ambient light (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)] lg:block"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/3 hidden h-[320px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A4FE0]/8 blur-3xl lg:block"
      />

      <Container className="relative z-10 w-full">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="mx-auto flex max-w-xl flex-col items-center text-center lg:col-span-7 lg:mx-0 lg:max-w-none lg:items-start lg:text-left">
            {/* Headline with slide-in animation (opacity 0.01 preserves instant LCP paint) */}
            <motion.h1
              initial={{ opacity: 0.01, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: EASE }}
              className="text-balance text-[2rem] font-bold leading-[1.16] tracking-tight text-white sm:text-[2.5rem] md:text-[2.75rem] lg:text-[3.25rem] lg:leading-[1.15] lg:text-[#101926]"
            >
              We Engineer Software for{" "}
              <span className="text-[#60A5FA] lg:text-[#0A4FE0]">
                Better Business Operations.
              </span>
            </motion.h1>

            {/* Supporting copy */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
              className="mt-6 max-w-md text-[16px] leading-relaxed text-slate-200 sm:mt-6 sm:max-w-lg sm:text-lg lg:max-w-xl lg:text-[#64748B]"
            >
              We design and develop business software, web platforms, and mobile applications that simplify complex processes and improve operational efficiency.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
              className="mt-9 flex w-full max-w-[290px] flex-col gap-4 sm:mt-10 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-4 lg:justify-start"
            >
              <Link
                href="/contact"
                className="group relative inline-flex h-11 w-full items-center justify-between gap-3 overflow-hidden rounded-full bg-[#0A4FE0] pl-5 pr-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_8px_24px_-6px_rgba(10,79,224,0.45)] transition-all duration-300 hover:bg-[#0840B8] hover:shadow-[0_10px_28px_-4px_rgba(10,79,224,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4FE0] focus-visible:ring-offset-2 active:scale-[0.98] sm:h-12 sm:w-auto sm:justify-center sm:gap-4 sm:pl-6 sm:pr-2 sm:text-[13px] lg:h-[52px] lg:rounded-3xl"
              >
                <span>Start Your Project</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0A4FE0] lg:h-9 lg:w-9">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>

              <Link
                href="/#products"
                className="group inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4FE0] focus-visible:ring-offset-2 active:scale-[0.98] sm:h-12 sm:w-auto sm:px-6 sm:text-[13px] lg:h-[52px] lg:rounded-2xl lg:border-[#0A4FE0]/40 lg:bg-white lg:text-[#101926] lg:backdrop-blur-none lg:hover:border-[#0A4FE0] lg:hover:bg-[#F5F7FA]"
              >
                <Layers className="h-4 w-4 text-[#60A5FA] transition-transform duration-300 group-hover:scale-110 lg:text-[#0A4FE0]" />
                <span>Explore Solutions</span>
              </Link>
            </motion.div>
          </div>

          {/* Right column: clean image on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
            whileHover={{ y: -4 }}
            className="group relative hidden lg:col-span-5 lg:block"
          >
            <div className="pointer-events-none absolute -inset-1 rounded-[28px] bg-gradient-to-tr from-[#0A4FE0]/20 via-[#60A5FA]/10 to-transparent opacity-60 blur-lg transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F5F7FA] shadow-[0_20px_50px_-15px_rgba(16,25,38,0.12)] transition-colors duration-300 group-hover:border-[#0A4FE0]/30">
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
