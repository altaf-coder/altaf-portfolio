"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { stats } from "@/constants";

const stack = ["Next.js", "React", "TypeScript", "Node.js"];

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 page-atmosphere" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:pb-24">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-300"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Available for new opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-display max-w-2xl text-[clamp(2.2rem,5.5vw,4.2rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white"
          >
            Building Digital Products That Actually Make an Impact.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-400 sm:text-base"
          >
            I&apos;m Muhammad Altaf, a Full Stack Developer specializing in
            building scalable web applications, SaaS platforms, AI-powered
            products, and modern digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="mt-5 flex flex-wrap gap-2"
          >
            {stack.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
              >
                {item}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <Button
              size="lg"
              className="rounded-xl bg-blue-500 px-5 text-white hover:bg-blue-400"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore My Work
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-xl border-white/15 bg-white/[0.03] text-white hover:bg-white/[0.06]"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Let&apos;s Connect
              <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="rounded-xl border-white/15 bg-white/[0.03] text-slate-300 hover:bg-white/[0.06] hover:text-white"
            >
              <a
                href="/Muhammad_Altaf_Resume.pdf"
                download="Muhammad_Altaf_Resume.pdf"
              >
                <FileText className="mr-2 h-4 w-4" />
                Resume
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="mt-8 flex gap-8 border-t border-white/10 pt-6"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-bold text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.18),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(139,92,246,0.14),transparent_40%)] blur-2xl" />
          <div className="surface-card relative overflow-hidden rounded-2xl">
            <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-3 font-mono text-[11px] text-slate-500">
                altaf@portfolio — profile.ts
              </span>
            </div>
            <div className="space-y-1.5 px-4 py-5 font-mono text-[12px] leading-6 sm:text-[13px]">
              <p>
                <span className="text-violet-300">const</span>{" "}
                <span className="text-sky-300">engineer</span>{" "}
                <span className="text-slate-400">= {"{"}</span>
              </p>
              <p className="pl-4">
                <span className="text-rose-300">name</span>
                <span className="text-slate-500">:</span>{" "}
                <span className="text-emerald-300">&quot;Muhammad Altaf&quot;</span>
                <span className="text-slate-500">,</span>
              </p>
              <p className="pl-4">
                <span className="text-rose-300">role</span>
                <span className="text-slate-500">:</span>{" "}
                <span className="text-emerald-300">
                  &quot;Full Stack Developer&quot;
                </span>
                <span className="text-slate-500">,</span>
              </p>
              <p className="pl-4">
                <span className="text-rose-300">experience</span>
                <span className="text-slate-500">:</span>{" "}
                <span className="text-amber-300">&quot;2+ years&quot;</span>
                <span className="text-slate-500">,</span>
              </p>
              <p className="pl-4">
                <span className="text-rose-300">stack</span>
                <span className="text-slate-500">:</span>{" "}
                <span className="text-slate-400">[</span>
                <span className="text-emerald-300">&quot;Next.js&quot;</span>
                <span className="text-slate-500">,</span>{" "}
                <span className="text-emerald-300">&quot;TypeScript&quot;</span>
                <span className="text-slate-500">,</span>{" "}
                <span className="text-emerald-300">&quot;Node.js&quot;</span>
                <span className="text-slate-400">]</span>
                <span className="text-slate-500">,</span>
              </p>
              <p className="pl-4">
                <span className="text-rose-300">focus</span>
                <span className="text-slate-500">:</span>{" "}
                <span className="text-emerald-300">
                  &quot;SaaS · AI · Mobile&quot;
                </span>
                <span className="text-slate-500">,</span>
              </p>
              <p className="pl-4">
                <span className="text-rose-300">openToWork</span>
                <span className="text-slate-500">:</span>{" "}
                <span className="text-sky-300">true</span>
              </p>
              <p>
                <span className="text-slate-400">{"}"}</span>
                <span className="text-slate-500">;</span>
              </p>
              <p className="pt-3 text-slate-500">
                <span className="text-violet-300">export default</span> engineer;
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
