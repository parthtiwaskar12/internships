import React from 'react';
import { AvatarChip } from './AvatarChip';

export type MentorCardSize = 'full' | 'compact';

interface MentorCardProps {
  name: string;
  role: string;
  bio?: string;
  avatarSrc?: string;
  size?: MentorCardSize;
  className?: string;
}

export function MentorCard({
  name,
  role,
  bio,
  avatarSrc,
  size = 'full',
  className = '',
}: MentorCardProps) {
  if (size === 'compact') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <AvatarChip name={name} src={avatarSrc} size="sm" />
        <span className="text-sm font-medium text-[var(--text-dark)]">{name}</span>
      </div>
    );
  }

  return (
    <div className={`flex items-start gap-4 ${className}`}>
      <AvatarChip name={name} src={avatarSrc} size="md" />
      <div className="flex-1">
        <h4 className="font-semibold text-[var(--text-dark)]">{name}</h4>
        <span className="inline-block px-2 py-0.5 bg-[var(--teal-light)] text-[var(--teal)] text-xs font-medium rounded-[var(--radius-pill)] mt-1">
          {role}
        </span>
        {bio && <p className="text-sm text-[var(--text-mid)] mt-2 line-clamp-2">{bio}</p>}
      </div>
    </div>
  );
}
