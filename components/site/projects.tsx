"use client";

import Image from "next/image";
import { ArrowUpRight, ExternalLink, FolderGit2, Star } from "lucide-react";
import { featuredProjects, moreWork } from "@/lib/data";
import { Section } from "@/components/site/section";
import { ClayIcon } from "@/components/site/clay-icon";

const all = [...featuredProjects, ...moreWork];

export function Projects() {
  return (
    <Section id="projects" label="Selected Work" ghost="Things I've" title="built.">
      <div className="space-y-0">
        {all.map((project, index) => (
          <article
            key={project.title}
            className="group relative grid gap-5 border-t border-white/8 py-8 transition sm:gap-6 sm:py-10 md:grid-cols-[auto_minmax(0,1.05fr)_minmax(0,1fr)] md:items-center md:gap-8 lg:gap-10 md:py-12"
          >
            <span className="absolute left-0 top-0 h-full w-0 bg-[var(--accent-brand)] transition-all duration-300 group-hover:w-[3px]" />

            <div className="flex items-center gap-3 pl-3 md:block md:w-14 md:pl-0">
              <ClayIcon icon={FolderGit2} size="md" tone="soft" />
              <p className="text-sm font-medium text-white/25 md:mt-2">
                {String(index + 1).padStart(2, "0")}
              </p>
            </div>

            <div className="min-w-0 pl-3 md:pl-0">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <h3 className="text-xl font-black tracking-tight text-white sm:text-2xl md:text-3xl">
                  {project.title}
                </h3>
                {project.featured ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-brand)]/25 bg-[var(--accent-brand)]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-brand)] sm:tracking-[0.2em]">
                    <Star className="h-3 w-3 fill-current" />
                    Featured
                  </span>
                ) : null}
              </div>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/45">
                {project.outcome}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white/40 sm:tracking-[0.16em]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clay-btn clay-btn-ghost px-3.5 py-2.5 text-[10px]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
                    Live
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                {project.code ? (
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clay-btn clay-btn-ghost px-3.5 py-2.5 text-[10px]"
                  >
                    Code
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="w-full md:max-w-md md:justify-self-end">
              <div className="clay-card overflow-visible p-2.5 transition duration-300 group-hover:-translate-y-1 group-hover:border-[var(--accent-brand)]/25 sm:p-3">
                <div className="mb-2 flex items-center gap-1.5 px-1">
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="ml-2 truncate rounded-full bg-white/[0.04] px-2.5 py-0.5 text-[9px] tracking-wide text-white/30">
                    {project.title.toLowerCase().replace(/\s+/g, "")}.app
                  </span>
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/8 bg-[#0a0a0b]">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-contain object-center transition duration-300 group-hover:brightness-110"
                  />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
