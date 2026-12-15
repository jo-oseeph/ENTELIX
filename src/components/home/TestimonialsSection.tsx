'use client';

import React from "react";
import { Quote } from "lucide-react";
import { motion } from "framer-motion";
import { Container, SectionHeader, Reveal } from "@/components/ui";

// TODO: Replace these placeholder entries with verified client testimonials.
const testimonials = [
  {
    quote:
      "Entelix replaced our fragmented spreadsheets with a single web portal our operations team actually enjoys using every day.",
    name: "David Kamau",
    role: "Operations Lead, Retail Group",
    initials: "DK",
  },
  {
    quote:
      "Their engineering discipline stood out from day one—clear milestones, clean code, and zero surprises at launch.",
    name: "Grace Wanjiku",
    role: "Founder, Commerce Platform",
    initials: "GW",
  },
  {
    quote:
      "From API architecture to mobile rollout, the team delivered fast and stayed responsive whenever our workflows evolved.",
    name: "Brian Ochieng",
    role: "Product Manager, Logistics Tech",
    initials: "BO",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-16 md:py-24 bg-white border-t border-[#E5E7EB]"
    >
      <Container>
        <Reveal>
          <SectionHeader
            badge="Client Feedback"
            title="Trusted by Growing Teams"
            description="What founders and operations leads say about building with Entelix."
            className="mb-10 md:mb-12"
          />
        </Reveal>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: EASE,
              }}
              className="group rounded-3xl bg-[#F5F7FA] border border-[#E5E7EB] hover:bg-white hover:border-[#0A4FE0]/40 hover:-translate-y-1 hover:shadow-[0_14px_32px_-10px_rgba(16,25,38,0.1)] p-7 sm:p-8 flex flex-col justify-between transition-all duration-200"
            >
              <div className="space-y-5">
                <div className="w-9 h-9 rounded-xl bg-[#EBF2FE] text-[#0A4FE0] flex items-center justify-center">
                  <Quote className="w-4 h-4" />
                </div>
                <p className="text-sm sm:text-[15px] text-[#101926] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-[#E5E7EB] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#101926] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#101926] truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#64748B] truncate">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
