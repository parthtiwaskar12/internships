import React from 'react';

export type ScoreColorScheme = 'green' | 'amber' | 'red' | 'auto';

interface ScoreRingProps {
  score: number;
  max?: number;
  colorScheme?: ScoreColorScheme;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  strokeWidth?: number;
  label?: string;
  className?: string;
  animated?: boolean;
}

const sizeMap = {
  sm: { dimension: 60, fontSize: 'text-lg' },
  md: { dimension: 100, fontSize: 'text-2xl' },
  lg: { dimension: 140, fontSize: 'text-4xl' },
  xl: { dimension: 180, fontSize: 'text-5xl' },
};

function getColor(percentage: number, colorScheme: ScoreColorScheme): string {
  if (colorScheme !== 'auto') {
    return `var(--${colorScheme})`;
  }
  if (percentage >= 75) return 'var(--green)';
  if (percentage >= 50) return 'var(--amber)';
  return 'var(--red)';
}

export function ScoreRing({
  score,
  max = 100,
  colorScheme = 'auto',
  size = 'md',
  strokeWidth = 8,
  label,
  className = '',
  animated = true,
}: ScoreRingProps) {
  const percentage = Math.min(Math.max((score / max) * 100, 0), 100);
  const { dimension, fontSize } = sizeMap[size];
  const radius = (dimension - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const color = getColor(percentage, colorScheme);

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div className="relative" style={{ width: dimension, height: dimension }}>
        <svg width={dimension} height={dimension} className="transform -rotate-90">
          <circle
            cx={dimension / 2}
            cy={dimension / 2}
            r={radius}
            stroke="var(--gray-200)"
            strokeWidth={strokeWidth}
            fill="none"
          />
          <circle
            cx={dimension / 2}
            cy={dimension / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={animated ? 'transition-all duration-700 ease-out' : ''}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`${fontSize} font-bold text-[var(--text-dark)]`}>
            {Math.round(percentage)}
            <span className="text-sm">%</span>
          </span>
        </div>
      </div>
      {label && <span className="text-xs font-medium text-[var(--text-mid)]">{label}</span>}
    </div>
  );
}
