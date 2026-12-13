'use client';

import React, { useState } from "react";
import Link from "next/link";
import { Plus, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Container, Reveal } from "@/components/ui";
import { homeFaqs } from "@/data/faqs";

const EASE = [0.22, 1, 0.36, 1] as const;

interface FAQItem {
  question: string;
  answer: string;
}

export default function HomeFAQ({
  items = homeFaqs,
  title = "Common Questions, Clear Answers",
  description = "Everything you need to know about our engineering process and products.",
}: {
  items?: FAQItem[];
  title?: string;
  description?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 md:py-24 bg-white">
      <Container>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Header & Quick Contact (5 cols) */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-3.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0A4FE0]">
                Frequently Asked Questions
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#101926] tracking-tight leading-tight">
                {title}
              </h2>
              <p className="text-base text-[#64748B] leading-relaxed">
                {description}
              </p>
            </div>

            <div className="rounded-3xl bg-[#F5F7FA] border border-[#E5E7EB] p-6 space-y-4">
              <p className="text-sm font-semibold text-[#101926]">
                Have a specific project or technical question?
              </p>
              <Link
                href="/contact"
                className="group/btn inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#0A4FE0] hover:bg-[#0840B8] text-white text-xs font-semibold uppercase tracking-wider transition-all active:scale-[0.98]"
              >
                <span>Ask Our Team</span>
                <span className="w-7 h-7 rounded-full bg-white text-[#0A4FE0] flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </Reveal>

          {/* Right Smooth Accordion (7 cols) */}
          <div className="lg:col-span-7 space-y-3">
            {items.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-3xl border transition-colors duration-200 overflow-hidden ${
                    isOpen
                      ? "border-[#0A4FE0]/45 bg-[#FAFBFD] shadow-[0_6px_24px_rgba(16,25,38,0.04)]"
                      : "border-[#E5E7EB] bg-white hover:border-[#CBD5E1]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 px-6 sm:px-7 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4FE0]"
                  >
                    <span className="text-base sm:text-[17px] font-bold text-[#101926] leading-snug">
                      {faq.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-[#0A4FE0] text-white rotate-45"
                          : "bg-[#F5F7FA] text-[#64748B]"
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-7 pb-6 pt-1 text-sm sm:text-base text-[#64748B] leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
