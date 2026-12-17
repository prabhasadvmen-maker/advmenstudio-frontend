"use client";

import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Loader2, RotateCcw } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { serviceOptions } from "@/data/services";
import { buildInquiryMessage, buildWhatsAppUrl, type InquiryPayload } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const budgets = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "Above ₹1,00,000",
  "Not sure yet",
];

type Field = keyof InquiryPayload;
type Errors = Partial<Record<Field, string>>;

const EMPTY: InquiryPayload = {
  fullName: "",
  phone: "",
  email: "",
  service: "",
  shootDate: "",
  location: "",
  budget: "",
  message: "",
};

/** Accepts 10-digit Indian mobile numbers, with or without +91 / 0 prefix. */
const PHONE_RE = /^(?:\+?91[\s-]?)?(?:0)?[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

function validate(values: InquiryPayload): Errors {
  const errors: Errors = {};

  if (!values.fullName.trim()) errors.fullName = "Please tell us your name.";
  else if (values.fullName.trim().length < 2)
    errors.fullName = "That name looks too short.";

  const phone = values.phone.replace(/[\s()-]/g, "");
  if (!phone) errors.phone = "A phone number is required so we can call you back.";
  else if (!PHONE_RE.test(phone))
    errors.phone = "Enter a valid 10-digit mobile number.";

  if (values.email.trim() && !EMAIL_RE.test(values.email.trim()))
    errors.email = "That email address does not look right.";

  if (!values.service) errors.service = "Select the service you need.";

  if (values.shootDate) {
    const picked = new Date(`${values.shootDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(picked.getTime())) errors.shootDate = "Choose a valid date.";
    else if (picked < today) errors.shootDate = "Pick a date that has not passed.";
  }

  if (!values.message.trim())
    errors.message = "A line or two about the project helps us quote properly.";
  else if (values.message.trim().length < 10)
    errors.message = "Tell us a little more — at least a sentence.";

  return errors;
}

export function InquiryForm() {
  const uid = useId();
  const [values, setValues] = useState<InquiryPayload>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sentUrl, setSentUrl] = useState("");
  const dateRef = useRef<HTMLInputElement>(null);

  // `min` is applied to the DOM node on the client, so today's date never has
  // to be read during the server render (keeps the page fully prerenderable).
  useEffect(() => {
    const d = new Date();
    const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate(),
    ).padStart(2, "0")}`;
    if (dateRef.current) dateRef.current.min = today;
  }, [status]);

  const preview = useMemo(() => buildInquiryMessage(values), [values]);

  const set = (field: Field) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (touched[field]) {
      setErrors(validate({ ...values, [field]: value }));
    }
  };

  const blur = (field: Field) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched(
      Object.keys(EMPTY).reduce((acc, k) => ({ ...acc, [k]: true }), {}),
    );

    if (Object.keys(found).length > 0) {
      setStatus("error");
      const firstKey = Object.keys(found)[0];
      document.getElementById(`${uid}-${firstKey}`)?.focus();
      return;
    }

    setStatus("sending");
    const url = buildWhatsAppUrl(values);
    setSentUrl(url);

    // Opened inside the submit handler so it counts as a user gesture.
    const win = window.open(url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => {
      setStatus("sent");
      if (!win) {
        // Pop-up blocked — the success panel shows a manual link instead.
        setSentUrl(url);
      }
    }, 450);
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setStatus("idle");
    setSentUrl("");
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[var(--radius-card)] border border-orange/30 bg-cream p-8 md:p-12"
            role="status"
            aria-live="polite"
          >
            <span className="mb-5 grid size-14 place-items-center rounded-full bg-orange text-white">
              <CheckCircle2 className="size-7" strokeWidth={1.8} />
            </span>
            <h3 className="display-md mb-3 text-ink">Enquiry ready to send</h3>
            <p className="lede mb-6 max-w-xl text-[0.9375rem]">
              WhatsApp should have opened with your enquiry already written out.
              Press send there and we will reply shortly. If nothing opened, use
              the button below.
            </p>

            <div className="mb-7 overflow-hidden rounded-2xl border border-line bg-white">
              <div className="border-b border-line px-5 py-3 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-grey">
                Message preview
              </div>
              <pre className="max-h-64 overflow-auto whitespace-pre-wrap px-5 py-4 font-mono text-[0.75rem] leading-relaxed text-ink-80">
                {preview.replace(/\*/g, "")}
              </pre>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={sentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-orange px-6 text-sm font-medium text-white transition-colors hover:bg-[#e85b00]"
              >
                <WhatsAppIcon className="size-4" />
                Open WhatsApp again
              </a>
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                <RotateCcw className="size-4" />
                Send another enquiry
              </button>
            </div>

            <p className="mt-6 font-mono text-[0.6875rem] leading-relaxed tracking-[0.06em] text-grey">
              Nothing is stored on this website. The enquiry is handed to your
              own WhatsApp app and sent from your number.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="rounded-[var(--radius-card)] border border-line bg-white p-6 md:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id={`${uid}-fullName`}
                label="Full name"
                required
                placeholder="Your name"
                value={values.fullName}
                onChange={set("fullName")}
                onBlur={blur("fullName")}
                error={touched.fullName ? errors.fullName : undefined}
                autoComplete="name"
              />

              <TextField
                id={`${uid}-phone`}
                label="Phone number"
                required
                type="tel"
                inputMode="tel"
                placeholder="10-digit mobile number"
                value={values.phone}
                onChange={set("phone")}
                onBlur={blur("phone")}
                error={touched.phone ? errors.phone : undefined}
                autoComplete="tel"
              />

              <TextField
                id={`${uid}-email`}
                label="Email address"
                hint="Optional"
                type="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={set("email")}
                onBlur={blur("email")}
                error={touched.email ? errors.email : undefined}
                autoComplete="email"
              />

              <SelectField
                id={`${uid}-service`}
                label="Service required"
                required
                value={values.service}
                onChange={set("service")}
                onBlur={blur("service")}
                error={touched.service ? errors.service : undefined}
                options={serviceOptions}
                placeholder="Choose a service"
              />

              <TextField
                id={`${uid}-shootDate`}
                label="Preferred shoot date"
                hint="Optional"
                type="date"
                inputRef={dateRef}
                value={values.shootDate}
                onChange={set("shootDate")}
                onBlur={blur("shootDate")}
                error={touched.shootDate ? errors.shootDate : undefined}
              />

              <TextField
                id={`${uid}-location`}
                label="Shoot location"
                hint="Optional"
                placeholder="City, venue or “at your studio”"
                value={values.location}
                onChange={set("location")}
                onBlur={blur("location")}
                error={touched.location ? errors.location : undefined}
              />

              <SelectField
                id={`${uid}-budget`}
                label="Estimated budget"
                hint="Optional"
                value={values.budget}
                onChange={set("budget")}
                onBlur={blur("budget")}
                error={touched.budget ? errors.budget : undefined}
                options={budgets}
                placeholder="Select a range"
                className="sm:col-span-2"
              />

              <TextAreaField
                id={`${uid}-message`}
                label="Project description"
                required
                placeholder="What are you shooting, who is it for, and where will it be used?"
                value={values.message}
                onChange={set("message")}
                onBlur={blur("message")}
                error={touched.message ? errors.message : undefined}
                className="sm:col-span-2"
              />
            </div>

            <AnimatePresence>
              {status === "error" && hasErrors ? (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  role="alert"
                  className="mt-6 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-[0.8125rem] text-red-700"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  Please fix the highlighted fields and try again.
                </motion.p>
              ) : null}
            </AnimatePresence>

            <div className="mt-8 flex flex-col gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm font-mono text-[0.6875rem] leading-relaxed tracking-[0.06em] text-grey">
                Submitting opens WhatsApp with your details filled in. Nothing is
                stored on this website.
              </p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-orange px-8 text-[0.9375rem] font-medium text-white shadow-[0_10px_30px_-10px_rgba(255,101,0,0.65)] transition-[background-color,transform] duration-300 hover:bg-[#e85b00] active:scale-[0.98] disabled:opacity-60"
              >
                {status === "sending" ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <WhatsAppIcon className="size-4" />
                )}
                {status === "sending" ? "Preparing…" : "Send enquiry on WhatsApp"}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ----------------------------- field primitives ---------------------------- */

const fieldBase =
  "h-13 w-full rounded-2xl border bg-white px-4 py-3.5 text-[0.9375rem] text-ink outline-none transition-colors placeholder:text-grey/70 focus:border-orange focus:ring-2 focus:ring-orange/15";

function Label({
  htmlFor,
  children,
  required,
  hint,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
  hint?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 flex items-baseline justify-between gap-3 text-[0.8125rem] font-medium text-ink"
    >
      <span>
        {children}
        {required ? <span className="ml-1 text-orange">*</span> : null}
      </span>
      {hint ? (
        <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-grey">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message ? (
        <motion.p
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-1.5 text-[0.75rem] text-red-600"
        >
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}

type BaseProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  required?: boolean;
  hint?: string;
  placeholder?: string;
  className?: string;
};

function TextField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  required,
  hint,
  placeholder,
  className,
  type = "text",
  inputRef,
  ...rest
}: BaseProps & { inputRef?: React.Ref<HTMLInputElement> } &
  Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "onChange" | "onBlur" | "value" | "id" | "placeholder" | "className"
  >) {
  return (
    <div className={className}>
      <Label htmlFor={id} required={required} hint={hint}>
        {label}
      </Label>
      <input
        ref={inputRef}
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(fieldBase, error ? "border-red-300" : "border-line")}
        {...rest}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function TextAreaField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  required,
  hint,
  placeholder,
  className,
}: BaseProps) {
  return (
    <div className={className}>
      <Label htmlFor={id} required={required} hint={hint}>
        {label}
      </Label>
      <textarea
        id={id}
        name={id}
        rows={5}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          fieldBase,
          "h-auto resize-y leading-relaxed",
          error ? "border-red-300" : "border-line",
        )}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  required,
  hint,
  options,
  placeholder,
  className,
}: BaseProps & { options: string[] }) {
  return (
    <div className={className}>
      <Label htmlFor={id} required={required} hint={hint}>
        {label}
      </Label>
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            fieldBase,
            "appearance-none pr-10",
            error ? "border-red-300" : "border-line",
            !value && "text-grey/70",
          )}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o} className="text-ink">
              {o}
            </option>
          ))}
        </select>
        <span
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-grey"
        >
          ▾
        </span>
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
