import { CaseStudy } from "@/types";

import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

type CaseCardProps = {
  caseStudy: CaseStudy;
};

export function CaseCard({ caseStudy }: CaseCardProps) {
  return (
    <Card className="flex h-full flex-col hover:-translate-y-0.5 hover:border-(--brand-gold)">
      <div className="mb-3 flex items-center justify-between gap-3">
        <Badge>{caseStudy.practiceArea}</Badge>
        <span className="text-xs text-(--text-muted)">{caseStudy.year}</span>
      </div>
      <CardTitle>{caseStudy.title}</CardTitle>
      <CardDescription className="mt-2">{caseStudy.summary}</CardDescription>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-(--text-muted)">{caseStudy.outcome}</p>
    </Card>
  );
}
