import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-[11px] font-medium uppercase tracking-widest-2 text-ink-500",
        className
      )}
    >
      <span className="h-px w-10 bg-ink-300" />
      <span>{children}</span>
    </div>
  );
}
