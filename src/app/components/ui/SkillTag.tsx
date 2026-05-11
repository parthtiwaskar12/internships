import React from "react";
import { X } from "lucide-react";

export type TagColor = "teal" | "purple" | "orange" | "green" | "amber";

interface SkillTagProps {
  label: string;
  color?: TagColor;
  removable?: boolean;
  onRemove?: () => void;
  className?: string;
}

const colorMap: Record<TagColor, { bg: string; border: string; text: string }> =
  {
    teal: {
      bg: "bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20/6",
      border: "border-white/10",
      text: "text-white/80",
    },
    purple: {
      bg: "bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20/6",
      border: "border-white/10",
      text: "text-white/80",
    },
    orange: {
      bg: "bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20/6",
      border: "border-white/10",
      text: "text-white/80",
    },
    green: {
      bg: "bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20/6",
      border: "border-white/10",
      text: "text-white/80",
    },
    amber: {
      bg: "bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20/6",
      border: "border-white/10",
      text: "text-white/80",
    },
  };

export function SkillTag({
  label,
  color = "teal",
  removable = false,
  onRemove,
  className = "",
}: SkillTagProps) {
  const colors = colorMap[color];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[var(--radius-pill)] border ${colors.bg} ${colors.border} ${colors.text} text-xs font-medium ${className}`}
    >
      {label}
      {removable && (
        <button
          onClick={onRemove}
          className="hover:opacity-70 transition-opacity"
          aria-label="Remove tag"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  );
}
