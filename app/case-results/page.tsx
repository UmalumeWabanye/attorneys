import { caseStudies } from "@/data/cases";
import { firm } from "@/data/firm";
import { testimonials } from "@/data/testimonials";
import { pageMetadata } from "@/lib/metadata";

import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { CaseCard } from "@/sections/shared/case-card";

export const metadata = pageMetadata(
  "Case Results",
  `Explore representative legal outcomes and matters handled by ${firm.name}.`,
  "/case-results",
);

export default function CaseResultsPage() {
  return (
    <div className="pb-20">
      <Section className="space-y-4 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">Case Results</p>
        <h1 className="font-heading text-4xl text-(--text-strong) sm:text-5xl">Representative legal matters across industries</h1>
      </Section>

      <Section className="space-y-5 py-8">
        <SectionHeading eyebrow="Featured Cases" title="Strategic success stories" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((item) => (
            <CaseCard key={item.id} caseStudy={item} />
          ))}
        </div>
      </Section>

      <Section className="space-y-5 py-10">
        <SectionHeading eyebrow="Client Feedback" title="Public testimonials and references" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 6).map((item) => (
            <article key={item.id} className="rounded-sm border border-(--border) bg-(--surface-elevated) p-4">
              <p className="text-sm text-(--text-muted)">&ldquo;{item.quote}&rdquo;</p>
              <p className="mt-4 text-sm font-medium text-(--text-strong)">{item.name}</p>
              <p className="text-xs text-(--text-muted)">{item.practiceArea}</p>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
