import Link from "next/link";

import { faqs } from "@/data/faqs";
import { legalServices } from "@/data/services";
import { practiceAreas } from "@/data/practice-areas";
import { pageMetadata } from "@/lib/metadata";

import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { PracticeCard } from "@/sections/shared/practice-card";

export const metadata = pageMetadata(
  "Practice Areas",
  "Explore premium legal services offered by Lex & Partners across corporate, private, and regulatory law.",
  "/practice-areas",
);

export default function PracticeAreasPage() {
  return (
    <div className="pb-20">
      <Section className="space-y-4 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">Practice Areas</p>
        <h1 className="font-heading text-4xl text-(--text-strong) sm:text-5xl">Legal services designed for clarity and outcomes</h1>
        <p className="max-w-3xl text-base leading-relaxed text-(--text-muted)">
          We provide specialist representation across transactional, contentious, and advisory legal disciplines. Every matter is approached with strategic depth and practical precision.
        </p>
      </Section>

      <Section className="space-y-5 py-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((area) => (
            <PracticeCard key={area.id} area={area} />
          ))}
        </div>
      </Section>

      <Section className="space-y-6 py-16">
        <SectionHeading
          eyebrow="Detailed Services"
          title="Representative legal services"
          description="A snapshot of structured support available across our practice groups."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {legalServices.map((service) => (
            <div key={service.id} className="rounded-sm border border-(--border) bg-(--surface-elevated) p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-(--text-muted)">{service.practiceArea}</p>
              <h3 className="mt-2 font-heading text-xl text-(--text-strong)">{service.title}</h3>
              <p className="mt-2 text-sm text-(--text-muted)">{service.summary}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="space-y-6 py-16">
        <SectionHeading eyebrow="Frequently Asked Questions" title="Questions clients often ask" />
        <Accordion
          items={faqs.map((item) => ({
            id: item.id,
            title: item.question,
            content: item.answer,
          }))}
        />
      </Section>

      <Section className="py-14">
        <div className="rounded-sm border border-(--border) bg-(--surface-elevated) p-8 text-center">
          <h2 className="font-heading text-3xl text-(--text-strong)">Need guidance on the right legal route?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-(--text-muted)">
            Book a consultation and we will recommend the most suitable practice team for your matter.
          </p>
          <Button asChild className="mt-6">
            <Link href="/contact">Book Consultation</Link>
          </Button>
        </div>
      </Section>
    </div>
  );
}
