import Image from "next/image";

import { faqs } from "@/data/faqs";
import { offices } from "@/data/offices";
import { pageMetadata } from "@/lib/metadata";

import { ConsultationForm } from "@/components/forms/consultation-form";
import { Accordion } from "@/components/ui/accordion";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = pageMetadata(
  "Contact",
  "Book a legal consultation with Lex & Partners and connect with our legal teams across offices.",
  "/contact",
);

export default function ContactPage() {
  return (
    <div className="pb-20">
      <Section className="space-y-4 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">Contact</p>
        <h1 className="font-heading text-4xl text-(--text-strong) sm:text-5xl">Book your consultation</h1>
        <p className="max-w-3xl text-base text-(--text-muted)">
          Share your legal matter and we will connect you with the most suitable attorney and consultation schedule.
        </p>
      </Section>

      <Section className="grid gap-6 py-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-sm border border-(--border) bg-(--surface-elevated) p-6">
          <ConsultationForm />
        </div>

        <aside className="space-y-4">
          <div className="rounded-sm border border-(--border) bg-(--surface-elevated) p-5">
            <h2 className="font-heading text-2xl text-(--text-strong)">Office Information</h2>
            <div className="mt-4 space-y-4">
              {offices.map((office) => (
                <article key={office.id} className="border-t border-(--border) pt-3 first:border-0 first:pt-0">
                  <h3 className="text-sm font-medium text-(--text-strong)">{office.city}</h3>
                  <p className="text-xs text-(--text-muted)">{office.address}</p>
                  <p className="text-xs text-(--text-muted)">{office.phone}</p>
                  <p className="text-xs text-(--text-muted)">{office.email}</p>
                  <p className="text-xs text-(--text-muted)">{office.hours}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-sm border border-(--border) bg-(--surface-elevated) p-5">
            <h3 className="font-heading text-xl text-(--text-strong)">Map Placeholder</h3>
            <div className="mt-3 overflow-hidden rounded-sm border border-dashed border-(--border) bg-(--surface)">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
                alt="Map and city navigation visual"
                width={1200}
                height={720}
                className="h-36 w-full object-cover"
              />
            </div>
          </div>
        </aside>
      </Section>

      <Section className="space-y-6 py-12">
        <SectionHeading eyebrow="FAQ" title="Consultation questions" />
        <Accordion
          items={faqs.map((item) => ({
            id: item.id,
            title: item.question,
            content: item.answer,
          }))}
        />
      </Section>
    </div>
  );
}
