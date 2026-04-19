import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-ink-100",
        "bg-gradient-to-r from-ink-100 via-sand-50 to-ink-100 bg-[length:200%_100%] animate-shimmer",
        className
      )}
    />
  );
}
