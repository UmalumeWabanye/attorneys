"use client";

import useEmblaCarousel from "embla-carousel-react";

import { testimonials } from "@/data/testimonials";

import { Card } from "@/components/ui/card";

export function TestimonialCarousel() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" });

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex gap-4">
        {testimonials.map((item) => (
          <div key={item.id} className="min-w-0 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%]">
            <Card className="h-full">
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">&ldquo;{item.quote}&rdquo;</p>
              <p className="mt-5 text-sm font-medium text-[var(--text-strong)]">{item.name}</p>
              <p className="text-xs text-[var(--text-muted)]">{item.company ?? item.practiceArea}</p>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
