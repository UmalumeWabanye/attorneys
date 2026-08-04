import { pageMetadata } from "@/lib/metadata";
import { firm } from "@/data/firm";

import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatisticsGrid } from "@/sections/shared/statistics-grid";

const timeline = [
  { year: "2017", title: "Firm Founded", text: "WA Opperman Attorneys was established in July 2017 by Willem Alexander Opperman." },
  { year: "2018", title: "General-Practice Growth", text: "The firm expanded support across civil, commercial, conveyancing, criminal, labour, contracts, and litigation matters." },
  { year: "2023", title: "International Client Support", text: "The team continued serving clients locally and internationally, including in England, Portugal, Thailand, New Zealand, Dubai, Australia, and the USA." },
  { year: "2026", title: "Expanded Team Presence", text: "The firm strengthened its service footprint across Johannesburg, Paarl, and Cape Town branches." },
];

export const metadata = pageMetadata(
  "About",
  `Learn about ${firm.name}, its history, leadership, and values.`,
  "/about",
);

export default function AboutPage() {
  return (
    <div className="pb-20">
      <Section className="space-y-4 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">About The Firm</p>
        <h1 className="font-heading text-4xl text-(--text-strong) sm:text-5xl">A general-practice firm built on professional service</h1>
        <p className="max-w-3xl text-base text-(--text-muted)">
          WA Opperman Attorneys was founded on a clear principle: deliver innovative legal services while maintaining a high standard of professionalism in every matter.
        </p>
      </Section>

      <Section className="grid gap-6 py-8 lg:grid-cols-3">
        <article className="rounded-sm border border-(--border) bg-(--surface-elevated) p-6">
          <h2 className="font-heading text-2xl text-(--text-strong)">Mission</h2>
          <p className="mt-2 text-sm text-(--text-muted)">Provide innovative and professional legal services with practical, client-focused support.</p>
        </article>
        <article className="rounded-sm border border-(--border) bg-(--surface-elevated) p-6">
          <h2 className="font-heading text-2xl text-(--text-strong)">Vision</h2>
          <p className="mt-2 text-sm text-(--text-muted)">Remain a trusted legal partner for individuals and businesses across South Africa.</p>
        </article>
        <article className="rounded-sm border border-(--border) bg-(--surface-elevated) p-6">
          <h2 className="font-heading text-2xl text-(--text-strong)">Values</h2>
          <p className="mt-2 text-sm text-(--text-muted)">Integrity, professionalism, practical legal thinking, and strong client communication.</p>
        </article>
      </Section>

      <Section className="space-y-6 py-12">
        <SectionHeading eyebrow="Timeline" title="Our firm journey" />
        <div className="grid gap-4 md:grid-cols-2">
          {timeline.map((item) => (
            <article key={item.year} className="rounded-sm border border-(--border) bg-(--surface-elevated) p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-(--brand-gold)">{item.year}</p>
              <h3 className="mt-2 font-heading text-2xl text-(--text-strong)">{item.title}</h3>
              <p className="mt-2 text-sm text-(--text-muted)">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="space-y-6 py-12">
        <SectionHeading eyebrow="Client Reach" title="Serving clients locally and internationally" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            "South Africa",
            "England",
            "Portugal",
            "Thailand",
            "New Zealand",
            "Dubai",
            "Australia",
            "USA",
          ].map((item) => (
            <div key={item} className="rounded-sm border border-(--border) bg-(--surface-elevated) p-4 text-sm text-(--text-muted)">
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section className="space-y-6 py-12">
        <SectionHeading eyebrow="Firm Statistics" title="Verified firm profile" />
        <StatisticsGrid />
      </Section>
    </div>
  );
}
