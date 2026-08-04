import { faqs } from "@/data/faqs";
import { firm } from "@/data/firm";
import { offices } from "@/data/offices";
import { pageMetadata } from "@/lib/metadata";

import { ConsultationForm } from "@/components/forms/consultation-form";
import { Accordion } from "@/components/ui/accordion";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = pageMetadata(
  "Contact",
  "Contact WA Opperman Attorneys and book a legal consultation with our Johannesburg, Paarl, or Cape Town teams.",
  "/contact",
);

export default function ContactPage() {
  return (
    <div className="pb-20">
      <Section className="space-y-4 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">Contact</p>
        <h1 className="font-heading text-4xl text-(--text-strong) sm:text-5xl">Get in touch with our legal team</h1>
        <p className="max-w-3xl text-base text-(--text-muted)">
          Share your legal matter and we will connect you with the most suitable attorney and consultation schedule.
        </p>
        <div className="flex flex-wrap gap-4 text-sm text-(--text-muted)">
          <a href={`tel:${firm.officeHoursPhone.replace(/\s+/g, "")}`} className="hover:text-(--text-strong)">
            Office Hours: {firm.officeHoursPhone}
          </a>
          <a href={`tel:${firm.afterHoursPhone.replace(/\s+/g, "")}`} className="hover:text-(--text-strong)">
            After Hours: {firm.afterHoursPhone}
          </a>
          <a href={`mailto:${firm.primaryEmail}`} className="hover:text-(--text-strong)">
            {firm.primaryEmail}
          </a>
        </div>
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
                  <p className="text-xs text-(--text-muted)">
                    <a href={`tel:${office.phone.replace(/\s+/g, "")}`} className="hover:text-(--text-strong)">
                      Office Hours Phone: {office.phone}
                    </a>
                  </p>
                  {office.afterHoursPhone ? (
                    <p className="text-xs text-(--text-muted)">
                      <a href={`tel:${office.afterHoursPhone.replace(/\s+/g, "")}`} className="hover:text-(--text-strong)">
                        After Hours Phone: {office.afterHoursPhone}
                      </a>
                    </p>
                  ) : null}
                  <p className="text-xs text-(--text-muted)">
                    <a href={`mailto:${office.email}`} className="hover:text-(--text-strong)">
                      {office.email}
                    </a>
                  </p>
                  <p className="text-xs text-(--text-muted)">{office.hours}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-sm border border-(--border) bg-(--surface-elevated) p-5">
            <h3 className="font-heading text-xl text-(--text-strong)">Head Office Map</h3>
            <div className="mt-3 overflow-hidden rounded-sm border border-(--border) bg-(--surface)">
              <iframe
                title="WA Opperman Attorneys Johannesburg office map"
                src={offices[0].mapEmbedUrl}
                className="h-56 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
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
