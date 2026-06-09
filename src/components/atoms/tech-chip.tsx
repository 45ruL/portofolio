import { cn } from "@/lib/utils";

export function TechChip({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border/70 bg-card/60 px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground",
        className,
      )}
    >
      {label}
    </span>
  );
}
