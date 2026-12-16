import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Container, SectionHeader, Reveal } from "@/components/ui";
import { featuredProjects } from "@/data/projects";

export default function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="py-16 md:py-24 bg-white border-b border-[#E5E7EB] relative overflow-hidden"
    >
      <Container>
        <Reveal>
          <SectionHeader
            badge="Our Portfolio"
            title="Projects Built for Real Businesses"
            className="mb-10 md:mb-12"
          />
        </Reveal>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 lg:gap-8">
          {featuredProjects.map((project, index) => {
            const CardTag = project.link ? "a" : "div";
            const linkProps = project.link
              ? {
                  href: project.link,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "aria-label": `Open ${project.title} for ${project.company}`,
                }
              : {};

            return (
              <Reveal
                key={project.id}
                delay={(index % 2) * 0.08}
                y={28}
                className="flex"
              >
                <CardTag
                  {...linkProps}
                  className="group relative block h-72 sm:h-80 w-full rounded-3xl border border-[#E5E7EB] hover:border-[#0A4FE0]/40 overflow-hidden bg-[#101926] shadow-[0_4px_20px_rgba(16,25,38,0.04)] hover:shadow-[0_18px_40px_rgba(16,25,38,0.12)] hover:-translate-y-1.5 transition-all duration-300"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} for ${project.company} — ${project.category}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />

                  {/* Bottom dark overlay for white text legibility */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#101926]/95 via-[#101926]/60 to-transparent" />

                  {/* Inner bottom content: App Name, Company + Circular Icon */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-tight truncate">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-white/75 truncate mt-0.5">
                        {project.company}
                      </p>
                      <p className="sr-only">
                        {project.category}. {project.description}
                      </p>
                    </div>

                    {project.link && (
                      <span className="flex-shrink-0 w-9 h-9 rounded-full bg-white text-[#0A4FE0] border border-white/80 shadow-sm flex items-center justify-center group-hover:bg-[#0A4FE0] group-hover:text-white group-hover:border-[#0A4FE0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                </CardTag>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/portfolio"
            className="group/all inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#101926] hover:bg-[#1A2638] text-white text-sm font-semibold transition-all shadow-sm active:scale-[0.98]"
          >
            <span>View All Projects</span>
            <span className="w-8 h-8 rounded-full bg-white text-[#101926] flex items-center justify-center group-hover/all:translate-x-0.5 transition-transform duration-200">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
