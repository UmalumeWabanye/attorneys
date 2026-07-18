import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function HeroSection() {
  return (
    <Section className="grid items-center gap-8 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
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
        <div className="overflow-hidden rounded-sm border border-(--border) bg-(--surface-elevated) shadow-sm">
          <div className="relative aspect-[4/5]">
            <Image
              src="https://images.unsplash.com/photo-1528747045269-390fe33c19f7?auto=format&fit=crop&w=1200&q=80"
              alt="Professional legal consultation"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <div className="grid gap-4 p-6 sm:grid-cols-3 sm:p-8">
            <div className="sm:col-span-2">
              <p className="text-xs uppercase tracking-[0.2em] text-(--text-muted)">Editorial Standard</p>
              <h2 className="mt-3 font-heading text-3xl text-(--text-strong)">Clarity in complexity</h2>
              <p className="mt-4 text-sm leading-relaxed text-(--text-muted)">
                We provide decisive legal guidance to individuals, founders, and institutions navigating high-stakes legal environments.
              </p>
            </div>
            <div className="rounded-sm border border-(--border) bg-(--surface) p-4 text-sm text-(--text-muted)">
              <p className="text-xs uppercase tracking-[0.18em] text-(--brand-gold)">Focus</p>
              <p className="mt-2">Strategic consultation, evidence-led advice, and discreet execution.</p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
