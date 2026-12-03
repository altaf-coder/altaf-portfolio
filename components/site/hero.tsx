"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  ArrowDown,
  Briefcase,
  Download,
  Github,
  Linkedin,
  Mail,
  ShoppingBag,
  Bot,
} from "lucide-react";
import { site } from "@/lib/data";
import { ClayIcon } from "@/components/site/clay-icon";
import { ProfileCard } from "@/components/site/profile-card";

const focusChips = [
  { label: "SaaS", icon: Briefcase },
  { label: "E-commerce", icon: ShoppingBag },
  { label: "AI products", icon: Bot },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-label", {
        y: 14,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
        delay: 0.1,
      });
      gsap.from(".hero-ghost", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: "power4.out",
        delay: 0.18,
      });
      gsap.from(".hero-letter", {
        y: 56,
        opacity: 0,
        rotateX: -24,
        stagger: 0.04,
        duration: 0.8,
        ease: "power4.out",
        delay: 0.28,
      });
      gsap.from(".hero-sub > *", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.65,
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  const name = "Altaf.";

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-center page-pad overflow-x-hidden pt-20 pb-16 sm:pt-24 sm:pb-12"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
        <div className="min-w-0">
          <p className="hero-label mb-4 inline-flex max-w-full items-center gap-2.5 sm:mb-5 sm:gap-3">
            <span
              className="clay-pad clay-pad-lime inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl sm:h-9 sm:w-9"
              aria-hidden
            >
              <span className="status-pulse" />
            </span>
            <span className="label-accent !mb-0 max-w-[calc(100%-2.75rem)] break-words tracking-[0.14em] sm:tracking-[0.28em] md:tracking-[0.32em]">
              Available for new opportunities
            </span>
          </p>

          <h1 className="hero-clamp mb-5 flex flex-col font-black leading-[0.82] tracking-tighter sm:mb-6">
            <span className="hero-ghost ghost z-0 block text-[0.58em] sm:text-[0.55em] md:text-[0.52em]">
              Hey, I&apos;m
            </span>
            <span
              className="relative z-10 -mt-1 block text-white md:-mt-3"
              style={{ perspective: "1000px" }}
            >
              {name.split("").map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  className="hero-letter inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </span>
          </h1>

          <div className="hero-sub flex max-w-xl flex-col gap-4 sm:gap-5">
            <p className="text-sm font-medium leading-[1.65] text-white/60 sm:text-[15px] md:text-[17px]">
              {site.role} building production-ready{" "}
              <span className="text-white/90">SaaS</span>,{" "}
              <span className="text-white/90">e-commerce</span>, and{" "}
              <span className="text-white/90">AI products</span> with Next.js,
              TypeScript & PostgreSQL.
            </p>

            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {focusChips.map((chip) => (
                <span key={chip.label} className="clay-chip">
                  <ClayIcon icon={chip.icon} size="sm" tone="soft" />
                  <span className="pr-1 text-xs font-semibold text-white/75">
                    {chip.label}
                  </span>
                </span>
              ))}
            </div>

            <div className="mt-1 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
              <a
                href={site.resume}
                download="Muhammad_Altaf_Resume.pdf"
                className="clay-btn clay-btn-primary col-span-2 justify-center px-4 py-3 sm:col-span-1 sm:px-5 sm:py-3.5"
              >
                <Download className="h-4 w-4 shrink-0" />
                Download CV
              </a>
              <a
                href={`mailto:${site.email}`}
                className="clay-btn clay-btn-ghost justify-center px-4 py-3 sm:px-5 sm:py-3.5"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-brand)]" />
                Email
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-btn clay-btn-ghost justify-center px-4 py-3 sm:px-4 sm:py-3.5"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4 shrink-0" />
                GitHub
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-btn clay-btn-ghost col-span-2 justify-center px-4 py-3 sm:col-span-1 sm:px-4 sm:py-3.5"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4 shrink-0" />
                LinkedIn
              </a>
            </div>

            {/* Mobile/tablet profile — keep first-screen identity clear */}
            <div className="pt-2 lg:hidden">
              <ProfileCard compact showScrollHint={false} />
            </div>
          </div>
        </div>

        <aside className="hero-sub hidden min-w-0 lg:block">
          <ProfileCard />
        </aside>
      </div>

      <a
        href="#about"
        className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 text-[10px] font-medium uppercase tracking-[0.28em] text-white/35 transition hover:text-white/70 sm:bottom-5 lg:hidden"
      >
        <ArrowDown className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
        Explore
      </a>
    </section>
  );
}
