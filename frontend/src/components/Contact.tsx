"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

/* ── Shared ease ─────────────────────────────────────────────────────── */
const EASE_OUT: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

/* ── Framer variants ─────────────────────────────────────────────────── */
const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

/* ── Social icons ────────────────────────────────────────────────────── */
function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
      <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
    </svg>
  );
}

/* ── Form types ──────────────────────────────────────────────────────── */
interface FormValues {
  name:    string;
  email:   string;
  message: string;
  budget:  string;
}

interface FormErrors {
  name?:    string;
  email?:   string;
  message?: string;
  budget?:  string;
}

const BUDGET_OPTIONS = [
  { value: "",           label: "Select a range…"   },
  { value: "under-1k",  label: "Under $1,000"       },
  { value: "1k-5k",     label: "$1,000 – $5,000"    },
  { value: "5k-15k",    label: "$5,000 – $15,000"   },
  { value: "15k-plus",  label: "$15,000+"            },
  { value: "discuss",   label: "Prefer to discuss"  },
];

/* ── Validation ──────────────────────────────────────────────────────── */
function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim())
    errors.name = "Name is required.";
  if (!values.email.trim())
    errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email address.";
  if (!values.message.trim())
    errors.message = "Tell me what you're working on.";
  else if (values.message.trim().length < 20)
    errors.message = "Please add a bit more detail (20+ characters).";
  if (!values.budget)
    errors.budget = "Please select a project range.";
  return errors;
}

/* ── Shared input style helpers ──────────────────────────────────────── */
const inputBase =
  "w-full rounded-xl px-4 py-3 text-sm text-secondary placeholder-subtle outline-none transition-all duration-200 bg-surface";

const inputBorder = (hasError: boolean) =>
  hasError
    ? "border border-red-500/50 focus:border-red-400/70"
    : "border border-line focus:border-accent/50";

