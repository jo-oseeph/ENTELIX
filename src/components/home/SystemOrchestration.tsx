'use client';

import React from "react";
import Image from "next/image";
import {
  Code2,
  Globe,
  Smartphone,
  Cpu,
  Cloud,
} from "lucide-react";
import { motion } from "framer-motion";

const orchestrationNodes = [
  {
    label: "Cloud Infrastructure",
    icon: Cloud,
    position: "top-5 left-1/2 -translate-x-1/2",
    delay: 0.08,
  },
  {
    label: "Custom Software",
    icon: Code2,
    position: "top-[24%] left-3 sm:left-6",
    delay: 0.16,
  },
  {
    label: "Web Platforms",
    icon: Globe,
    position: "top-[24%] right-3 sm:right-6",
    delay: 0.24,
  },
  {
    label: "Mobile Applications",
    icon: Smartphone,
    position: "bottom-5 left-3 sm:left-6",
    delay: 0.32,
  },
  {
    label: "AI Integrations",
    icon: Cpu,
    position: "bottom-5 right-3 sm:right-6",
    delay: 0.4,
  },
];

export default function SystemOrchestration() {
  return (
    <div className="relative h-[380px] sm:h-[420px] rounded-[2rem] bg-[#101926] border border-white/10 shadow-[0_24px_60px_-15px_rgba(16,25,38,0.28)] overflow-hidden">
      {/* Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(96,165,250,0.16)_1px,transparent_1px)] [background-size:24px_24px]"
      />

      {/* Ambient Center Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[57%] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A4FE0]/25 blur-3xl"
      />

      {/* Concentric Orbit Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[57%] h-48 w-48 sm:h-56 sm:w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[57%] h-72 w-72 sm:h-80 sm:w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10"
      />

      {/* Connector Lines SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <line
          x1="50"
          y1="57"
          x2="50"
          y2="11"
          stroke="rgba(96,165,250,0.38)"
          strokeWidth="0.45"
          strokeDasharray="1.5 1.5"
        />
        <line
          x1="50"
          y1="57"
          x2="20"
          y2="30"
          stroke="rgba(96,165,250,0.38)"
          strokeWidth="0.45"
          strokeDasharray="1.5 1.5"
        />
        <line
          x1="50"
          y1="57"
          x2="80"
          y2="30"
          stroke="rgba(96,165,250,0.38)"
          strokeWidth="0.45"
          strokeDasharray="1.5 1.5"
        />
        <line
          x1="50"
          y1="57"
          x2="22"
          y2="87"
          stroke="rgba(96,165,250,0.38)"
          strokeWidth="0.45"
          strokeDasharray="1.5 1.5"
        />
        <line
          x1="50"
          y1="57"
          x2="78"
          y2="87"
          stroke="rgba(96,165,250,0.38)"
          strokeWidth="0.45"
          strokeDasharray="1.5 1.5"
        />
      </svg>

      {/* Center Entelix Hub */}
      <div className="absolute left-1/2 top-[57%] -translate-x-1/2 -translate-y-1/2 z-20">
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.15, 0.45] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -inset-3 rounded-3xl border border-[#60A5FA]/40"
        />
        <div className="relative flex h-[76px] w-[76px] sm:h-[88px] sm:w-[88px] items-center justify-center rounded-3xl bg-white shadow-[0_12px_36px_rgba(10,79,224,0.45)] border-2 border-[#0A4FE0]/30 p-3.5">
          <Image
            src="/logo-blue.png"
            alt="Entelix Technologies Core"
            width={64}
            height={64}
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      {/* Connected Capability Nodes */}
      {orchestrationNodes.map((node) => {
        const Icon = node.icon;
        return (
          <motion.div
            key={node.label}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: node.delay }}
            className={`absolute ${node.position} z-10 flex items-center gap-2 rounded-xl border border-white/15 bg-[#141E2E]/95 backdrop-blur-md px-3 py-2 shadow-[0_10px_24px_rgba(0,0,0,0.3)]`}
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0A4FE0]/20 border border-[#0A4FE0]/40 text-[#60A5FA] flex-shrink-0">
              <Icon className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs sm:text-[13px] font-semibold text-white whitespace-nowrap">
              {node.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
