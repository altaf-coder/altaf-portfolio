"use client";

import {
  Briefcase,
  Code2,
  Database,
  FolderKanban,
  MapPin,
  Server,
  Target,
  Wrench,
} from "lucide-react";
import { proofStats, site, skillGroups } from "@/lib/data";
import { Section } from "@/components/site/section";
import { ClayIcon } from "@/components/site/clay-icon";

const groupIcons = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  "DevOps & Tools": Wrench,
} as const;

const statIcons = [Briefcase, FolderKanban, Target] as const;

export function About() {
  return (
    <Section id="about" label="About" ghost="Who I am" title="Full stack.">
      <div className="grid gap-10 sm:gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 xl:gap-24">
        <div className="min-w-0 space-y-5 sm:space-y-6">
          <p className="max-w-xl text-sm font-medium leading-[1.7] text-white/55 sm:text-base md:text-[17px]">
            I&apos;m a Full Stack Developer with 2 years of hands-on experience
            shipping production software. I care about clean architecture,
            reliable APIs, and interfaces that feel intentional — not just
            functional.
          </p>
          <p className="flex items-start gap-2.5 text-sm font-light leading-relaxed text-white/40 sm:items-center md:text-[15px]">
            <ClayIcon icon={MapPin} size="sm" tone="soft" className="mt-0.5 sm:mt-0" />
            <span>
              Based in {site.location}. Open to roles where I own features end
              to end.
            </span>
          </p>

          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
            {proofStats.map((stat, index) => {
              const Icon = statIcons[index] ?? Briefcase;
              return (
                <div key={stat.label} className="clay-card p-4">
                  <ClayIcon icon={Icon} size="sm" tone="lime" />
                  <p className="mt-3 text-xl font-black tracking-tight text-white sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white/35 sm:tracking-[0.2em]">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="min-w-0 space-y-4 sm:space-y-5">
          {skillGroups.map((group) => {
            const Icon =
              groupIcons[group.title as keyof typeof groupIcons] ?? Code2;
            return (
              <div key={group.title} className="clay-card p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-3">
                  <ClayIcon icon={Icon} size="sm" tone="soft" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--accent-brand)] sm:tracking-[0.35em]">
                    {group.title}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/70"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
