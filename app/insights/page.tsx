import { articles } from "@/data/articles";
import { pageMetadata } from "@/lib/metadata";

import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { InsightsList } from "@/sections/shared/insights-list";

export const metadata = pageMetadata(
  "Insights",
  "Read legal insights, practical guidance, and strategic legal updates from Lex & Partners.",
  "/insights",
);

export default function InsightsPage() {
  const featured = articles.find((item) => item.featured) ?? articles[0];

  return (
    <div className="pb-20">
      <Section className="space-y-4 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">Legal Insights</p>
        <h1 className="font-heading text-4xl text-(--text-strong) sm:text-5xl">Thoughtful legal analysis for modern clients</h1>
      </Section>

      <Section className="py-8">
        <article className="rounded-sm border border-(--border) bg-(--surface-elevated) p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-(--text-muted)">Featured Article</p>
          <h2 className="mt-3 font-heading text-3xl text-(--text-strong)">{featured.title}</h2>
          <p className="mt-3 max-w-3xl text-sm text-(--text-muted)">{featured.excerpt}</p>
        </article>
      </Section>

      <Section className="space-y-6 py-12">
        <SectionHeading eyebrow="All Articles" title="Browse by topic or search by keyword" />
        <InsightsList items={articles} />
      </Section>
    </div>
  );
}
