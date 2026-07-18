import * as React from "react";

import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full rounded-sm border border-(--border) bg-(--surface-elevated) px-3 py-3 text-sm text-(--text-strong) outline-none transition-colors placeholder:text-(--text-muted) focus:border-(--brand-gold) focus:ring-2 focus:ring-(--brand-gold)/20",
        className,
      )}
      {...props}
    />
  );
}
