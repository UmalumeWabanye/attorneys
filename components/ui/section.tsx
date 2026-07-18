import { cn } from "@/lib/utils";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
};

export function Section({ children, className }: SectionProps) {
  return <section className={cn("mx-auto w-full max-w-300 px-4 sm:px-6 lg:px-8", className)}>{children}</section>;
}
