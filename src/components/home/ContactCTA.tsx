import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container, Reveal, WhatsAppIcon } from "@/components/ui";
import { siteConfig } from "@/data/site";

export default function ContactCTA({
  theme = "dark",
  singleAction = false,
}: {
  theme?: "dark" | "light";
  singleAction?: boolean;
}) {
  const isLight = theme === "light";

  return (
    <section
      className={`py-14 sm:py-18 md:py-22 border-t ${
        isLight
          ? "bg-white text-[#101926] border-[#E5E7EB]"
          : "bg-[#101926] text-white border-white/10"
      }`}
    >
      <Container>
        <Reveal className="max-w-4xl mx-auto">
          <div
            className={`rounded-[2rem] border px-6 py-10 sm:px-12 sm:py-14 text-center ${
              isLight
                ? "border-[#E5E7EB] bg-[#F5F7FA]"
                : "border-white/10 bg-[#141E2E]"
            }`}
          >
            <div className="max-w-2xl mx-auto space-y-5">
              <div className="inline-flex flex-col items-center">
                <p
                  className={`font-mono text-[11px] font-semibold uppercase tracking-[0.2em] ${
                    isLight ? "text-[#0A4FE0]" : "text-[#60A5FA]"
                  }`}
                >
                  Next Step
                </p>
                <span
                  className={`mt-1.5 h-[2px] w-8 rounded-full ${
                    isLight ? "bg-[#0A4FE0]" : "bg-[#60A5FA]"
                  }`}
                />
              </div>

              <h2
                className={`text-balance text-[1.65rem] sm:text-3xl md:text-[2.25rem] font-bold tracking-tight leading-[1.18] ${
                  isLight ? "text-[#101926]" : "text-white"
                }`}
              >
                Stop Working Around Rigid Tools. Build Software Around Your Business.
              </h2>

              <p
                className={`text-sm sm:text-base leading-relaxed max-w-lg mx-auto ${
                  isLight ? "text-[#64748B]" : "text-slate-300"
                }`}
              >
                Speak directly with our engineering team about your next project.
              </p>

              <div className="pt-2 flex justify-center">
                {singleAction ? (
                  <a
                    href={siteConfig.socials.whatsapp()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/wa inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#0A4FE0] hover:bg-[#0840B8] text-white text-sm font-semibold shadow-sm transition-colors duration-200 active:scale-[0.98]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <WhatsAppIcon className="w-4 h-4 text-white" />
                      <span>Quick Chat</span>
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white text-[#0A4FE0] flex items-center justify-center group-hover/wa:translate-x-0.5 group-hover/wa:-translate-y-0.5 transition-transform duration-200">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="group/btn inline-flex items-center gap-3 pl-7 pr-2 py-2 rounded-full bg-white hover:bg-slate-100 text-[#101926] text-sm font-semibold shadow-sm transition-colors duration-200 active:scale-[0.98]"
                  >
                    <span>Talk to Us Now</span>
                    <span className="w-8 h-8 rounded-full bg-[#101926] text-white flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform duration-200">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
