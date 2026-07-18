import * as React from "react";

import { cn } from "@/lib/utils";

type SelectOption = {
  value: string;
  label: string;
};

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  options: SelectOption[];
};

export function Select({ className, options, ...props }: SelectProps) {
  return (
    <select
      className={cn(
        "h-11 w-full rounded-sm border border-(--border) bg-(--surface-elevated) px-3 text-sm text-(--text-strong) outline-none transition-colors focus:border-(--brand-gold) focus:ring-2 focus:ring-(--brand-gold)/20",
        className,
      )}
      {...props}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
