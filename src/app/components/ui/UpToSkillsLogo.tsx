import React from "react";

export interface UpToSkillsLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  variant?: "default" | "white" | "dark";
  className?: string;
}

export function UpToSkillsLogo({
  size = "md",
  showText = true,
  variant = "default",
  className = "",
}: UpToSkillsLogoProps) {
  const sizeMap = {
    sm: { container: "h-8" },
    md: { container: "h-10" },
    lg: { container: "h-12" },
  };

  const { container } = sizeMap[size];

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Logo Image */}
      <img
        src="/uptoskills-logo.png"
        alt="UpToSkills Logo"
        className={`${container} object-contain flex-shrink-0`}
      />
    </div>
  );
}
