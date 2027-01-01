import React from "react";
import Image from "next/image";
import {
  Code2,
  Smartphone,
  Globe,
  Cpu,
  Workflow,
} from "lucide-react";

const orchestrationNodes = [
  {
    label: "Custom Software",
    sub: "Core Systems",
    icon: Code2,
    position: "top-4 left-1/2 -translate-x-1/2",
  },
  {
    label: "Mobile Apps",
    sub: "iOS & Android",
    icon: Smartphone,
    position: "top-[24%] left-3 sm:left-5",
  },
  {
    label: "Web Applications",
    sub: "Portals & SaaS",
    icon: Globe,
    position: "top-[24%] right-3 sm:right-5",
  },
  {
    label: "AI & Automation",
    sub: "Smart Workflows",
    icon: Cpu,
    position: "bottom-4 left-3 sm:left-5",
  },
  {
    label: "Integrations",
    sub: "M-Pesa & APIs",
    icon: Workflow,
    position: "bottom-4 right-3 sm:right-5",
  },
];

export default function SystemOrchestration() {
  return (
    <div className="relative h-[320px] sm:h-[350px] lg:h-[370px] w-full rounded-[2rem] bg-[#101926] border border-white/10 shadow-[0_24px_60px_-15px_rgba(16,25,38,0.32)] overflow-hidden">
      {/* Subtle dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(96,165,250,0.18)_1px,transparent_1px)] [background-size:20px_20px]"
      />

      {/* Concentric Orbit Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[56%] h-36 w-36 sm:h-44 sm:w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[56%] h-60 w-60 sm:h-72 sm:w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15"
      />

      {/* Static SVG Connector Lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <line
          x1="50"
          y1="56"
          x2="50"
          y2="12"
          stroke="rgba(96,165,250,0.48)"
          strokeWidth="0.65"
          strokeDasharray="1.6 1.6"
        />
        <line
          x1="50"
          y1="56"
          x2="20"
          y2="30"
          stroke="rgba(96,165,250,0.48)"
          strokeWidth="0.65"
          strokeDasharray="1.6 1.6"
        />
        <line
          x1="50"
          y1="56"
          x2="80"
          y2="30"
          stroke="rgba(96,165,250,0.48)"
          strokeWidth="0.65"
          strokeDasharray="1.6 1.6"
        />
        <line
          x1="50"
          y1="56"
          x2="22"
          y2="87"
          stroke="rgba(96,165,250,0.48)"
          strokeWidth="0.65"
          strokeDasharray="1.6 1.6"
        />
        <line
          x1="50"
          y1="56"
          x2="78"
          y2="87"
          stroke="rgba(96,165,250,0.48)"
          strokeWidth="0.65"
          strokeDasharray="1.6 1.6"
        />
      </svg>

      {/* Center Entelix Logo Hub */}
      <div className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 z-20">
        <div className="relative flex h-[76px] w-[76px] sm:h-[88px] sm:w-[88px] items-center justify-center rounded-3xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.35)] border-2 border-[#60A5FA]/50 p-3.5">
          <Image
            src="/logo-blue.png"
            alt="Entelix Technologies Limited"
            width={64}
            height={64}
            priority
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      {/* 5 Connected Capability Nodes */}
      {orchestrationNodes.map((node) => {
        const Icon = node.icon;
        return (
          <div
            key={node.label}
            className={`absolute ${node.position} z-10 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-[#141E2E] px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_8px_20px_rgba(0,0,0,0.35)]`}
          >
            <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl bg-[#0A4FE0]/25 border border-[#60A5FA]/35 text-[#60A5FA] flex-shrink-0">
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="leading-tight">
              <p className="text-[11px] sm:text-xs font-bold text-white whitespace-nowrap">
                {node.label}
              </p>
              <p className="text-[9px] sm:text-[10px] font-medium text-slate-400 whitespace-nowrap">
                {node.sub}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