/* ── Contact section ─────────────────────────────────────────────────── */
export default function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: "", email: "", message: "", budget: "",
  });
  const [errors,    setErrors]    = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending,   setSending]   = useState(false);
  const [apiError,  setApiError]  = useState<string | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    /* Clear the error for this field as the user types */
    if (errors[name as keyof FormErrors]) {
      setErrors((er) => ({ ...er, [name]: undefined }));
    }
    if (apiError) setApiError(null);
  };

  const handleBlur = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const fieldErrors = validate(values);
    const key = e.target.name as keyof FormErrors;
    if (fieldErrors[key]) {
      setErrors((er) => ({ ...er, [key]: fieldErrors[key] }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;

    const fieldErrors = validate(values);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }
    setSending(true);
    setApiError(null);
    try {
      const budget = BUDGET_OPTIONS.find((option) => option.value === values.budget);
      const message = values.message.trim();
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: "dd63039b-6286-4e94-be24-d47c42366506",
          name: values.name.trim(),
          email: values.email.trim(),
          message: budget ? `${message}\n\nProject budget: ${budget.label}` : message,
          subject: "New Portfolio Message",
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        setApiError(
          typeof result?.message === "string" && result.message.trim()
            ? result.message
            : "Your message could not be sent. Please try again.",
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setApiError("Could not reach the contact service. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-background py-16 sm:py-24 lg:py-32"
    >
      {/* Ambient glow — bottom-right */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 -z-10 h-[500px] w-[500px] translate-x-1/3 translate-y-1/4 rounded-full blur-3xl"
        style={{ background: "rgba(197,164,109,0.05)" }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 lg:items-start">

          {/* ── Left: headline + contact info ─────────────── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:sticky lg:top-28"
          >
            {/* Eyebrow */}
            <motion.span
              variants={fadeUp}
              className="mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium"
              style={{
                color: "var(--gold)",
                borderColor: "rgba(197,164,109,0.2)",
                background: "rgba(197,164,109,0.07)",
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--gold)" }} />
              Contact
            </motion.span>

            {/* Headline */}
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl"
            >
              Have a project{" "}
              <span style={{ color: "var(--gold)" }}>in mind?</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-relaxed text-muted"
            >
              I&apos;m open to full-time roles, contract work, and consulting
              engagements. If you have a product to build or a problem to
              solve, let&apos;s talk.
            </motion.p>

            {/* Direct email */}
            <motion.a
              variants={fadeUp}
              href="mailto:hassanaloush999@gmail.com"
              className="mt-8 group inline-flex items-center gap-3 rounded-xl px-5 py-3.5 text-sm font-medium text-secondary transition-colors duration-200 hover:text-accent-hover"
              style={{
                border: "1px solid rgba(197,164,109,0.15)",
                background: "rgba(197,164,109,0.04)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(197,164,109,0.35)";
                (e.currentTarget as HTMLElement).style.background   = "rgba(197,164,109,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(197,164,109,0.15)";
                (e.currentTarget as HTMLElement).style.background   = "rgba(197,164,109,0.04)";
              }}
            >
              <span style={{ color: "var(--gold)" }}><MailIcon /></span>
              hassanaloush999@gmail.com
            </motion.a>

            {/* Social links */}
            <motion.div
              variants={fadeUp}
              className="mt-5 flex items-center gap-4"
            >
              <a
                href="https://github.com/hassan-developer-7"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex items-center gap-2 text-sm font-medium text-subtle transition-colors duration-200 hover:text-accent-hover"
              >
                <GitHubIcon />
                hassan-developer-7
              </a>
              <span className="h-4 w-px" style={{ background: "var(--line)" }} />
              <a
                href="https://www.instagram.com/hassan.developer"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex items-center gap-2 text-sm font-medium text-subtle transition-colors duration-200 hover:text-accent-hover"
              >
                <InstagramIcon />
                hassan.developer
              </a>
            </motion.div>
          </motion.div>

          {/* ── Right: form ───────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: EASE_OUT, delay: 0.15 }}
          >
            <div
              className="relative overflow-hidden rounded-2xl p-7 sm:p-8"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--line)",
                boxShadow: "0 8px 40px var(--panel-shadow)",
              }}
            >
              {/* Gold top accent */}
              <div
                className="absolute inset-x-0 top-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }}
              />

              <AnimatePresence mode="wait">
                {!submitted ? (
                  /* ── Form ──────────────────────────────── */
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
                    className="flex flex-col gap-5"
                  >
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-muted">
                        Your name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Alex Johnson"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`${inputBase} ${inputBorder(!!errors.name)}`}
                        style={{ boxShadow: "inset 0 1px 3px var(--field-shadow)" }}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-700 dark:text-red-400">{errors.name}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-muted">
                        Email address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="alex@company.com"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`${inputBase} ${inputBorder(!!errors.email)}`}
                        style={{ boxShadow: "inset 0 1px 3px var(--field-shadow)" }}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700 dark:text-red-400">{errors.email}</p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-muted">
                        What are you working on?
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Briefly describe your project or idea…"
                        value={values.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`${inputBase} ${inputBorder(!!errors.message)} resize-none`}
                        style={{ boxShadow: "inset 0 1px 3px var(--field-shadow)" }}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-red-700 dark:text-red-400">{errors.message}</p>
                      )}
                    </div>

                    {/* Budget */}
                    <div>
                      <label htmlFor="budget" className="mb-1.5 block text-xs font-medium text-muted">
                        Project range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={values.budget}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`${inputBase} ${inputBorder(!!errors.budget)} appearance-none`}
                        style={{ boxShadow: "inset 0 1px 3px var(--field-shadow)" }}
                      >
                        {BUDGET_OPTIONS.map((o) => (
                          <option key={o.value} value={o.value} disabled={o.value === ""}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p className="mt-1.5 text-xs text-red-700 dark:text-red-400">{errors.budget}</p>
                      )}
                    </div>

                    {/* API error */}
                    {apiError && (
                      <p role="alert" className="rounded-lg px-4 py-3 text-sm text-red-700 dark:text-red-400"
                        style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}>
                        {apiError}
                      </p>
                    )}

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={sending}
                      whileHover={sending ? {} : { scale: 1.02, y: -1 }}
                      whileTap={sending ? {} : { scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="mt-1 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-[#0a0a0a] disabled:opacity-60 disabled:cursor-not-allowed"
                      style={{
                        background: "linear-gradient(135deg, #C5A46D, #D8BD8A)",
                        boxShadow: "0 4px 20px rgba(197,164,109,0.3)",
                      }}
                    >
                      {sending ? (
                        <>
                          {/* Spinner */}
                          <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                          </svg>
                          Sending…
                        </>
                      ) : (
                        "Send Inquiry"
                      )}
                    </motion.button>
                  </motion.form>
                ) : (
                  /* ── Success state ───────────────────────── */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE_OUT }}
                    role="status"
                    className="flex flex-col items-center gap-5 py-10 text-center"
                  >
                    {/* Gold checkmark circle */}
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-full"
                      style={{
                        background: "rgba(197,164,109,0.1)",
                        border: "1px solid rgba(197,164,109,0.3)",
                      }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                        stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                        className="h-7 w-7">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>

                    <div>
                      <p className="text-lg font-semibold text-foreground">Message received.</p>
                      <p className="mt-2 text-sm text-subtle">
                        Thanks for reaching out — I&apos;ll get back to you
                        within one business day.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setValues({ name: "", email: "", message: "", budget: "" });
                        setErrors({});
                        setApiError(null);
                      }}
                      className="text-xs font-medium transition-colors duration-200"
                      style={{ color: "var(--gold)" }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--gold-light)")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--gold)")}
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
