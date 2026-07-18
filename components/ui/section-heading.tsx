import { cn } from "@/lib/utils";

import { Badge } from "./badge";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl space-y-4", className)}>
      <Badge>{eyebrow}</Badge>
      <h2 className="font-heading text-3xl leading-tight text-(--text-strong) sm:text-4xl">{title}</h2>
      {description ? <p className="text-base leading-relaxed text-(--text-muted)">{description}</p> : null}
    </div>
  );
}
