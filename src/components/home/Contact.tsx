import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Check, Languages, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";

import { CopyButton } from "@/components/ui/CopyButton";
import { Section } from "@/components/ui/Section";
import { buttonPrimary } from "@/components/ui/styles";
import { cn } from "@/lib/utils";
import type { ContactFormValues, Profile, SocialLink } from "@/types/home";

type ContactProps = {
  profile: Profile;
  socialLinks: SocialLink[];
};

type Status = "idle" | "loading" | "success" | "error";
type Errors = Partial<Record<keyof ContactFormValues, string>>;

const emptyForm: ContactFormValues = { name: "", email: "", phone: "", company: "", subject: "", message: "" };

const fieldClass =
  "mt-2 h-12 w-full rounded-lg border border-line-strong bg-bg px-4 text-base text-fg transition-colors duration-150 placeholder:text-muted/60 hover:border-fg/30 focus-visible:border-accent focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/25 disabled:opacity-60 aria-[invalid=true]:border-red-500";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Optional; allows international formats like +91 98765 43210 or (555) 123-4567.
const phonePattern = /^\+?[\d\s().-]{7,20}$/;

function validate(values: ContactFormValues): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!emailPattern.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.phone.trim() && !phonePattern.test(values.phone.trim())) errors.phone = "Enter a valid phone number, or leave it blank.";
  if (!values.subject.trim()) errors.subject = "Enter a subject.";
  if (!values.message.trim()) errors.message = "Enter a message.";

  return errors;
}

export function Contact({ profile, socialLinks }: ContactProps) {
  const [values, setValues] = useState<ContactFormValues>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  const linkedin = socialLinks.find((link) => link.label === "LinkedIn");

  // The button shows "Message sent" for a few seconds, then is ready for another message.
  useEffect(() => {
    if (status !== "success") return;
    const timer = setTimeout(() => setStatus("idle"), 5000);
    return () => clearTimeout(timer);
  }, [status]);

  const update = (field: keyof ContactFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload: { message?: string; success?: boolean } = await response.json().catch(() => ({}));

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || `Couldn't send the message. Please email ${profile.email} instead.`);
      }

      setStatus("success");
      setFeedback(payload.message || "Thanks for reaching out. I'll reply soon.");
      setValues(emptyForm);
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  const fields: {
    id: keyof ContactFormValues;
    label: string;
    type: string;
    autoComplete: string;
    placeholder: string;
    optional?: boolean;
  }[] = [
    { id: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Your name" },
    { id: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@company.com" },
    { id: "phone", label: "Mobile number", type: "tel", autoComplete: "tel", placeholder: "+91 98765 43210", optional: true },
    { id: "company", label: "Company", type: "text", autoComplete: "organization", placeholder: "Company name or website", optional: true },
    { id: "subject", label: "Subject", type: "text", autoComplete: "off", placeholder: "Freelance project or SDE-1 role" },
  ];

  const details = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}`, external: false },
    ...(linkedin
      ? [{ icon: Linkedin, label: "LinkedIn", value: "in/adarshtiwaridev", href: linkedin.href, external: true }]
      : []),
    ...(profile.whatsapp
      ? [
          {
            icon: Phone,
            label: "WhatsApp",
            value: `+${profile.whatsapp.slice(0, 2)} ${profile.whatsapp.slice(2)}`,
            href: `https://wa.me/${profile.whatsapp}`,
            external: true,
          },
        ]
      : []),
    { icon: MapPin, label: "Location", value: profile.location, href: null, external: false },
    { icon: Languages, label: "Languages", value: profile.languages.join(", "), href: null, external: false },
  ];

  return (
    <Section
      id="contact"
      title="Get in touch"
      intro="Hiring for an SDE‑1 or full stack role, or need a web app, dashboard or store built? Send a message, email or WhatsApp me."
    >
      <div className="reveal grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <ul data-stagger className="space-y-6">
            {details.map((item) => {
              const Icon = item.icon;
              const value = item.href ? (
                <a
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="[overflow-wrap:anywhere] text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
                >
                  {item.value}
                  {item.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </a>
              ) : (
                <span>{item.value}</span>
              );

              return (
                <li key={item.label} className="flex gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] text-muted">{item.label}</span>
                    <span className="flex items-center gap-2">
                      {value}
                      {item.label === "Email" ? <CopyButton label="Copy email address" value={profile.email} /> : null}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="mt-8 flex items-center gap-2 text-[15px] text-muted">
            <span aria-hidden="true" className="size-2 rounded-full bg-ok" />
            {profile.availability}
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          data-stagger
          className="glow-border glow-on-focus grid gap-5 rounded-2xl bg-surface p-6 ring-1 ring-line sm:grid-cols-2 sm:p-8 lg:col-span-7"
        >
          <div className="sm:col-span-2">
            <h3 className="font-display text-2xl font-semibold tracking-tight">Send a message</h3>
            <p className="mt-1 text-[15px] text-muted">Mobile number and company are optional.</p>
          </div>

          {fields.map((field) => (
            <div key={field.id} className={cn("field", field.id === "subject" && "sm:col-span-2")}>
              <label htmlFor={`contact-${field.id}`} className="text-[15px] font-medium">
                {field.label}
                {field.optional ? <span className="font-normal text-muted"> (optional)</span> : null}
              </label>
              <input
                id={`contact-${field.id}`}
                name={field.id}
                type={field.type}
                autoComplete={field.autoComplete}
                placeholder={field.placeholder}
                value={values[field.id]}
                onChange={(event) => update(field.id, event.target.value)}
                aria-invalid={Boolean(errors[field.id])}
                aria-describedby={errors[field.id] ? `contact-${field.id}-error` : undefined}
                disabled={status === "loading"}
                className={fieldClass}
              />
              {errors[field.id] ? (
                <p id={`contact-${field.id}-error`} className="mt-1.5 text-[14px] text-red-600 dark:text-red-400">
                  {errors[field.id]}
                </p>
              ) : null}
            </div>
          ))}

          <div className="field sm:col-span-2">
            <label htmlFor="contact-message" className="text-[15px] font-medium">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Tell me about your project or the role: what you need, timeline and budget"
              value={values.message}
              onChange={(event) => update("message", event.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              disabled={status === "loading"}
              className={cn(fieldClass, "h-auto resize-y py-3")}
            />
            {errors.message ? (
              <p id="contact-message-error" className="mt-1.5 text-[14px] text-red-600 dark:text-red-400">
                {errors.message}
              </p>
            ) : null}
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={status === "loading"}
              className={cn(
                buttonPrimary,
                "send-button h-12 w-full overflow-hidden",
                status === "success" && "bg-ok text-bg",
              )}
            >
              {status === "loading" ? (
                <>
                  <Loader2 size={18} aria-hidden="true" className="animate-spin" />
                  Sending…
                </>
              ) : status === "success" ? (
                <span key="sent" className="pop-in inline-flex items-center gap-2">
                  <Check size={18} aria-hidden="true" />
                  Message sent
                </span>
              ) : (
                <>
                  Send message
                  <Send size={16} aria-hidden="true" className="send-icon" />
                </>
              )}
            </button>
            <p
              role="status"
              className={cn(
                "mt-3 min-h-6 text-center text-[15px]",
                status === "error" ? "text-red-600 dark:text-red-400" : "text-ok",
              )}
            >
              {status === "success" || status === "error" ? feedback : ""}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
