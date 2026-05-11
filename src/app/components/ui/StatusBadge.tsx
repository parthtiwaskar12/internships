import React from "react";
import { Check, X, Pause, Circle } from "lucide-react";

export type BadgeStatus =
  | "pending"
  | "submitted"
  | "graded"
  | "live"
  | "done"
  | "overdue"
  | "scheduled"
  | "selected"
  | "not-selected"
  | "on-hold"
  | "cancelled";

interface StatusBadgeProps {
  status: BadgeStatus;
  className?: string;
}

const statusConfig: Record<
  BadgeStatus,
  {
    bg: string;
    text: string;
    label: string;
    icon?: React.ReactNode;
    pulse?: boolean;
  }
> = {
  pending: { bg: "bg-[var(--cyan)]", text: "text-white", label: "Pending" },
  submitted: {
    bg: "bg-[var(--amber)]",
    text: "text-white",
    label: "Submitted",
  },
  graded: { bg: "bg-[var(--green)]", text: "text-white", label: "Graded" },
  live: {
    bg: "bg-[var(--red)]",
    text: "text-white",
    label: "LIVE",
    icon: <Circle className="w-2 h-2 fill-white" />,
    pulse: true,
  },
  done: {
    bg: "bg-[var(--gray-300)]",
    text: "text-[var(--text-dark)]",
    label: "Done",
  },
  overdue: { bg: "bg-[var(--red)]", text: "text-white", label: "Overdue" },
  scheduled: { bg: "bg-[var(--navy)]", text: "text-white", label: "Scheduled" },
  selected: {
    bg: "bg-[var(--green)]",
    text: "text-white",
    label: "Selected",
    icon: <Check className="w-3 h-3" />,
  },
  "not-selected": {
    bg: "bg-[var(--red)]",
    text: "text-white",
    label: "Not Selected",
    icon: <X className="w-3 h-3" />,
  },
  "on-hold": {
    bg: "bg-[var(--amber)]",
    text: "text-white",
    label: "On Hold",
    icon: <Pause className="w-3 h-3" />,
  },
  cancelled: {
    bg: "bg-[var(--gray-300)]",
    text: "text-[var(--text-mid)]",
    label: "Cancelled",
  },
};

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[var(--radius-pill)] text-xs font-medium ${config.bg} ${config.text} ${className} ${config.pulse ? "animate-pulse" : ""}`}
    >
      {config.icon}
      {config.label}
    </span>
  );
}
