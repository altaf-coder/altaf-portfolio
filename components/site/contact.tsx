"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import {
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { site } from "@/lib/data";
import { Section } from "@/components/site/section";
import { ClayIcon } from "@/components/site/clay-icon";

const field =
  "contact-field w-full min-w-0 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3.5 text-sm text-white placeholder:text-white/25 transition focus:border-[var(--accent-brand)]/60 focus:outline-none sm:px-4";

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      await axios.post("/api/sendemail", {
        ...form,
        projectType: "Opportunity",
      });
      toast("Message sent", {
        description: "Thanks — I’ll get back to you soon.",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Couldn’t send. Email me directly instead.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="contact" label="Contact" ghost="Let's" title="connect.">
      <div className="grid gap-10 sm:gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-20">
        <div className="min-w-0">
          <p className="max-w-md text-sm font-medium leading-[1.7] text-white/55 sm:text-base">
            Open to full-stack roles and product collaborations. Tell me about
            the role, product, or problem — I respond quickly.
          </p>

          <div className="mt-8 space-y-3 sm:mt-10">
            <a
              href={`mailto:${site.email}`}
              className="clay-chip flex w-full max-w-md !rounded-2xl !py-2.5 transition hover:border-[var(--accent-brand)]/30"
            >
              <ClayIcon icon={Mail} size="sm" tone="lime" />
              <span className="min-w-0 break-all text-sm text-white/75">
                {site.email}
              </span>
            </a>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="clay-chip flex w-full max-w-md !rounded-2xl !py-2.5 transition hover:border-[var(--accent-brand)]/30"
            >
              <ClayIcon icon={Phone} size="sm" tone="soft" />
              <span className="text-sm text-white/75">{site.phone}</span>
            </a>
            <div className="clay-chip flex w-full max-w-md !rounded-2xl !py-2.5">
              <ClayIcon icon={MapPin} size="sm" tone="dark" />
              <span className="text-sm text-white/55">{site.location}</span>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="clay-btn clay-btn-ghost px-4 py-2.5"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="clay-btn clay-btn-ghost px-4 py-2.5"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={site.resume}
              download="Muhammad_Altaf_Resume.pdf"
              className="clay-btn clay-btn-primary px-4 py-2.5"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="clay-card min-w-0 space-y-3.5 p-4 sm:space-y-4 sm:p-5 md:p-6"
        >
          <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
            <input
              className={field}
              placeholder="Your name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              className={field}
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <input
            className={field}
            placeholder="Subject"
            required
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          />
          <textarea
            className={`${field} min-h-[120px] resize-y sm:min-h-[140px]`}
            placeholder="Role, company, or project details…"
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <button
            type="submit"
            disabled={loading}
            className="clay-btn clay-btn-primary w-full justify-center px-6 py-3.5 disabled:opacity-60 sm:w-auto sm:px-7"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            {loading ? "Sending…" : "Send Message"}
          </button>
        </form>
      </div>
    </Section>
  );
}
