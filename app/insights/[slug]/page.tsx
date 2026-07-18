import Link from "next/link";
import { notFound } from "next/navigation";

import { articleMap, articles } from "@/data/articles";
import { pageMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ArticleCard } from "@/sections/shared/article-card";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = articleMap.get(slug);

  if (!article) {
    return pageMetadata("Insight", "Legal article", "/insights");
  }

  return pageMetadata(article.title, article.excerpt, `/insights/${article.slug}`);
}

export default async function InsightDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = articleMap.get(slug);

  if (!article) {
    notFound();
  }

  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <div className="pb-20">
      <Section className="space-y-5 py-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Insights", href: "/insights" },
            { label: article.title },
          ]}
        />
        <h1 className="max-w-4xl font-heading text-4xl text-(--text-strong) sm:text-5xl">{article.title}</h1>
        <div className="flex flex-wrap gap-3 text-sm text-(--text-muted)">
          <span>{article.author}</span>
          <span>{formatDate(article.publishedAt)}</span>
          <span>{article.readTime}</span>
        </div>
      </Section>

      <Section className="py-8">
        <article className="rounded-sm border border-(--border) bg-(--surface-elevated) p-6 text-sm leading-relaxed text-(--text-muted)">
          <p>{article.content}</p>
          <p className="mt-4">
            Strong legal outcomes rely on preparation, clear communication, and pragmatic strategy. Clients benefit most when legal planning starts early and remains connected to operational goals.
          </p>
          <p className="mt-4">
            If your team is facing similar legal pressures, a focused consultation can identify immediate opportunities to reduce exposure and protect long-term value.
          </p>
          <p className="mt-6">
            <Link href="/contact" className="font-medium text-(--brand-navy)">
              Book a consultation
            </Link>
          </p>
        </article>
      </Section>

      <Section className="space-y-6 py-12">
        <SectionHeading eyebrow="Related Articles" title="Continue reading" />
        <div className="grid gap-4 lg:grid-cols-3">
          {related.map((item) => (
            <ArticleCard key={item.id} article={item} />
          ))}
        </div>
      </Section>
    </div>
  );
}
