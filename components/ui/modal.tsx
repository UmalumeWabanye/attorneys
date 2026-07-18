"use client";

import { X } from "lucide-react";

type ModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

export function Modal({ open, title, onClose, children }: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-xl rounded-sm border border-(--border) bg-(--surface-elevated) p-6 shadow-lg">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-heading text-2xl text-(--text-strong)">{title}</h3>
          <button type="button" onClick={onClose} aria-label="Close modal">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
