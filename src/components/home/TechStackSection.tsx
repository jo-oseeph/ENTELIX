'use client';

import React from "react";
import { Cloud } from "lucide-react";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiFlutter,
  SiDart,
  SiExpo,
  SiMongodb,
  SiPostgresql,
  SiSupabase,
  SiMysql,
  SiPrisma,
  SiRedis,
  SiDocker,
} from "react-icons/si";
import { motion } from "framer-motion";
import { Container, SectionHeader, Reveal } from "@/components/ui";

interface StackItem {
  name: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
}

const techStack: StackItem[] = [
  { name: "JavaScript", icon: SiJavascript, color: "#D97706" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "React.js", icon: SiReact, color: "#0EA5E9" },
  { name: "Next.js", icon: SiNextdotjs, color: "#101926" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express.js", icon: SiExpress, color: "#101926" },
  { name: "React Native", icon: SiReact, color: "#0EA5E9" },
  { name: "Flutter", icon: SiFlutter, color: "#02569B" },
  { name: "Dart", icon: SiDart, color: "#0175C2" },
  { name: "Expo", icon: SiExpo, color: "#101926" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Supabase", icon: SiSupabase, color: "#16A34A" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Prisma", icon: SiPrisma, color: "#2D3748" },
  { name: "Redis", icon: SiRedis, color: "#DC382D" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Cloud Infrastructure", icon: Cloud, color: "#0A4FE0" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="py-16 md:py-24 bg-[#F5F7FA] border-t border-[#E5E7EB]"
    >
      <Container>
        <Reveal>
          <SectionHeader
            badge="Technology Stack"
            title="The Engineering Stack Behind Every Build"
            description="Chosen for speed, security, and long-term maintainability in production."
            className="mb-10 md:mb-12"
          />
        </Reveal>

        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-3.5 sm:gap-4">
          {techStack.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 5) * 0.04,
                  ease: EASE,
                }}
                className="group flex w-[calc(50%-0.45rem)] sm:w-[calc(33.333%-0.7rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(20%-0.8rem)] items-center gap-3 rounded-2xl bg-white border border-[#E5E7EB] hover:border-[#0A4FE0]/40 hover:-translate-y-1 hover:shadow-[0_10px_24px_-8px_rgba(16,25,38,0.1)] px-3.5 py-3.5 transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-xl bg-[#F5F7FA] border border-[#E5E7EB]/80 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Icon className="w-4 h-4" style={{ color: item.color }} />
                </div>
                <span className="text-xs sm:text-[13px] font-semibold text-[#101926] leading-tight">
                  {item.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
