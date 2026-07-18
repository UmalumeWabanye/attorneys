import { attorneys } from "@/data/attorneys";
import { pageMetadata } from "@/lib/metadata";

import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { AttorneyCard } from "@/sections/shared/attorney-card";

export const metadata = pageMetadata(
  "Attorneys",
  "Meet the attorneys of Lex & Partners across corporate, litigation, family, and regulatory law.",
  "/attorneys",
);

export default function AttorneysPage() {
  return (
    <div className="pb-20">
      <Section className="space-y-4 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">Attorney Directory</p>
        <h1 className="font-heading text-4xl text-(--text-strong) sm:text-5xl">Meet our legal team</h1>
        <p className="max-w-3xl text-base text-(--text-muted)">
          Our attorneys combine specialist expertise, courtroom experience, and commercial insight to deliver strategic legal outcomes.
        </p>
      </Section>

      <Section className="space-y-6 py-10">
        <SectionHeading eyebrow="Profiles" title="Experienced, multidisciplinary legal counsel" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {attorneys.map((attorney) => (
            <AttorneyCard key={attorney.id} attorney={attorney} />
          ))}
        </div>
      </Section>
    </div>
  );
}
