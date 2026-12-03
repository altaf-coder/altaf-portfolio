import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300",
        className
      )}
    >
      {children}
    </span>
  );
}
