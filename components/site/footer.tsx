"use client";

import { site } from "@/lib/data";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-x-hidden border-t border-white/8 page-pad py-12 sm:py-16 md:py-20">
      <div className="mb-10 flex flex-col justify-between gap-10 sm:mb-14 sm:gap-12 md:mb-16 md:flex-row md:items-end">
        <div className="min-w-0">
          <p className="label-accent mb-3 tracking-[0.28em] sm:mb-4 sm:tracking-[0.4em]">
            {site.role}
          </p>
          <h2
            className="font-black leading-[0.85] tracking-tighter text-white"
            style={{ fontSize: "clamp(2.75rem, 14vw, 6.5rem)" }}
          >
            Altaf
            <span className="text-[var(--accent-brand)]">.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:gap-14 md:gap-16">
          <nav className="grid grid-cols-2 gap-x-8 gap-y-2 sm:flex sm:flex-col sm:gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="min-h-10 text-sm text-white/40 transition hover:text-white sm:min-h-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-10 text-sm text-white/40 transition hover:text-white sm:min-h-0"
            >
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-10 text-sm text-white/40 transition hover:text-white sm:min-h-0"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${site.email}`}
              className="min-h-10 break-all text-sm text-white/40 transition hover:text-white sm:min-h-0"
            >
              Email
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 border-t border-white/8 pt-6 text-[10px] uppercase tracking-[0.14em] text-white/25 sm:flex-row sm:pt-8 sm:text-[11px] sm:tracking-[0.2em]">
        <p>
          © {year} {site.name}
        </p>
        <p>{site.location}</p>
      </div>
    </footer>
  );
}
