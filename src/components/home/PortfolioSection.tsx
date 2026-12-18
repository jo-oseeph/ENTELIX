import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Container, SectionHeader, Reveal } from "@/components/ui";
import { featuredProjects } from "@/data/projects";

export default function PortfolioSection() {
  const showcasedProjects = featuredProjects.slice(0, 4);

  return (
    <section
      id="portfolio"
      className="py-16 md:py-24 bg-[#F5F7FA] border-b border-[#E5E7EB] relative overflow-hidden"
    >
      {/* Subtle engineering dot backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
      />

      <Container className="relative z-10">
        <Reveal>
          <SectionHeader
            badge="Our Work"
            title="Projects Built for Real Businesses"
            description="Selected production platforms, marketplaces, and custom software engineered for everyday operations."
            className="mb-10 md:mb-12"
          />
        </Reveal>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 lg:gap-8">
          {showcasedProjects.map((project, index) => {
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
                y={24}
                className="flex"
              >
                <CardTag
                  {...linkProps}
                  className="group relative flex flex-col w-full rounded-[1.75rem] border border-[#E5E7EB] hover:border-[#0A4FE0]/50 overflow-hidden bg-white shadow-[0_8px_28px_-10px_rgba(16,25,38,0.08)] hover:shadow-[0_24px_50px_-12px_rgba(10,79,224,0.18)] hover:-translate-y-1.5 transition-all duration-300"
                >
                  {/* Visual Preview Frame */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#101926] border-b border-[#E5E7EB]">
                    <Image
                      src={project.image}
                      alt={`${project.title} for ${project.company} — ${project.category}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101926]/55 via-transparent to-[#101926]/20" />

                    {/* Top Floating Category & External Link */}
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#101926]/80 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#60A5FA]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" />
                        {project.category}
                      </span>

                      {project.link && (
                        <span className="w-8 h-8 rounded-full bg-white/95 text-[#101926] shadow-sm flex items-center justify-center group-hover:bg-[#0A4FE0] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Clean Metadata Footer */}
                  <div className="p-5 sm:p-6 flex flex-col justify-between gap-4 flex-1 bg-white">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-lg sm:text-xl font-bold text-[#101926] tracking-tight group-hover:text-[#0A4FE0] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs font-medium text-[#64748B] mt-0.5">
                          {project.company}
                          {project.domain ? (
                            <span className="font-mono text-[#64748B]/75">
                              {" "}
                              · {project.domain}
                            </span>
                          ) : null}
                        </p>
                      </div>

                      <span className="font-mono text-[11px] font-semibold text-[#64748B]/50">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg bg-[#F5F7FA] border border-[#E5E7EB] px-2.5 py-1 font-mono text-[10px] font-medium text-[#475569]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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
            className="group/all inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#101926] hover:bg-[#1E293B] text-white text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(16,25,38,0.28)] transition-all duration-200 active:scale-[0.98]"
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
