import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "white" | "subtle" | "navy" | "outline" | "featured";
  hoverable?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export const Card: React.FC<CardProps> = ({
  className = "",
  variant = "white",
  hoverable = true,
  padding = "md",
  children,
  ...props
}) => {
  const baseStyles =
    "rounded-3xl transition-all duration-300 relative overflow-hidden";

  const variantStyles = {
    white:
      "bg-white border border-[#E5E7EB] shadow-[0_4px_20px_rgba(16,25,38,0.03)]",
    featured:
      "bg-white border border-[#0A4FE0]/50 shadow-[0_4px_20px_rgba(16,25,38,0.03)]",
    subtle: "bg-[#F5F7FA] border border-[#E5E7EB]",
    navy: "bg-[#101926] text-white border border-white/10 shadow-lg",
    outline: "bg-transparent border border-[#E5E7EB]",
  };

  const hoverStyles = hoverable
    ? variant === "navy"
      ? "hover:border-white/20 hover:-translate-y-1.5 hover:shadow-xl"
      : variant === "featured"
      ? "hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(16,25,38,0.08)]"
      : "hover:border-[#0A4FE0]/40 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(16,25,38,0.08)]"
    : "";

  const paddingStyles = {
    none: "p-0",
    sm: "p-5 sm:p-6",
    md: "p-6 sm:p-8",
    lg: "p-8 sm:p-10",
  };

  return (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${hoverStyles} ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
