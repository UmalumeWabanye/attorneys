"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

type TabItem = {
  id: string;
  label: string;
  content: React.ReactNode;
};

type TabsProps = {
  items: TabItem[];
};

export function Tabs({ items }: TabsProps) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 border-b border-(--border) pb-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item.id)}
            className={cn(
              "rounded-sm px-4 py-2 text-sm transition-colors",
              active === item.id
                ? "bg-(--brand-navy) text-white"
                : "bg-(--surface) text-(--text-muted) hover:text-(--text-strong)",
            )}
            aria-selected={active === item.id}
            role="tab"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="rounded-sm border border-(--border) bg-(--surface-elevated) p-5 text-sm leading-relaxed text-(--text-muted)">
        {items.find((item) => item.id === active)?.content}
      </div>
    </div>
  );
}
