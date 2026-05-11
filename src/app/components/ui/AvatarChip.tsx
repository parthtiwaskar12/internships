import React from 'react';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

interface AvatarChipProps {
  src?: string;
  name: string;
  size?: AvatarSize;
  className?: string;
  showRing?: boolean;
}

const sizeMap = {
  sm: 'w-6 h-6 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-20 h-20 text-2xl',
  xl: 'w-30 h-30 text-4xl',
};

function getInitials(name: string): string {
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function AvatarChip({
  src,
  name,
  size = 'md',
  className = '',
  showRing = false,
}: AvatarChipProps) {
  const initials = getInitials(name);
  const ringClass = showRing ? 'ring-3 ring-[var(--teal)]' : '';

  return (
    <div
      className={`${sizeMap[size]} rounded-full flex items-center justify-center overflow-hidden ${ringClass} ${className}`}
    >
      {src ? (
        <img src={src} alt={name} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-[var(--navy)] text-white flex items-center justify-center font-semibold">
          {initials}
        </div>
      )}
    </div>
  );
}
