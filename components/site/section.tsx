"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type SectionProps = {
  id: string;
  label?: string;
  title?: string;
  ghost?: string;
  children: ReactNode;
  className?: string;
};

export function Section({
  id,
  label,
  title,
  ghost,
  children,
  className = "",
}: SectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".sec-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`relative page-pad scroll-mt-20 overflow-x-hidden py-16 sm:py-20 md:py-28 lg:py-32 ${className}`}
    >
      {(label || title || ghost) && (
        <header className="sec-reveal mb-10 max-w-4xl sm:mb-12 md:mb-16 lg:mb-20">
          {label ? (
            <p className="label-accent mb-4 tracking-[0.28em] sm:mb-5 sm:tracking-[0.4em] md:mb-6">
              {label}
            </p>
          ) : null}
          {ghost || title ? (
            <h2 className="section-clamp max-w-full font-black leading-[0.9] tracking-tighter break-words">
              {ghost ? <span className="ghost block">{ghost}</span> : null}
              {title ? (
                <span
                  className={`block text-white ${ghost ? "-mt-0.5 sm:-mt-1 md:-mt-3" : ""}`}
                >
                  {title}
                </span>
              ) : null}
            </h2>
          ) : null}
        </header>
      )}
      <div className="sec-reveal min-w-0">{children}</div>
    </section>
  );
}
