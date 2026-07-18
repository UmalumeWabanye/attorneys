import Link from "next/link";

import { Article } from "@/types";
import { formatDate } from "@/lib/utils";

import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

type ArticleCardProps = {
  article: Article;
};

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Card className="flex h-full flex-col hover:-translate-y-0.5 hover:border-(--brand-gold)">
      <div className="mb-3 flex items-center justify-between gap-3">
        <Badge>{article.category}</Badge>
        <span className="text-xs text-(--text-muted)">{article.readTime}</span>
      </div>
      <CardTitle>{article.title}</CardTitle>
      <CardDescription className="mt-2">{article.excerpt}</CardDescription>
      <div className="mt-4 flex items-center justify-between pt-2">
        <span className="text-xs text-(--text-muted)">{formatDate(article.publishedAt)}</span>
        <Link href={`/insights/${article.slug}`} className="text-sm font-medium text-(--brand-navy)">
          Read article
        </Link>
      </div>
    </Card>
  );
}
