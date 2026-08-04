import Link from "next/link";

import { firm } from "@/data/firm";
import { pageMetadata } from "@/lib/metadata";

import { Section } from "@/components/ui/section";

export const metadata = pageMetadata(
  "Terms & Conditions",
  `Terms and conditions for use of the ${firm.name} website and enquiry channels.`,
  "/terms-and-conditions",
);

export default function TermsAndConditionsPage() {
  return (
    <div className="pb-20">
      <Section className="space-y-4 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">Legal</p>
        <h1 className="font-heading text-4xl text-(--text-strong) sm:text-5xl">Terms & Conditions</h1>
        <p className="max-w-3xl text-base text-(--text-muted)">
          These terms govern use of this website and enquiry channels. They do not create an attorney-client relationship unless
          formally agreed in writing by WA Opperman Attorneys.
        </p>
      </Section>

      <Section className="space-y-4 py-8">
        <article className="rounded-sm border border-(--border) bg-(--surface-elevated) p-6 text-sm text-(--text-muted)">
          <h2 className="font-heading text-2xl text-(--text-strong)">Website Use</h2>
          <p className="mt-2">
            Information on this website is general and may not constitute legal advice for your specific matter. Always seek
            professional legal advice tailored to your circumstances.
          </p>

          <h2 className="mt-6 font-heading text-2xl text-(--text-strong)">No Automatic Engagement</h2>
          <p className="mt-2">
            Submitting a contact form, email, or telephone enquiry does not by itself create an attorney-client relationship.
            Formal engagement begins only once conflict checks and engagement terms are completed.
          </p>

          <h2 className="mt-6 font-heading text-2xl text-(--text-strong)">Confidentiality and Data</h2>
          <p className="mt-2">
            We handle personal information in accordance with applicable law and our published privacy policy.
          </p>

          <h2 className="mt-6 font-heading text-2xl text-(--text-strong)">Contact</h2>
          <p className="mt-2">
            For legal terms or engagement questions, contact us at <a href={`mailto:${firm.primaryEmail}`} className="text-(--brand-navy)">{firm.primaryEmail}</a> or
            via the <Link href="/contact" className="text-(--brand-navy)">contact page</Link>.
          </p>
        </article>
      </Section>
    </div>
  );
}