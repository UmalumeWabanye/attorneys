import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
};

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-(--border) bg-(--surface) px-3 py-1 text-xs uppercase tracking-[0.16em] text-(--text-muted)",
        className,
      )}
    >
      {children}
    </span>
  );
}
