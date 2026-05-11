import React from "react";

export type ChatDirection = "sent" | "received";

interface ChatBubbleProps {
  message: string;
  direction: ChatDirection;
  timestamp: string;
  senderName?: string;
  className?: string;
}

export function ChatBubble({
  message,
  direction,
  timestamp,
  senderName,
  className = "",
}: ChatBubbleProps) {
  const isSent = direction === "sent";

  return (
    <div
      className={`flex ${isSent ? "justify-end" : "justify-start"} ${className}`}
    >
      <div
        className={`max-w-[70%] ${isSent ? "items-end" : "items-start"} flex flex-col gap-1`}
      >
        {!isSent && senderName && (
          <span className="text-xs font-medium text-[var(--text-mid)] px-3">
            {senderName}
          </span>
        )}
        <div
          className={`relative px-4 py-2 rounded-2xl ${
            isSent
              ? "bg-[var(--teal)] text-white rounded-br-sm"
              : "bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 border border-[var(--teal)] text-[var(--text-dark)] rounded-bl-sm"
          }`}
        >
          <p className="text-sm">{message}</p>
        </div>
        <span className="text-xs text-[var(--text-mid)] px-3">{timestamp}</span>
      </div>
    </div>
  );
}
