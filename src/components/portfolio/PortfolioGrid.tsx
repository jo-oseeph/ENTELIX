import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container, Reveal } from "@/components/ui";
import type { ProjectData } from "@/data/projects";

export function PortfolioGrid({ projects }: { projects: ProjectData[] }) {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => {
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
                        <h2 className="text-base sm:text-lg font-bold text-white tracking-tight truncate">
                          {project.title}
                        </h2>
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
        </Container>
      </section>
  );
}
