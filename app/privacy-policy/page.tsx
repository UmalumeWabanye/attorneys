import { firm } from "@/data/firm";
import { pageMetadata } from "@/lib/metadata";

import { Section } from "@/components/ui/section";

export const metadata = pageMetadata(
  "Privacy Policy",
  `Read the privacy policy resources for ${firm.name}.`,
  "/privacy-policy",
);

export default function PrivacyPolicyPage() {
  return (
    <div className="pb-20">
      <Section className="space-y-4 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">Legal</p>
        <h1 className="font-heading text-4xl text-(--text-strong) sm:text-5xl">Privacy Policy</h1>
        <p className="max-w-3xl text-base text-(--text-muted)">
          WA Opperman Attorneys publishes its privacy policy document online. You can open the latest published version below.
        </p>
      </Section>

      <Section className="py-8">
        <article className="rounded-sm border border-(--border) bg-(--surface-elevated) p-6">
          <h2 className="font-heading text-2xl text-(--text-strong)">Official Policy Document</h2>
          <p className="mt-3 text-sm text-(--text-muted)">
            This link opens the official privacy policy document published by WA Opperman Attorneys.
          </p>
          <a
            href={firm.legal.privacyPolicy}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex text-sm font-medium text-(--brand-navy)"
          >
            Open Privacy Policy (PDF)
          </a>
        </article>
      </Section>
    </div>
  );
}