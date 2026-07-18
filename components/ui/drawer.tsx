"use client";

import { X } from "lucide-react";

type DrawerProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

export function Drawer({ open, title, onClose, children }: DrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/35">
      <aside className="ml-auto h-full w-full max-w-sm border-l border-(--border) bg-(--surface-elevated) p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-heading text-2xl text-(--text-strong)">{title}</h3>
          <button type="button" onClick={onClose} aria-label="Close drawer">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </aside>
    </div>
  );
}
