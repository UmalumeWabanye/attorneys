import Link from "next/link";

import { attorneys } from "@/data/attorneys";
import { articles } from "@/data/articles";
import { caseStudies } from "@/data/cases";
import { practiceAreas } from "@/data/practice-areas";
import { pageMetadata } from "@/lib/metadata";

import { ConsultationForm } from "@/components/forms/consultation-form";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { HeroSection } from "@/sections/home/hero";
import { ArticleCard } from "@/sections/shared/article-card";
import { AttorneyCard } from "@/sections/shared/attorney-card";
import { CaseCard } from "@/sections/shared/case-card";
import { Newsletter } from "@/sections/shared/newsletter";
import { PracticeCard } from "@/sections/shared/practice-card";
import { ProcessSteps } from "@/sections/shared/process-steps";
import { StatisticsGrid } from "@/sections/shared/statistics-grid";
import { TestimonialCarousel } from "@/sections/shared/testimonial-carousel";

export const metadata = pageMetadata(
  "Premium Law Firm",
  "Lex & Partners Attorneys offers premium legal services with editorial-grade UX and trusted legal expertise.",
  "/",
);

export default function HomePage() {
  return (
    <div className="pb-20">
      <HeroSection />

      <Section className="space-y-6 py-16">
        <SectionHeading
          eyebrow="Practice Areas"
          title="Comprehensive legal services across private and commercial law"
          description="From corporate structuring to dispute resolution, our teams deliver strategic representation tailored to your legal goals."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.slice(0, 6).map((area, index) => (
            <Reveal key={area.id} delay={index * 0.06}>
              <PracticeCard area={area} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="space-y-6 py-16">
        <SectionHeading
          eyebrow="Firm Statistics"
          title="Measured excellence with a proven record"
        />
        <StatisticsGrid />
      </Section>

      <Section className="space-y-6 py-16">
        <SectionHeading
          eyebrow="Attorney Spotlight"
          title="Experienced legal professionals, one cohesive standard"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {attorneys.slice(0, 3).map((attorney, index) => (
            <Reveal key={attorney.id} delay={index * 0.08}>
              <AttorneyCard attorney={attorney} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="space-y-6 py-16">
        <SectionHeading
          eyebrow="Case Results"
          title="Recent success stories and strategic legal outcomes"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {caseStudies.slice(0, 6).map((item) => (
            <CaseCard key={item.id} caseStudy={item} />
          ))}
        </div>
      </Section>

      <Section className="space-y-6 py-16">
        <SectionHeading eyebrow="Client Testimonials" title="Why clients trust Lex & Partners" />
        <TestimonialCarousel />
      </Section>

      <Section className="space-y-6 py-16">
        <SectionHeading
          eyebrow="Our Process"
          title="A transparent, disciplined engagement model"
        />
        <ProcessSteps />
      </Section>

      <Section className="space-y-6 py-16">
        <SectionHeading
          eyebrow="Latest Articles"
          title="Legal insights for informed decision-making"
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {articles.slice(0, 3).map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </Section>

      <Section className="py-16">
        <div className="grid gap-8 rounded-sm border border-(--border) bg-(--surface-elevated) p-6 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">Consultation CTA</p>
            <h2 className="font-heading text-3xl text-(--text-strong) sm:text-4xl">
              Start with a strategic consultation.
            </h2>
            <p className="text-sm leading-relaxed text-(--text-muted)">
              Share your legal concern and our team will respond with a structured consultation plan.
            </p>
            <Button asChild variant="gold">
              <Link href="/contact">Go to Contact Page</Link>
            </Button>
          </div>
          <ConsultationForm compact />
        </div>
      </Section>

      <Section className="space-y-5 py-16">
        <SectionHeading
          eyebrow="Newsletter"
          title="Receive practical legal updates"
          description="Monthly insights on compliance, transactions, disputes, and risk strategy."
        />
        <Newsletter />
      </Section>
    </div>
  );
}
