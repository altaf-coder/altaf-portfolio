import type { LucideIcon } from "lucide-react";

type ClayIconProps = {
  icon: LucideIcon;
  label?: string;
  size?: "sm" | "md" | "lg";
  tone?: "lime" | "soft" | "dark";
  className?: string;
};

const sizes = {
  sm: { wrap: "h-9 w-9 rounded-xl", icon: "h-4 w-4" },
  md: { wrap: "h-11 w-11 rounded-2xl", icon: "h-5 w-5" },
  lg: { wrap: "h-14 w-14 rounded-[1.25rem]", icon: "h-6 w-6" },
};

const tones = {
  lime: "clay-pad clay-pad-lime text-black",
  soft: "clay-pad clay-pad-soft text-[var(--accent-brand)]",
  dark: "clay-pad clay-pad-dark text-white/80",
};

export function ClayIcon({
  icon: Icon,
  label,
  size = "md",
  tone = "soft",
  className = "",
}: ClayIconProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${sizes[size].wrap} ${tones[tone]} ${className}`}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      title={label}
    >
      <Icon className={sizes[size].icon} strokeWidth={2.25} />
    </span>
  );
}
