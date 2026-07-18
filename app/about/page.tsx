import { pageMetadata } from "@/lib/metadata";

import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatisticsGrid } from "@/sections/shared/statistics-grid";

const timeline = [
  { year: "1998", title: "Firm Founded", text: "Lex & Partners launched as a boutique corporate and litigation practice." },
  { year: "2005", title: "National Expansion", text: "Opened offices in Cape Town and Durban to support growing client demand." },
  { year: "2014", title: "Cross-Border Capability", text: "Built regional legal advisory partnerships for multinational clients." },
  { year: "2022", title: "Digital Client Services", text: "Introduced modern client workflows and remote consultation services." },
];

export const metadata = pageMetadata(
  "About",
  "Learn about Lex & Partners history, values, leadership, and community commitments.",
  "/about",
);

export default function AboutPage() {
  return (
    <div className="pb-20">
      <Section className="space-y-4 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">About The Firm</p>
        <h1 className="font-heading text-4xl text-(--text-strong) sm:text-5xl">A modern firm grounded in legal excellence</h1>
        <p className="max-w-3xl text-base text-(--text-muted)">
          Lex & Partners was built on a simple principle: clients deserve legal counsel that is both technically rigorous and practically decisive.
        </p>
      </Section>

      <Section className="grid gap-6 py-8 lg:grid-cols-3">
        <article className="rounded-sm border border-(--border) bg-(--surface-elevated) p-6">
          <h2 className="font-heading text-2xl text-(--text-strong)">Mission</h2>
          <p className="mt-2 text-sm text-(--text-muted)">Deliver trusted legal outcomes through strategy, discipline, and clear client communication.</p>
        </article>
        <article className="rounded-sm border border-(--border) bg-(--surface-elevated) p-6">
          <h2 className="font-heading text-2xl text-(--text-strong)">Vision</h2>
          <p className="mt-2 text-sm text-(--text-muted)">Become the most trusted premium legal partner for modern businesses and private clients.</p>
        </article>
        <article className="rounded-sm border border-(--border) bg-(--surface-elevated) p-6">
          <h2 className="font-heading text-2xl text-(--text-strong)">Values</h2>
          <p className="mt-2 text-sm text-(--text-muted)">Integrity, precision, accountability, empathy, and excellence in every engagement.</p>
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
        <SectionHeading eyebrow="Awards & Impact" title="Recognition and community work" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            "Chambers Regional Excellence Award",
            "Top Employer in Legal Services",
            "Pro Bono Impact Partner Award",
            "Corporate Counsel Choice Award",
          ].map((item) => (
            <div key={item} className="rounded-sm border border-(--border) bg-(--surface-elevated) p-4 text-sm text-(--text-muted)">
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section className="space-y-6 py-12">
        <SectionHeading eyebrow="Firm Statistics" title="Scale with substance" />
        <StatisticsGrid />
      </Section>
    </div>
  );
}
