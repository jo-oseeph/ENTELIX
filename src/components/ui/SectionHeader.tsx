import React from "react";

export interface SectionHeaderProps {
  badge?: string;
  badgeVariant?: "primary" | "neutral" | "navy" | "outline";
  title: string | React.ReactNode;
  description?: string | React.ReactNode;
  align?: "left" | "center";
  action?: React.ReactNode;
  className?: string;
  theme?: "light" | "dark";
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  description,
  align = "center",
  action,
  className = "",
  theme = "light",
}) => {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`mb-12 md:mb-16 ${
        isCenter ? "text-center max-w-3xl mx-auto" : "max-w-2xl"
      } ${className}`}
    >
      {badge && (
        <div
          className={`mb-3.5 inline-flex flex-col ${
            isCenter ? "items-center" : "items-start"
          }`}
        >
          <p
            className={`text-xs font-bold uppercase tracking-widest ${
              isDark ? "text-[#60A5FA]" : "text-[#0A4FE0]"
            }`}
          >
            {badge}
          </p>
          <span
            className={`mt-1.5 h-[2px] w-8 rounded-full ${
              isDark ? "bg-[#60A5FA]" : "bg-[#0A4FE0]"
            }`}
          />
        </div>
      )}

      <h2
        className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight ${
          isDark ? "text-white" : "text-[#101926]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? "text-gray-300" : "text-[#64748B]"
          }`}
        >
          {description}
        </p>
      )}

      {action && <div className="mt-6">{action}</div>}
    </div>
  );
};

export default SectionHeader;
