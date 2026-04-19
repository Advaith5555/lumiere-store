import { cn } from "@/lib/utils";

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "accent" | "dark";
  className?: string;
}) {
  const variants = {
    default: "bg-sand-100 text-ink-700 border border-ink-200",
    accent: "bg-accent/10 text-accent-dark border border-accent/30",
    dark: "bg-ink-900 text-sand-50",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-widest-2",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
