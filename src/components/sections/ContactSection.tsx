"use client";

import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { portfolioConfig } from "@/config/portfolio";
import { RevealSection, SectionHeading } from "@/components/ui/MotionPrimitives";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fallbackMailto?: boolean };

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = "Please enter a subject (at least 3 characters).";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please enter a message (at least 10 characters).";
  }

  return errors;
}

export function ContactSection() {
  const { contact, social } = portfolioConfig;
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const isSubmittingRef = useRef(false);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(social.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Synchronous ref guard prevents duplicate submissions on rapid double-clicks
    if (isSubmittingRef.current || submitState.status === "submitting") {
      return;
    }

    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({ status: "idle" });
      return;
    }

    isSubmittingRef.current = true;
    setErrors({});
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message:
            data.error ||
            "Unable to send your message right now. Please try emailing directly.",
          fallbackMailto: true,
        });
        return;
      }

      setValues(INITIAL_VALUES);
      setSubmitState({
        status: "success",
        message:
          data.message ||
          "Thank you for reaching out. Your message has been received!",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your message. Please try again or email directly.",
        fallbackMailto: true,
      });
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const mailtoHref = `mailto:${social.email}?subject=${encodeURIComponent(
    values.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    values.message
      ? `Hi Piyush,\n\n${values.message}\n\nBest,\n${values.name}`
      : "Hi Piyush,\n\nI'd love to connect regarding an opportunity."
  )}`;

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[var(--bg-band)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Contact Details Left Column */}
          <RevealSection className="min-w-0 lg:col-span-5">
            <SectionHeading
              eyebrow={contact.eyebrow}
              title={contact.headline}
              description={contact.description}
            />

            <div className="mt-8 space-y-4">
              {/* Email Card */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-white p-4 dark:border-white/10 dark:bg-[#111116]">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-cyan-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${social.email}`}
                      className="block truncate text-sm font-medium text-zinc-900 hover:text-violet-600 dark:text-zinc-100 dark:hover:text-cyan-400"
                    >
                      {social.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Profile Card */}
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-2xl border border-zinc-200/90 bg-white p-4 transition-colors hover:border-violet-500/40 dark:border-white/10 dark:bg-[#111116] dark:hover:border-cyan-400/35"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-cyan-400">
                  <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-zinc-900 group-hover:text-violet-600 dark:text-zinc-100 dark:group-hover:text-cyan-400">
                    Connect on LinkedIn
                  </p>
                </div>
              </a>
            </div>
          </RevealSection>

          {/* Contact Form Right Column */}
          <RevealSection delay={0.08} className="min-w-0 lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs dark:border-white/10 dark:bg-[#111116] sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-cyan-400 dark:focus:bg-[#09090c] dark:focus:ring-cyan-400/20"
                  />
                  {errors.name ? (
                    <p
                      id="name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-cyan-400 dark:focus:bg-[#09090c] dark:focus:ring-cyan-400/20"
                  />
                  {errors.email ? (
                    <p
                      id="email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  placeholder="Software Developer Role / Project Collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-cyan-400 dark:focus:bg-[#09090c] dark:focus:ring-cyan-400/20"
                />
                {errors.subject ? (
                  <p
                    id="subject-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Tell me about the role, team, or project you have in mind..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  className="mt-2 w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-cyan-400 dark:focus:bg-[#09090c] dark:focus:ring-cyan-400/20"
                />
                {errors.message ? (
                  <p
                    id="message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {/* Feedback Banners */}
              <AnimatePresence mode="wait">
                {submitState.status === "success" ? (
                  <motion.div
                    key="success-banner"
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-700 dark:text-emerald-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{submitState.message}</span>
                  </motion.div>
                ) : null}

                {submitState.status === "error" ? (
                  <motion.div
                    key="error-banner"
                    role="alert"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="mt-5 flex flex-col gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-700 dark:text-rose-300"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{submitState.message}</span>
                    </div>
                    {submitState.fallbackMailto ? (
                      <div>
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-white/70 px-3 py-1.5 text-xs font-medium text-rose-800 hover:bg-white dark:bg-black/30 dark:text-rose-200 dark:hover:bg-black/50"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open in Email Client</span>
                        </a>
                      </div>
                    ) : null}
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <div className="mt-6 flex items-center justify-end">
                <motion.button
                  type="submit"
                  disabled={submitState.status === "submitting"}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-65 dark:bg-violet-600 dark:hover:bg-violet-500 sm:w-auto"
                >
                  {submitState.status === "submitting" ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      <span>{contact.submitLabel}</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
