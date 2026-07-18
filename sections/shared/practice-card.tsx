import Link from "next/link";
import { ArrowRight, Briefcase, Building2, FileSignature, Gavel, Handshake, HeartHandshake, Landmark, Lightbulb, Plane, Scale, ScrollText, Shield, Siren, Users, BadgeCheck } from "lucide-react";

import { PracticeArea } from "@/types";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Briefcase,
  Building2,
  FileSignature,
  Gavel,
  Handshake,
  HeartHandshake,
  Landmark,
  Lightbulb,
  Plane,
  Scale,
  ScrollText,
  Shield,
  Siren,
  Users,
  BadgeCheck,
};

type PracticeCardProps = {
  area: PracticeArea;
};

export function PracticeCard({ area }: PracticeCardProps) {
  const Icon = iconMap[area.icon] ?? Briefcase;

  return (
    <Card className="group flex h-full flex-col hover:-translate-y-0.5 hover:border-(--brand-gold)">
      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-(--border) bg-(--surface) text-(--brand-navy)">
        <Icon className="h-5 w-5" />
      </div>
      <CardTitle>{area.name}</CardTitle>
      <CardDescription className="mt-2 flex-1">{area.shortDescription}</CardDescription>
      <div className="mt-6">
        <Link
          href={`/practice-areas/${area.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-(--brand-navy)"
        >
          Explore service <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </Card>
  );
}
