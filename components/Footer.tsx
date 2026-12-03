"use client";

import { usePathname, useRouter } from "next/navigation";
import { socialLinks } from "@/constants";

const links = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  const router = useRouter();
  const pathname = usePathname();

  const go = (href: string) => {
    const id = href.replace("/#", "");
    const el = document.getElementById(id);
    if (pathname === "/" && el) el.scrollIntoView({ behavior: "smooth" });
    else router.push(href);
  };

  return (
    <footer className="border-t border-white/8 px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-base font-bold text-white">
            Muhammad Altaf
          </p>
          <p className="mt-1 text-sm text-slate-500">Full Stack Developer</p>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) => (
            <button
              key={link.label}
              onClick={() => go(link.href)}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                social.href.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              aria-label={social.label}
              className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-slate-400 transition hover:text-white"
            >
              <social.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-6xl text-center text-xs text-slate-600 sm:text-left">
        © {new Date().getFullYear()} Muhammad Altaf. All rights reserved.
      </p>
    </footer>
  );
}
