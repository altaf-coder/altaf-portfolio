import { cn } from "@/lib/utils";
import { SpotlightCard } from "@/components/site/spotlight-card";

export function BentoCard({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <SpotlightCard className={cn("p-5 sm:p-6", className)}>
      <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
      <div className="mt-4">{children}</div>
    </SpotlightCard>
  );
}
