import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { site } from "@/lib/data";

type ProfileCardProps = {
  compact?: boolean;
  showScrollHint?: boolean;
};

export function ProfileCard({
  compact = false,
  showScrollHint = true,
}: ProfileCardProps) {
  return (
    <div
      className={`clay-card relative overflow-hidden ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
    >
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[var(--accent-brand)]/15 blur-2xl" />
      <div className={`mb-4 flex items-center gap-3 sm:mb-5 sm:gap-4`}>
        <div
          className={`relative shrink-0 overflow-hidden rounded-2xl border border-white/15 shadow-[0_10px_24px_rgba(0,0,0,0.4),0_2px_0_rgba(255,255,255,0.12)_inset] ${
            compact ? "h-14 w-14" : "h-14 w-14 sm:h-16 sm:w-16"
          }`}
        >
          <Image
            src={site.photo}
            alt={site.name}
            fill
            priority
            sizes="64px"
            className="object-cover object-top"
          />
        </div>
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35 sm:tracking-[0.28em]">
            Profile
          </p>
          <p className="truncate text-base font-black tracking-tight text-white sm:text-lg">
            {site.name}
          </p>
        </div>
      </div>

      <dl className="space-y-2.5 sm:space-y-3">
        {[
          { label: "Role", value: site.role },
          { label: "Experience", value: "2 years" },
          { label: "Location", value: site.location },
          { label: "Status", value: "Open to work" },
        ].map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-3 rounded-2xl border border-white/6 bg-white/[0.03] px-3 py-2.5 sm:gap-4 sm:px-4 sm:py-3.5"
          >
            <dt className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/35 sm:text-[10px] sm:tracking-[0.22em]">
              {row.label}
            </dt>
            <dd className="truncate text-right text-xs font-medium text-white/85 sm:text-sm">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      {showScrollHint ? (
        <div className="mt-4 hidden items-center gap-2 text-[10px] font-medium uppercase tracking-[0.28em] text-white/35 sm:mt-5 lg:flex">
          <ArrowDown className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
          Scroll to explore
        </div>
      ) : null}
    </div>
  );
}
