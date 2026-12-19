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
      <Container>
        <Reveal>
          <SectionHeader
            badge="Our Work"
            title="Projects Built for Real Businesses"
            description="Selected production platforms and custom software built for everyday operations."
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
                  className="group flex flex-col w-full rounded-[1.75rem] border border-[#E5E7EB] overflow-hidden bg-white shadow-[0_4px_18px_-6px_rgba(16,25,38,0.06)] hover:shadow-[0_18px_40px_-12px_rgba(16,25,38,0.14)] hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Clean Unobstructed Preview */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#101926] border-b border-[#E5E7EB]">
                    <Image
                      src={project.image}
                      alt={`${project.title} for ${project.company} — ${project.category}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                  </div>

                  {/* Minimal Footer */}
                  <div className="px-6 py-5 flex items-center justify-between gap-4 bg-white">
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-bold text-[#101926] tracking-tight truncate">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#64748B] truncate mt-0.5">
                        {project.company} · {project.category}
                      </p>
                      <p className="sr-only">{project.description}</p>
                    </div>

                    {project.link && (
                      <span className="flex-shrink-0 w-9 h-9 rounded-full bg-[#F5F7FA] border border-[#E5E7EB] text-[#101926] group-hover:bg-[#101926] group-hover:text-white group-hover:border-[#101926] flex items-center justify-center transition-colors duration-200">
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
