import Link from "next/link";
import { notFound } from "next/navigation";

import { practiceAreaMap, practiceAreas } from "@/data/practice-areas";
import { pageMetadata } from "@/lib/metadata";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return practiceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const area = practiceAreaMap.get(slug);

  if (!area) {
    return pageMetadata("Practice Area", "Practice area details", "/practice-areas");
  }

  return pageMetadata(area.name, area.shortDescription, `/practice-areas/${area.slug}`);
}

export default async function PracticeAreaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const area = practiceAreaMap.get(slug);

  if (!area) {
    notFound();
  }

  const related = area.relatedSlugs
    .map((slug) => practiceAreaMap.get(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="pb-20">
      <Section className="space-y-5 py-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Practice Areas", href: "/practice-areas" },
            { label: area.name },
          ]}
        />
        <h1 className="font-heading text-4xl text-(--text-strong) sm:text-5xl">{area.name}</h1>
        <p className="max-w-3xl text-base text-(--text-muted)">{area.description}</p>
      </Section>

      <Section className="grid gap-6 py-8 lg:grid-cols-3">
        <div className="space-y-3 rounded-sm border border-(--border) bg-(--surface-elevated) p-5 lg:col-span-2">
          <SectionHeading eyebrow="Who It Is For" title="Ideal clients" />
          <ul className="list-disc space-y-2 pl-5 text-sm text-(--text-muted)">
            {area.whoItsFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-3 rounded-sm border border-(--border) bg-(--surface-elevated) p-5 lg:self-start">
          <p className="text-xs uppercase tracking-[0.18em] text-(--text-muted)">Need urgent assistance?</p>
          <p className="text-sm text-(--text-muted)">Our team can prioritize urgent legal matters and provide immediate triage guidance.</p>
          <Button asChild>
            <Link href="/contact">Request Consultation</Link>
          </Button>
        </div>
      </Section>

      <Section className="space-y-5 py-8">
        <SectionHeading eyebrow="Common Legal Issues" title="Representative issues we handle" />
        <div className="grid gap-4 md:grid-cols-2">
          {area.commonIssues.map((issue) => (
            <div key={issue} className="rounded-sm border border-(--border) bg-(--surface-elevated) p-4 text-sm text-(--text-muted)">
              {issue}
            </div>
          ))}
        </div>
      </Section>

      <Section className="space-y-5 py-8">
        <SectionHeading eyebrow="Legal Process" title="How we approach your matter" />
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {area.process.map((step, index) => (
            <li key={step} className="rounded-sm border border-(--border) bg-(--surface-elevated) p-4 text-sm text-(--text-muted)">
              <p className="mb-2 text-xs uppercase tracking-[0.18em] text-(--brand-gold)">Step {index + 1}</p>
              {step}
            </li>
          ))}
        </ol>
      </Section>

      <Section className="space-y-5 py-8">
        <SectionHeading eyebrow="FAQs" title="Questions about this practice area" />
        <div className="space-y-4">
          {area.faqs.map((faq) => (
            <article key={faq.question} className="rounded-sm border border-(--border) bg-(--surface-elevated) p-4">
              <h3 className="font-medium text-(--text-strong)">{faq.question}</h3>
              <p className="mt-2 text-sm text-(--text-muted)">{faq.answer}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="space-y-5 py-8">
        <SectionHeading eyebrow="Related Services" title="Explore related practice areas" />
        <div className="flex flex-wrap gap-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/practice-areas/${item.slug}`}
              className="rounded-sm border border-(--border) bg-(--surface-elevated) px-4 py-2 text-sm text-(--text-strong)"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
}
