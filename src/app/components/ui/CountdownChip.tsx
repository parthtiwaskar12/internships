import React from "react";
import { Clock } from "lucide-react";

interface CountdownChipProps {
  targetDate: Date;
  className?: string;
}

function getTimeRemaining(targetDate: Date) {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();

  if (diff <= 0) return { expired: true, text: "Expired" };

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const days = Math.floor(hours / 24);

  if (days > 0)
    return {
      expired: false,
      text: `${days}d ${hours % 24}h left`,
      isUrgent: false,
    };
  if (hours > 24)
    return { expired: false, text: `${hours}h left`, isUrgent: false };
  if (hours >= 1)
    return {
      expired: false,
      text: `${hours}h ${minutes}m left`,
      isUrgent: true,
    };
  return {
    expired: false,
    text: `${minutes}m left`,
    isUrgent: true,
    critical: true,
  };
}

export function CountdownChip({
  targetDate,
  className = "",
}: CountdownChipProps) {
  const [timeInfo, setTimeInfo] = React.useState(() =>
    getTimeRemaining(targetDate),
  );

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTimeInfo(getTimeRemaining(targetDate));
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [targetDate]);

  const bgColor = timeInfo.expired
    ? "bg-[var(--gray-300)]"
    : timeInfo.critical
      ? "bg-[var(--red)]"
      : timeInfo.isUrgent
        ? "bg-[var(--amber)]"
        : "bg-[var(--cyan)]";

  const textColor = timeInfo.expired ? "text-[var(--text-mid)]" : "text-white";

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[var(--radius-pill)] text-xs font-medium ${bgColor} ${textColor} ${className}`}
    >
      <Clock className="w-3 h-3" />
      {timeInfo.text}
    </span>
  );
}
