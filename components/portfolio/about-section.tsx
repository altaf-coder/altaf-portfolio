"use client";

import { motion } from "framer-motion";
import { aboutHighlights } from "@/constants";
import { CheckCircle2 } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="relative px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
        >
          <p className="section-eyebrow">About</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            A full stack engineer focused on shipping real products.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="space-y-5"
        >
          <p className="text-[15px] leading-relaxed text-slate-400 sm:text-base">
            Over the last two years I&apos;ve worked across the full product
            stack — designing interfaces, building APIs, modeling databases, and
            deploying production systems. My work is grounded in practical
            delivery: clean architecture, reliable integrations, and interfaces
            people can actually use.
          </p>
          <p className="text-[15px] leading-relaxed text-slate-400 sm:text-base">
            I care about maintainable TypeScript, thoughtful data design, and
            shipping features that hold up beyond the demo. Whether it&apos;s a
            SaaS platform, marketplace, or mobile companion app, I aim for work
            that feels solid in production.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            {aboutHighlights.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2.5"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span className="text-sm text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
