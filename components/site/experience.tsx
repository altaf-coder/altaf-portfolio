"use client";

import { Building2, CheckCircle2, CalendarDays } from "lucide-react";
import { experience } from "@/lib/data";
import { Section } from "@/components/site/section";
import { ClayIcon } from "@/components/site/clay-icon";

export function Experience() {
  return (
    <Section
      id="experience"
      label="Experience"
      ghost="Where I've"
      title="worked."
    >
      <div className="space-y-0">
        {experience.map((role, index) => (
          <article
            key={`${role.company}-${role.title}`}
            className="group relative border-t border-white/8 py-8 sm:py-10 md:py-12"
          >
            <span className="absolute left-0 top-0 h-full w-0 bg-[var(--accent-brand)] transition-all duration-300 group-hover:w-[3px]" />

            <div className="grid gap-5 pl-3 sm:gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-10 lg:gap-16">
              <div className="min-w-0">
                <div className="mb-3 flex flex-wrap items-center gap-3 sm:mb-4">
                  <ClayIcon icon={Building2} size="md" tone="lime" />
                  <p className="inline-flex max-w-full flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-white/30 sm:tracking-[0.24em]">
                    <CalendarDays className="h-3.5 w-3.5 shrink-0 text-[var(--accent-brand)]" />
                    <span>
                      {String(index + 1).padStart(2, "0")} · {role.period}
                    </span>
                  </p>
                </div>
                <h3 className="text-xl font-black tracking-tight text-white sm:text-2xl md:text-3xl">
                  {role.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[var(--accent-brand)]">
                  {role.company}
                </p>
              </div>

              <ul className="min-w-0 space-y-2.5 sm:space-y-3">
                {role.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 rounded-2xl border border-white/6 bg-white/[0.02] px-3.5 py-3 text-sm leading-relaxed text-white/50 sm:px-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-brand)]" />
                    <span className="min-w-0">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
