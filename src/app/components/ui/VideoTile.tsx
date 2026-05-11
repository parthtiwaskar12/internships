import React from 'react';
import { Mic, MicOff, Video as VideoIcon, VideoOff } from 'lucide-react';
import { AvatarChip } from './AvatarChip';

export type VideoTileState = 'cam-on' | 'cam-off' | 'speaking';

interface VideoTileProps {
  name: string;
  state?: VideoTileState;
  isMuted?: boolean;
  videoSrc?: string;
  avatarSrc?: string;
  className?: string;
}

export function VideoTile({
  name,
  state = 'cam-on',
  isMuted = false,
  videoSrc,
  avatarSrc,
  className = '',
}: VideoTileProps) {
  const isSpeaking = state === 'speaking';
  const isCamOff = state === 'cam-off';

  return (
    <div
      className={`relative aspect-video rounded-[var(--radius-md)] overflow-hidden ${
        isSpeaking ? 'ring-2 ring-[var(--teal)] shadow-[0_0_16px_rgba(0,157,181,0.5)]' : ''
      } ${className}`}
    >
      {isCamOff ? (
        <div className="w-full h-full bg-gradient-to-br from-[var(--navy)] to-[#0F1729] flex flex-col items-center justify-center">
          <AvatarChip name={name} src={avatarSrc} size="lg" />
          <p className="text-white text-sm font-medium mt-3">{name}</p>
        </div>
      ) : videoSrc ? (
        <video src={videoSrc} className="w-full h-full object-cover" autoPlay muted playsInline />
      ) : (
        <div className="w-full h-full bg-[var(--text-dark)] flex items-center justify-center">
          <VideoIcon className="w-12 h-12 text-[var(--gray-300)]" />
        </div>
      )}

      {/* Name overlay */}
      <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-white text-xs font-medium">
        {name}
      </div>

      {/* Mic status indicator */}
      <div className="absolute top-2 right-2">
        {isMuted ? (
          <div className="bg-[var(--red)] p-1.5 rounded-full">
            <MicOff className="w-3 h-3 text-white" />
          </div>
        ) : (
          <div className="bg-[var(--green)] p-1.5 rounded-full">
            <Mic className="w-3 h-3 text-white" />
          </div>
        )}
      </div>
    </div>
  );
}
