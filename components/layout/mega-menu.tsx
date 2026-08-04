import Link from "next/link";

import { practiceAreas } from "@/data/practice-areas";

export function MegaMenu() {
  return (
    <div className="invisible absolute left-1/2 top-full z-40 mt-2 w-180 -translate-x-1/2 rounded-sm border border-(--border) bg-(--surface-elevated) p-5 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
      <p className="mb-3 text-xs uppercase tracking-[0.2em] text-(--text-muted)">Practice Areas</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {practiceAreas.slice(0, 12).map((item) => (
          <Link
            key={item.slug}
            href={`/practice-areas/${item.slug}`}
            className="rounded-sm border border-(--border) bg-(--surface) px-3 py-2 text-sm text-(--text-strong) transition-colors hover:border-(--brand-gold)"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
