import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
  showMascot?: boolean;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  ctaLabel,
  onCtaClick,
  showMascot = false,
  className = '',
}: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center py-12 px-4 ${className}`}>
      {showMascot && (
        <div className="mb-4">
          <div className="w-20 h-20 md:w-30 md:h-30 bg-[var(--teal-light)] rounded-full flex items-center justify-center">
            <span className="text-4xl md:text-6xl">🦉</span>
          </div>
        </div>
      )}
      {Icon && !showMascot && (
        <div className="mb-4">
          <Icon className="w-16 h-16 text-[var(--gray-300)]" strokeWidth={1.5} />
        </div>
      )}
      <h3 className="text-lg font-semibold text-[var(--navy)] mb-2">{title}</h3>
      {description && <p className="text-sm text-[var(--text-mid)] max-w-md mb-4">{description}</p>}
      {ctaLabel && onCtaClick && (
        <Button variant="primary" onClick={onCtaClick}>
          {ctaLabel}
        </Button>
      )}
    </div>
  );
}
