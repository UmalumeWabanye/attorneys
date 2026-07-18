"use client";

import { ArrowUp } from "lucide-react";

import { useScroll } from "@/hooks/use-scroll";

export function BackToTop() {
  const isVisible = useScroll(360);

  if (!isVisible) {
    return null;
  }

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 left-6 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-(--border) bg-(--surface-elevated) text-(--text-strong) shadow-sm transition-colors hover:bg-(--surface)"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
