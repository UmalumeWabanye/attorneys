import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { firm } from "@/data/firm";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function HeroSection() {
  return (
    <Section className="grid items-center gap-8 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
      <Reveal>
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.25em] text-(--brand-gold)">{firm.name}</p>
          <h1 className="font-heading text-4xl leading-[1.05] text-(--text-strong) sm:text-6xl lg:text-7xl">
            Innovative, professional legal services you can trust.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-(--text-muted) sm:text-lg">
            Founded in 2017, WA Opperman Attorneys provides general-practice legal support across civil litigation, commercial law, conveyancing, criminal law, labour law, contracts, and litigation.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/contact">Contact Us Today</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/practice-areas">Explore Services</Link>
            </Button>
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="overflow-hidden rounded-sm border border-(--border) bg-(--surface-elevated) shadow-sm">
          <div className="relative aspect-[4/5]">
            <Image
              src={firm.heroImageUrl}
              alt="WA Opperman Attorneys legal consultation"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <div className="grid gap-4 p-6 sm:grid-cols-3 sm:p-8">
            <div className="sm:col-span-2">
              <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">General Practice Law Firm</p>
              <h2 className="mt-3 font-heading text-3xl text-(--text-strong)">Clear advice for complex legal matters</h2>
              <p className="mt-4 text-sm leading-relaxed text-(--text-muted)">
                Our team assists clients locally and internationally, with practical legal guidance tailored to each matter.
              </p>
            </div>
            <div className="rounded-sm border border-(--border) bg-(--surface) p-4 text-sm text-(--text-muted)">
              <p className="text-xs uppercase tracking-[0.18em] text-(--brand-gold)">Head Office</p>
              <p className="mt-2">412 Ontdekkers Road, Florida Park, Roodepoort, Gauteng.</p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
