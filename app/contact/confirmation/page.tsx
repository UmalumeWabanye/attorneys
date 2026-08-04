import Link from "next/link";

import { firm } from "@/data/firm";
import { pageMetadata } from "@/lib/metadata";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export const metadata = pageMetadata(
  "Consultation Request Received",
  `Your consultation request has been received by ${firm.name}.`,
  "/contact/confirmation",
);

export default function ContactConfirmationPage() {
  return (
    <Section className="py-24">
      <div className="mx-auto max-w-2xl rounded-sm border border-(--border) bg-(--surface-elevated) p-8 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-(--brand-gold)">Submission Confirmed</p>
        <h1 className="mt-3 font-heading text-4xl text-(--text-strong)">Thank you for your request</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-(--text-muted)">
          Your consultation request has been received. Our intake team will contact you shortly to confirm details and next steps.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Button asChild>
            <Link href="/">Return Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/attorneys">Meet Attorneys</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
