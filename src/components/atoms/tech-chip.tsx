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
        "glass-pill inline-flex items-center rounded-full px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground",
        className,
      )}
    >
      {label}
    </span>
  );
}
