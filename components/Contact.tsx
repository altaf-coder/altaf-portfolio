"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import axios from "axios";
import * as Yup from "yup";
import { toast } from "sonner";
import { Github, Linkedin, Loader2, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { contactInfo, projectTypes, socialLinks } from "@/constants";

const { Formik, Form, Field, ErrorMessage } = require("formik");

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validationSchema = Yup.object({
    name: Yup.string().min(2).max(50).required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    subject: Yup.string().min(5).max(100).required("Subject is required"),
    message: Yup.string().min(10).max(500).required("Message is required"),
    projectType: Yup.string(),
  });

  const initialValues = {
    name: "",
    email: "",
    subject: "",
    message: "",
    projectType: "",
  };

  const handleSubmit = async (
    values: typeof initialValues,
    {
      resetForm,
      setSubmitting,
    }: { resetForm: () => void; setSubmitting: (v: boolean) => void }
  ) => {
    try {
      setIsSubmitting(true);
      await axios.post("/api/sendemail", values);
      toast("Message sent", {
        description: "Thanks for reaching out. I’ll reply within 24 hours.",
      });
      resetForm();
    } catch {
      toast.error("Failed to send message");
    } finally {
      setIsSubmitting(false);
      setSubmitting(false);
    }
  };

  const linkedin = socialLinks.find((s) => s.label === "LinkedIn");
  const github = socialLinks.find((s) => s.label === "GitHub");

  return (
    <section id="contact" className="relative px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="mb-10 max-w-2xl"
        >
          <p className="section-eyebrow">Contact</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Have a Project or Opportunity in Mind?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            I&apos;m always interested in connecting with people building
            meaningful products and exploring new opportunities.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="surface-card rounded-2xl p-6"
          >
            <div className="space-y-3">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3 transition hover:border-blue-400/25"
                >
                  <div className="rounded-lg bg-blue-500/10 p-2 text-blue-300">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-500">
                      {item.label}
                    </p>
                    <p className="text-sm text-slate-200">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <Button asChild className="rounded-xl bg-blue-500 text-white hover:bg-blue-400">
                <a href="mailto:akaltaf610@gmail.com">
                  <Mail className="mr-2 h-4 w-4" />
                  Email Me
                </a>
              </Button>
              {linkedin && (
                <Button
                  asChild
                  variant="outline"
                  className="rounded-xl border-white/15 bg-white/[0.03] text-white hover:bg-white/[0.06]"
                >
                  <a href={linkedin.href} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="mr-2 h-4 w-4" />
                    LinkedIn
                  </a>
                </Button>
              )}
              {github && (
                <Button
                  asChild
                  variant="outline"
                  className="rounded-xl border-white/15 bg-white/[0.03] text-white hover:bg-white/[0.06]"
                >
                  <a href={github.href} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="surface-card rounded-2xl p-6"
          >
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({
                values,
                errors,
                touched,
                setFieldValue,
                isSubmitting: formSubmitting,
              }: {
                values: typeof initialValues;
                errors: Record<string, string>;
                touched: Record<string, boolean>;
                setFieldValue: (field: string, value: string) => void;
                isSubmitting: boolean;
              }) => (
                <Form className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm text-slate-300">Name *</label>
                      <Field
                        as={Input}
                        name="name"
                        placeholder="Your name"
                        className={`rounded-xl border-white/10 bg-white/[0.03] ${
                          errors.name && touched.name ? "border-red-400" : ""
                        }`}
                      />
                      <ErrorMessage
                        name="name"
                        component="div"
                        className="text-xs text-red-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-slate-300">Email *</label>
                      <Field
                        as={Input}
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        className={`rounded-xl border-white/10 bg-white/[0.03] ${
                          errors.email && touched.email ? "border-red-400" : ""
                        }`}
                      />
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="text-xs text-red-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-slate-300">Type</label>
                    <Select
                      value={values.projectType}
                      onValueChange={(v) => setFieldValue("projectType", v)}
                    >
                      <SelectTrigger className="w-full rounded-xl border-white/10 bg-white/[0.03]">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {projectTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-slate-300">Subject *</label>
                    <Field
                      as={Input}
                      name="subject"
                      placeholder="Role, project, or collaboration"
                      className={`rounded-xl border-white/10 bg-white/[0.03] ${
                        errors.subject && touched.subject ? "border-red-400" : ""
                      }`}
                    />
                    <ErrorMessage
                      name="subject"
                      component="div"
                      className="text-xs text-red-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-slate-300">Message *</label>
                    <Field
                      as={Textarea}
                      name="message"
                      rows={5}
                      placeholder="Tell me about the opportunity or product..."
                      className={`resize-none rounded-xl border-white/10 bg-white/[0.03] ${
                        errors.message && touched.message ? "border-red-400" : ""
                      }`}
                    />
                    <ErrorMessage
                      name="message"
                      component="div"
                      className="text-xs text-red-400"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting || formSubmitting}
                    className="w-full rounded-xl bg-blue-500 text-white hover:bg-blue-400"
                  >
                    {isSubmitting || formSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </Form>
              )}
            </Formik>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
