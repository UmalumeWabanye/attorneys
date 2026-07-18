"use client";

import { useMemo, useState } from "react";

import { Article } from "@/types";

import { Input } from "@/components/ui/input";
import { Pagination } from "@/components/ui/pagination";
import { ArticleCard } from "@/sections/shared/article-card";

type InsightsListProps = {
  items: Article[];
};

const PAGE_SIZE = 9;

export function InsightsList({ items }: InsightsListProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);

  const categories = useMemo(() => ["All", ...new Set(items.map((item) => item.category))], [items]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesQuery = [item.title, item.excerpt, item.author]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesCategory = category === "All" || item.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [items, query, category]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);

  const paged = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-[1fr_auto]">
        <Input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
          placeholder="Search articles"
          aria-label="Search articles"
        />
        <select
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            setPage(1);
          }}
          className="h-11 rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] px-3 text-sm"
          aria-label="Filter by category"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {paged.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>

      <Pagination page={currentPage} pageCount={pageCount} onPageChange={setPage} />
    </div>
  );
}
