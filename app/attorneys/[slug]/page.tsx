import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { attorneyMap, attorneys } from "@/data/attorneys";
import { pageMetadata } from "@/lib/metadata";

import { ConsultationForm } from "@/components/forms/consultation-form";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Section } from "@/components/ui/section";
import { Tabs } from "@/components/ui/tabs";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return attorneys.map((attorney) => ({ slug: attorney.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const attorney = attorneyMap.get(slug);

  if (!attorney) {
    return pageMetadata("Attorney", "Attorney profile", "/attorneys");
  }

  return pageMetadata(attorney.name, attorney.biography, `/attorneys/${attorney.slug}`);
}

export default async function AttorneyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const attorney = attorneyMap.get(slug);

  if (!attorney) {
    notFound();
  }

  const tabItems = [
    {
      id: "practice",
      label: "Practice Areas",
      content: (
        <ul className="list-disc space-y-1 pl-5">
          {attorney.practiceAreas.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: "experience",
      label: "Experience",
      content: (
        <ul className="list-disc space-y-1 pl-5">
          {attorney.experience.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: "education",
      label: "Qualifications",
      content: (
        <ul className="list-disc space-y-1 pl-5">
          {attorney.education.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: "awards",
      label: "Awards",
      content: (
        <ul className="list-disc space-y-1 pl-5">
          {attorney.awards.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ),
    },
  ].filter((item) => {
    if (item.id === "awards") {
      return attorney.awards.length > 0;
    }

    return true;
  });

  return (
    <div className="pb-20">
      <Section className="space-y-6 py-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Attorneys", href: "/attorneys" },
            { label: attorney.name },
          ]}
        />
        <div className="grid gap-6 rounded-sm border border-(--border) bg-(--surface-elevated) p-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative aspect-4/5 overflow-hidden rounded-sm border border-(--border) bg-(--surface)">
            <Image
              src={attorney.photo}
              alt={attorney.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">{attorney.title}</p>
            <h1 className="font-heading text-4xl text-(--text-strong)">{attorney.name}</h1>
            <p className="text-sm leading-relaxed text-(--text-muted)">{attorney.biography}</p>
            <p className="text-sm text-(--text-muted)">
              Email:{" "}
              <a href={`mailto:${attorney.email}`} className="hover:text-(--text-strong)">
                {attorney.email}
              </a>
            </p>
            <p className="text-sm text-(--text-muted)">
              Phone:{" "}
              <a href={`tel:${attorney.phone.replace(/\s+/g, "")}`} className="hover:text-(--text-strong)">
                {attorney.phone}
              </a>
            </p>
            <Link href={attorney.linkedin} target="_blank" rel="noreferrer" className="text-sm font-medium text-(--brand-navy)">
              LinkedIn Profile
            </Link>
          </div>
        </div>
      </Section>

      <Section className="space-y-6 py-8">
        <Tabs items={tabItems} />
      </Section>

      <Section className="py-10">
        <div className="rounded-sm border border-(--border) bg-(--surface-elevated) p-6">
          <h2 className="font-heading text-3xl text-(--text-strong)">Book a consultation with {attorney.name}</h2>
          <p className="mt-2 text-sm text-(--text-muted)">Share your legal matter and our team will coordinate a suitable consultation slot.</p>
          <div className="mt-6">
            <ConsultationForm compact />
          </div>
        </div>
      </Section>
    </div>
  );
}
