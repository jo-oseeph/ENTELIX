import React from "react";
import { Target, Eye } from "lucide-react";

const purposeCards = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To develop reliable technology solutions that address real-world challenges, improve business operations and create lasting value.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To Be a Trusted Technology Company, Recognised for Engineering Solutions That Make a Lasting Difference.",
  },
];

export default function PurposeCards({
  surface = "white",
}: {
  surface?: "white" | "light";
}) {
  const cardBg = surface === "light" ? "bg-[#F5F7FA]" : "bg-white";

  return (
    <div className="space-y-4">
      {purposeCards.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className={`rounded-[1.75rem] ${cardBg} border border-[#E5E7EB] p-7 sm:p-8 flex items-start gap-5 shadow-[0_4px_16px_-6px_rgba(16,25,38,0.05)] hover:shadow-[0_16px_36px_-12px_rgba(16,25,38,0.12)] transition-shadow duration-300`}
          >
            <div className="w-11 h-11 rounded-2xl bg-[#101926] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
              <Icon className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-lg sm:text-xl font-bold text-[#101926] tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
