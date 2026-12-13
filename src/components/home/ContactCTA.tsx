import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container, Reveal, WhatsAppIcon } from "@/components/ui";
import { siteConfig } from "@/data/site";

export default function ContactCTA() {
  return (
    <section className="py-16 md:py-24 bg-[#111317] text-white border-t border-white/10">
      <Container>
        <Reveal className="max-w-5xl mx-auto">
          <div className="rounded-[2rem] border border-white/10 bg-[#17191E] p-8 sm:p-12 lg:p-14 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#0A4FE0]" />
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400">
                  Start a Project
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
                Let&apos;s Build Something That Moves Your Business Forward.
              </h2>

              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-xl">
                Speak directly with our engineering team about your software, web, mobile, or AI project.
              </p>
            </div>

            {/* Right Clean Action Stack */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <Link
                href="/contact"
                className="group/btn w-full inline-flex items-center justify-between px-6 py-4 rounded-2xl bg-[#0A4FE0] hover:bg-[#0840B8] text-white text-sm font-semibold transition-all duration-200 active:scale-[0.98]"
              >
                <span>Let&apos;s Talk</span>
                <span className="w-8 h-8 rounded-full bg-white text-[#0A4FE0] flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform duration-200">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <a
                href={siteConfig.socials.whatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="group/wa w-full inline-flex items-center justify-between px-6 py-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] text-white text-sm font-semibold border border-white/10 hover:border-white/25 transition-all duration-200 active:scale-[0.98]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <WhatsAppIcon className="w-4 h-4 text-neutral-300" />
                  <span>WhatsApp Us</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover/wa:text-white group-hover/wa:translate-x-0.5 group-hover/wa:-translate-y-0.5 transition-all duration-200" />
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
