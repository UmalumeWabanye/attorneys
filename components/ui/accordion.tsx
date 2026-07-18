"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

type AccordionItem = {
  id: string;
  title: string;
  content: string;
};

type AccordionProps = {
  items: AccordionItem[];
};

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? "");

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;

        return (
          <div key={item.id} className="rounded-sm border border-(--border) bg-(--surface-elevated)">
            <button
              type="button"
              className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-(--text-strong)"
              onClick={() => setOpenId(isOpen ? "" : item.id)}
              aria-expanded={isOpen}
              aria-controls={`accordion-${item.id}`}
            >
              {item.title}
              <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen ? "rotate-180" : "")}/>
            </button>
            {isOpen ? (
              <div id={`accordion-${item.id}`} className="border-t border-(--border) px-5 py-4 text-sm leading-relaxed text-(--text-muted)">
                {item.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
