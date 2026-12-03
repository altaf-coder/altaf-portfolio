"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { experiences } from "@/constants";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="section-eyebrow">Experience</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Professional journey
          </h2>
        </div>

        <div className="relative space-y-6 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-blue-500/50 before:via-violet-500/30 before:to-transparent sm:before:left-[23px]">
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative pl-12 sm:pl-16"
            >
              <div className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-blue-400/30 bg-[#0c1220] sm:h-12 sm:w-12">
                <div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-white sm:h-8 sm:w-8">
                  <Image
                    src={exp.icon}
                    alt={exp.company}
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="surface-card rounded-2xl p-5 sm:p-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {exp.title}
                    </h3>
                    <p className="mt-1 text-blue-300">{exp.company}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {exp.location} · {exp.type}
                    </p>
                  </div>
                  <span className="w-fit rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-300">
                    {exp.duration}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {exp.description}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {exp.achievements.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-blue-400/15 bg-blue-500/10 px-2.5 py-1 text-[11px] text-blue-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
