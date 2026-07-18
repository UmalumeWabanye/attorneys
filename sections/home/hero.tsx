import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function HeroSection() {
  return (
    <Section className="grid min-h-[70vh] items-end gap-8 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
      <Reveal>
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.25em] text-(--brand-gold)">Lex & Partners Attorneys</p>
          <h1 className="font-heading text-4xl leading-[1.05] text-(--text-strong) sm:text-6xl lg:text-7xl">
            Trusted legal counsel for critical decisions.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-(--text-muted) sm:text-lg">
            Premium legal representation across corporate, family, property, litigation, and regulatory matters. We combine strategy, precision, and discretion to secure outcomes that matter.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/contact">Book Consultation</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/practice-areas">Explore Services</Link>
            </Button>
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="overflow-hidden rounded-sm border border-(--border) bg-(--surface-elevated)">
          <div className="relative aspect-[4/5]">
            <Image
              src="/images/editorial-hero.svg"
              alt="Editorial legal brand composition"
              fill
              className="object-cover"
              priority
              unoptimized
            />
          </div>
          <div className="p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">Editorial Standard</p>
            <h2 className="mt-3 font-heading text-3xl text-(--text-strong)">Clarity in complexity</h2>
            <p className="mt-4 text-sm leading-relaxed text-(--text-muted)">
              We provide decisive legal guidance to individuals, founders, and institutions navigating high-stakes legal environments.
            </p>
            <div className="mt-7 space-y-3 text-sm text-(--text-muted)">
              <p>1. Confidential Consultation</p>
              <p>2. Evidence-Led Strategy</p>
              <p>3. Focused Legal Execution</p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
