"use client";

import { useEffect, useState } from "react";
import { Menu, Rocket, X } from "lucide-react";
import { site } from "@/lib/data";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`fixed inset-x-0 top-0 z-[70] flex items-center justify-between page-pad py-4 transition-colors sm:py-5 md:py-6 ${
          scrolled || open ? "bg-[#080808]/85 backdrop-blur-md" : ""
        }`}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 to-transparent" />

        <a
          href="#top"
          className="relative text-base font-black tracking-tight text-white sm:text-lg"
          onClick={() => setOpen(false)}
        >
          {site.name.split(" ")[0]}
          <span className="text-[var(--accent-brand)]">.</span>
        </a>

        <ul className="relative hidden items-center gap-1 text-[11px] font-medium uppercase tracking-[0.22em] lg:flex xl:tracking-[0.28em]">
          {links.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => go(link.href)}
                className="min-h-11 px-3 py-2 text-white/50 transition hover:text-white xl:px-4"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="ml-2">
            <button
              onClick={() => go("#contact")}
              className="clay-btn clay-btn-primary px-5 py-2.5"
            >
              <Rocket className="h-3.5 w-3.5" />
              Start Now
            </button>
          </li>
        </ul>

        <button
          className="relative flex h-11 w-11 items-center justify-center rounded-xl text-white/70 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="fixed inset-0 z-[65] bg-[#080808]/96 px-6 pt-24 backdrop-blur-xl sm:px-8 sm:pt-28 lg:hidden">
          <div className="flex h-full flex-col gap-5 pb-10">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => go(link.href)}
                className="min-h-12 text-left text-3xl font-black tracking-tighter text-white sm:text-4xl"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => go("#contact")}
              className="clay-btn clay-btn-primary mt-4 w-fit px-6 py-3.5"
            >
              <Rocket className="h-4 w-4" />
              Start Now
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
