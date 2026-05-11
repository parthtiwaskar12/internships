import React from 'react';

export type ProgressColor = 'teal' | 'green' | 'amber' | 'red';

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: ProgressColor;
  label?: string;
  showPercentage?: boolean;
  className?: string;
  animated?: boolean;
}

const colorMap: Record<ProgressColor, string> = {
  teal: 'bg-[var(--teal)]',
  green: 'bg-[var(--green)]',
  amber: 'bg-[var(--amber)]',
  red: 'bg-[var(--red)]',
};

export function ProgressBar({
  value,
  max = 100,
  color = 'teal',
  label,
  showPercentage = true,
  className = '',
  animated = true,
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={`w-full ${className}`}>
      {(label || showPercentage) && (
        <div className="flex items-center justify-between mb-1">
          {label && <span className="text-xs font-medium text-[var(--text-mid)]">{label}</span>}
          {showPercentage && (
            <span className="text-xs font-medium text-[var(--text-mid)]">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div className="w-full h-1.5 bg-[var(--gray-200)] rounded-[var(--radius-pill)] overflow-hidden">
        <div
          className={`h-full ${colorMap[color]} rounded-[var(--radius-pill)] ${animated ? 'transition-all duration-500 ease-out' : ''}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
