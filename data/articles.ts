import { Article } from "@/types";

const articleSeed = [
  ["what-is-a-deceased-estate", "What Is a Deceased Estate?", "General News", "2026-03-03"],
  ["understanding-evictions", "Understanding Evictions", "General News", "2025-07-23"],
  ["unfair-dismissals", "Unfair Dismissals", "Labour Law", "2025-05-29"],
  [
    "rights-and-obligations-when-stopped-by-a-traffic-officer",
    "Rights and Obligations when Stopped by a Traffic Officer",
    "Criminal Law",
    "2023-08-08",
  ],
  ["civil-litigation-overview", "Civil Litigation: What Clients Should Know", "Civil Litigation", "2025-02-01"],
  ["commercial-law-overview", "Commercial Law for Modern Businesses", "Commercial Law", "2025-02-08"],
  ["conveyancing-basics", "Conveyancing: Property Transfer Basics", "Conveyancing", "2025-02-15"],
  ["criminal-law-process", "Criminal Law Process in South Africa", "Criminal Law", "2025-02-22"],
  ["labour-law-rights", "Labour Law Rights and Obligations", "Labour Law", "2025-03-01"],
  ["contracts-and-litigation", "When Contract Matters Become Litigation", "Contracts", "2025-03-15"],
] as const;

export const articles: Article[] = articleSeed.map(([slug, title, category, publishedAt], index) => ({
  id: `article-${index + 1}`,
  slug,
  title,
  excerpt: `A practical legal perspective on ${title.toLowerCase()} for clients seeking clear guidance and legally sound decisions.`,
  content:
    "Legal outcomes improve when planning, evidence, and timing are aligned. This insight provides practical context to help clients prepare for legal processes and make informed decisions.",
  category,
  author: index % 2 === 0 ? "Alexander Opperman" : "WA Opperman Attorneys Team",
  publishedAt: new Date(`${publishedAt}T00:00:00Z`).toISOString(),
  readTime: `${4 + (index % 7)} min read`,
  featured: index < 4,
}));

export const articleMap = new Map(articles.map((article) => [article.slug, article]));
