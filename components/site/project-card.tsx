import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/lib/data";
import { Badge } from "@/components/site/badge";
import { SpotlightCard } from "@/components/site/spotlight-card";

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <SpotlightCard className="flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-bold text-white">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {project.outcome}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-black transition hover:brightness-110"
            >
              Live site
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="text-xs text-zinc-500">Private / production</span>
          )}
          {project.code ? (
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              Code
            </a>
          ) : null}
        </div>
      </div>
    </SpotlightCard>
  );
}

export function MoreWorkCard({ project }: { project: Project }) {
  return (
    <SpotlightCard className="flex items-center gap-4 p-4">
      <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-zinc-900">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="96px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-base font-semibold text-white">
          {project.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
          {project.outcome}
        </p>
      </div>
    </SpotlightCard>
  );
}
