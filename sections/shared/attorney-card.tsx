import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

import { Attorney } from "@/types";

import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

type AttorneyCardProps = {
  attorney: Attorney;
};

export function AttorneyCard({ attorney }: AttorneyCardProps) {
  return (
    <Card className="group flex h-full flex-col hover:-translate-y-0.5 hover:border-(--brand-gold)">
      <div className="relative mb-5 aspect-[4/5] overflow-hidden rounded-sm border border-(--border) bg-(--surface)">
        <Image
          src={attorney.photo}
          alt={attorney.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 33vw"
          unoptimized
        />
      </div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <CardTitle>{attorney.name}</CardTitle>
          <p className="mt-1 text-sm text-(--text-muted)">{attorney.title}</p>
        </div>
        <div className="inline-flex items-center gap-1 rounded-sm border border-(--border) px-2 py-1 text-xs text-(--text-muted)">
          <Star className="h-3.5 w-3.5 fill-(--brand-gold) text-(--brand-gold)" />
          {attorney.rating.toFixed(1)}
        </div>
      </div>
      <CardDescription className="mt-3 flex-1">{attorney.biography}</CardDescription>
      <div className="mt-4 flex flex-wrap gap-2">
        {attorney.practiceAreas.slice(0, 2).map((area) => (
          <Badge key={area}>{area}</Badge>
        ))}
      </div>
      <div className="mt-5">
        <Link href={`/attorneys/${attorney.slug}`} className="inline-flex text-sm font-medium text-(--brand-navy)">
          View profile
        </Link>
      </div>
    </Card>
  );
}
