import React from "react";
import { X } from "lucide-react";
import { Button } from "./Button";

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "danger" | "primary";
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  isOpen,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "primary",
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onCancel}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 rounded-[var(--radius-lg)] shadow-2xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200 backdrop-blur-md border border-[var(--border)]/50">
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 text-[var(--text-mid)] hover:text-[var(--text-dark)] transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-[var(--navy)] pr-8">
            {title}
          </h3>
          <p className="text-sm text-[var(--text-mid)]">{message}</p>

          <div className="flex gap-3 pt-2">
            <Button variant="secondary" onClick={onCancel} className="flex-1">
              {cancelLabel}
            </Button>
            <Button variant={variant} onClick={onConfirm} className="flex-1">
              {confirmLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
