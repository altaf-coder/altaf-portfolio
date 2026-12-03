"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = navItems.map((i) => i.href.replace("/#", ""));
      const current =
        ids.find((id) => {
          const el = document.getElementById(id);
          if (!el) return false;
          const rect = el.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }) || "hero";
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    const id = href.replace("/#", "");
    const el = document.getElementById(id);
    if (pathname === "/" && el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(href);
    }
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <nav
        className={`glass mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-4 transition-all sm:h-16 sm:px-5 ${
          scrolled ? "shadow-[0_12px_40px_rgba(0,0,0,0.35)]" : ""
        }`}
      >
        <button onClick={() => go("/#hero")} className="text-left">
          <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
            Muhammad Altaf
          </span>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => go(item.href)}
              className={`rounded-lg px-3 py-1.5 text-sm transition ${
                active === item.href.replace("/#", "")
                  ? "bg-white/8 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="hidden rounded-xl bg-blue-500 px-4 text-white hover:bg-blue-400 sm:inline-flex"
            onClick={() => go("/#contact")}
          >
            Let&apos;s Talk
          </Button>
          <button
            className="rounded-lg p-2 text-slate-300 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass mx-auto mt-2 max-w-6xl space-y-1 rounded-2xl p-3 lg:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => go(item.href)}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <Button
              className="mt-1 w-full rounded-xl bg-blue-500 text-white hover:bg-blue-400"
              onClick={() => go("/#contact")}
            >
              Let&apos;s Talk
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
