import React from 'react';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
  type: ToastType;
  title: string;
  description?: string;
  onClose?: () => void;
  className?: string;
}

const toastConfig: Record<ToastType, { icon: React.ReactNode; bg: string; border: string }> = {
  success: {
    icon: <CheckCircle className="w-5 h-5" />,
    bg: 'bg-green-50',
    border: 'border-[var(--green)]',
  },
  error: {
    icon: <XCircle className="w-5 h-5" />,
    bg: 'bg-red-50',
    border: 'border-[var(--red)]',
  },
  info: {
    icon: <Info className="w-5 h-5" />,
    bg: 'bg-[var(--teal-light)]',
    border: 'border-[var(--teal)]',
  },
  warning: {
    icon: <AlertTriangle className="w-5 h-5" />,
    bg: 'bg-amber-50',
    border: 'border-[var(--amber)]',
  },
};

export function Toast({ type, title, description, onClose, className = '' }: ToastProps) {
  const config = toastConfig[type];

  React.useEffect(() => {
    if (onClose) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [onClose]);

  return (
    <div
      className={`w-80 ${config.bg} border-l-4 ${config.border} rounded-[var(--radius-md)] shadow-lg p-4 ${className}`}
      role="alert"
    >
      <div className="flex items-start gap-3">
        <div className={`flex-shrink-0 ${type === 'success' ? 'text-[var(--green)]' : type === 'error' ? 'text-[var(--red)]' : type === 'warning' ? 'text-[var(--amber)]' : 'text-[var(--teal)]'}`}>
          {config.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-[var(--text-dark)]">{title}</h4>
          {description && <p className="text-xs text-[var(--text-mid)] mt-1">{description}</p>}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="flex-shrink-0 text-[var(--text-mid)] hover:text-[var(--text-dark)] transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
